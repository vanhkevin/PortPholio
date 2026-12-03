// Cloudflare Worker: serves the built site and sends notifications from its crons (wrangler.jsonc).
// - 13:00 UTC: the daily study reminder, to every saved device when nothing was ticked today or reviews are waiting.
// - Every minute: knowledge reminders, one glossary entry at the owner's chosen times (notification_settings).
// It runs with the Supabase service role, only from the crons: no URL can trigger it.
// Plain fetch instead of supabase-js, to stay inside the free plan's 10 ms of CPU per run.
import { GLOSSARY } from '../src/data/lessons/glossary'
import { GLOSSARY_VI } from '../src/data/lessons/vi/glossary'
import { sendPush, type PushSubscriptionRow } from './webPush'

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> }
  VITE_SUPABASE_URL: string
  SUPABASE_SERVICE_ROLE_KEY: string
  VITE_VAPID_PUBLIC_KEY: string
  VAPID_PRIVATE_KEY: string
}

const TIME_ZONE = 'Asia/Ho_Chi_Minh'
const DAILY_CRON = '0 13 * * *'
const REMINDER_KEYS = ['VITE_SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY', 'VITE_VAPID_PUBLIC_KEY', 'VAPID_PRIVATE_KEY'] as const

function getTodayInVietnam(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
}

