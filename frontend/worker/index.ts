// Cloudflare Worker: serves the built site and sends the daily study reminder (cron in wrangler.jsonc).
// The reminder goes to every saved device when nothing was ticked today or reviews are waiting.
// It runs with the Supabase service role, only from the cron: no URL can trigger it.
// Plain fetch instead of supabase-js, to stay inside the free plan's 10 ms of CPU per run.
import { sendPush, type PushSubscriptionRow } from './webPush'

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> }
  VITE_SUPABASE_URL: string
  SUPABASE_SERVICE_ROLE_KEY: string
  VITE_VAPID_PUBLIC_KEY: string
  VAPID_PRIVATE_KEY: string
}

const TIME_ZONE = 'Asia/Ho_Chi_Minh'
const REMINDER_KEYS = ['VITE_SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY', 'VITE_VAPID_PUBLIC_KEY', 'VAPID_PRIVATE_KEY'] as const

function getTodayInVietnam(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
}

async function fetchRows<T>(env: Env, table: string, params: Record<string, string>, method: 'GET' | 'DELETE' = 'GET'): Promise<T[]> {
  const response = await fetch(`${env.VITE_SUPABASE_URL}/rest/v1/${table}?${new URLSearchParams(params)}`, {
    method,
    headers: { apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}` },
  })
  if (!response.ok) throw new Error(`Supabase ${method} ${table}: ${response.status} ${await response.text()}`)
  return method === 'GET' ? ((await response.json()) as T[]) : []
}

async function sendReminders(env: Env): Promise<void> {
  const missing = REMINDER_KEYS.filter((key) => !env[key])
  if (missing.length > 0) throw new Error(`Missing secrets: ${missing.join(', ')}`)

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
  const vapid = { subject: 'mailto:vanhleg2301@gmail.com', publicKey: env.VITE_VAPID_PUBLIC_KEY, privateKey: env.VAPID_PRIVATE_KEY }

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
  console.log(`Reminders: sent ${sent}, ticked today ${tickedToday}, due reviews ${dueReviews}`)
}

export default {
  // Only paths with no file reach this: the assets binding answers them with index.html.
  fetch: (request: Request, env: Env): Promise<Response> => env.ASSETS.fetch(request),
  scheduled: (_event: unknown, env: Env): Promise<void> => sendReminders(env),
}