async function fetchRows<T>(env: Env, table: string, params: Record<string, string>, method: 'GET' | 'DELETE' | 'PATCH' = 'GET', body?: object): Promise<T[]> {
  const response = await fetch(`${env.VITE_SUPABASE_URL}/rest/v1/${table}?${new URLSearchParams(params)}`, {
    method,
    headers: { apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`, 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  })
  if (!response.ok) throw new Error(`Supabase ${method} ${table}: ${response.status} ${await response.text()}`)
  return method === 'GET' ? ((await response.json()) as T[]) : []
}

async function sendReminders(env: Env): Promise<void> {
  const missing = REMINDER_KEYS.filter((key) => !env[key])
  if (missing.length > 0) throw new Error(`Missing secrets: ${missing.join(', ')}`)

  const [settings] = await fetchRows<{ daily_enabled: boolean }>(env, 'notification_settings', { select: 'daily_enabled', id: 'eq.1' })
  if (settings && !settings.daily_enabled) {
    console.log('No reminder: the daily reminder is turned off')
    return
  }

  const today = getTodayInVietnam()
  const [progress, reviews, subscriptions] = await Promise.all([
    // The plan is self-paced (study days, not dates): anything ticked since midnight in Vietnam counts.
    fetchRows<{ task_id: string }>(env, 'roadmap_progress', { select: 'task_id', completed_at: `gte.${new Date(`${today}T00:00:00+07:00`).toISOString()}` }),
    fetchRows<{ id: string }>(env, 'roadmap_reviews', { select: 'id', due_date: `lte.${today}`, completed_at: 'is.null' }),
    fetchRows<PushSubscriptionRow>(env, 'push_subscriptions', { select: 'endpoint,p256dh,auth' }),
  ])

  const tickedToday = progress.length
  const dueReviews = reviews.length
  if (tickedToday > 0 && dueReviews === 0) {
    console.log('No reminder: studied today, no reviews due')
    return
  }

  const reviewText = `${dueReviews} review${dueReviews > 1 ? 's' : ''} waiting`
  const payload = JSON.stringify({
    title: tickedToday === 0 ? 'No study yet today' : 'Reviews are waiting',
    body: tickedToday === 0 ? `Open your next study day and keep the streak going.${dueReviews > 0 ? ` ${reviewText}.` : ''}` : `${reviewText}. A few minutes is enough.`,
    url: '/roadmap/today',
  })
  const sent = await pushToAll(env, subscriptions, payload)
  console.log(`Reminders: sent ${sent}, ticked today ${tickedToday}, due reviews ${dueReviews}`)
}

const getVapid = (env: Env) => ({ subject: 'mailto:vanhleg2301@gmail.com', publicKey: env.VITE_VAPID_PUBLIC_KEY, privateKey: env.VAPID_PRIVATE_KEY })

// Sends to every device; forgets the ones that unsubscribed. Returns how many were sent.
async function pushToAll(env: Env, subscriptions: PushSubscriptionRow[], payload: string): Promise<number> {
  const vapid = getVapid(env)
  let sent = 0
  for (const sub of subscriptions) {
    try {
      const response = await sendPush(sub, payload, vapid)
      if (response.ok) sent++
      // The device unsubscribed or the subscription expired: forget it.
      else if (response.status === 404 || response.status === 410) await fetchRows(env, 'push_subscriptions', { endpoint: `eq.${sub.endpoint}` }, 'DELETE')
      else console.error(`Push rejected: ${response.status} ${await response.text()}`)
    } catch (err) {
      console.error('Push failed:', err instanceof Error ? err.message : err)
    }
  }
  return sent
}

interface KnowledgeSettings {
  knowledge_times: number[]
  knowledge_areas: string[]
  lang: 'en' | 'vi'
  time_zone: string
  knowledge_sent_at: string | null
}

const MINUTE_MS = 60 * 1000
const DAY_MINUTES = 24 * 60
// A time is still sent this many minutes late, when a run was missed.
const LATE_MINUTES = 10

function getLocalMinutes(timeZone: string, date: Date): number | null {
  try {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(date)
    const read = (type: 'hour' | 'minute') => Number(parts.find((part) => part.type === type)?.value)
    const minutes = read('hour') * 60 + read('minute')
    return Number.isInteger(minutes) ? minutes : null
  } catch {
    return null
  }
}

// The moment the latest of the chosen times came round, if that was in the last few minutes.
function getDueMoment(times: number[], localMinutes: number, now: Date): Date | null {
  const minutesAgo = Math.min(...times.map((time) => (localMinutes - time + DAY_MINUTES) % DAY_MINUTES))
  if (minutesAgo >= LATE_MINUTES) return null
  const minuteStart = Math.floor(now.getTime() / MINUTE_MS) * MINUTE_MS
  return new Date(minuteStart - minutesAgo * MINUTE_MS)
}

// Glossary text as plain words: [[key|shown]] → shown, [[key]] → key, no code backticks.
const toPlainText = (text: string) => text.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2').replace(/\[\[([^\]]+)\]\]/g, '$1').replaceAll('`', '')

const LABELS = { en: ['Means', 'Example'], vi: ['Nghĩa', 'Ví dụ'] } as const

// A random entry from the chosen areas, so an entry comes back now and then. The word and its area on top,
// then what it means and a real example, each on its own line; a tap opens the lesson part that teaches it.
function pickEntry(areas: string[], lang: 'en' | 'vi') {
  const keys = Object.keys(GLOSSARY).filter((key) => areas.includes(GLOSSARY[key].area))
  if (keys.length === 0) return null
  const key = keys[Math.floor(Math.random() * keys.length)]
  const { area, en, example } = GLOSSARY[key]
  const vi = lang === 'vi' ? GLOSSARY_VI[key] : undefined
  const [means, forExample] = vi ? LABELS.vi : LABELS.en
  const [text, exampleText] = vi ?? [en, example]
  return {
    title: `${key} · ${area}`,
    body: `${means}: ${toPlainText(text)}\n${forExample}: ${toPlainText(exampleText)}`,
    url: `/roadmap/term/${encodeURIComponent(key)}`,
  }
}

async function sendKnowledge(env: Env): Promise<void> {
  const missing = REMINDER_KEYS.filter((key) => !env[key])
  if (missing.length > 0) throw new Error(`Missing secrets: ${missing.join(', ')}`)

  const [settings] = await fetchRows<KnowledgeSettings>(env, 'notification_settings', {
    select: 'knowledge_times,knowledge_areas,lang,time_zone,knowledge_sent_at',
    id: 'eq.1',
    knowledge_enabled: 'is.true',
  })
  if (!settings) return
  const now = new Date()
  const localMinutes = getLocalMinutes(settings.time_zone, now)
  const dueMoment = localMinutes === null ? null : getDueMoment(settings.knowledge_times, localMinutes, now)
  // Not one of the times, or sent already since it came round.
  if (!dueMoment || (settings.knowledge_sent_at && new Date(settings.knowledge_sent_at) >= dueMoment)) return

  const entry = pickEntry(settings.knowledge_areas, settings.lang)
  if (!entry) return
  // Marked first, so a slow run and the next one never send the same time twice.
  await fetchRows(env, 'notification_settings', { id: 'eq.1' }, 'PATCH', { knowledge_sent_at: now.toISOString() })
  const subscriptions = await fetchRows<PushSubscriptionRow>(env, 'push_subscriptions', { select: 'endpoint,p256dh,auth' })
  const sent = await pushToAll(env, subscriptions, JSON.stringify({ ...entry, tag: 'knowledge' }))
  console.log(`Knowledge: sent ${sent} (${entry.title})`)
}

export default {
  // Only paths with no file reach this: the assets binding answers them with index.html.
  fetch: (request: Request, env: Env): Promise<Response> => env.ASSETS.fetch(request),
  scheduled: (event: { cron: string }, env: Env): Promise<void> => (event.cron === DAILY_CRON ? sendReminders(env) : sendKnowledge(env)),
}
