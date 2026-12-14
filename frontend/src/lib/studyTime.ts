import { format, subDays } from 'date-fns'
import { supabase } from '@/lib/supabase'

// Study time: seconds the learner is active on /roadmap, counted per local calendar day.
// A second counts only while the tab is visible and there was an interaction (scroll, tap, key,
// mouse) in the last IDLE_MS, so a tab left open overnight adds nothing.
// Seconds wait in localStorage ("pending") until add_activity() (migration 016) stores them;
// a guest's time stays on the device and moves to the account when they sign in.

const TICK_MS = 5_000
const IDLE_MS = 2 * 60_000
const FLUSH_MS = 60_000
// add_activity() accepts at most this much per call, and days up to 30 days back.
const MAX_PER_CALL = 3600
const MAX_DAYS_BACK = 30
const GUEST = 'guest'

export type DaySeconds = Record<string, number>

const storageKey = (account: string) => `roadmap:study-time:${account}`

function readPending(account: string): DaySeconds {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(storageKey(account)) ?? '{}')
    if (typeof parsed !== 'object' || parsed === null) return {}
    const out: DaySeconds = {}
    for (const [day, value] of Object.entries(parsed)) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(day) && typeof value === 'number' && value > 0) out[day] = Math.floor(value)
    }
    return out
  } catch {
    return {}
  }
}

function writePending(account: string, pending: DaySeconds) {
  try {
    if (Object.keys(pending).length === 0) localStorage.removeItem(storageKey(account))
    else localStorage.setItem(storageKey(account), JSON.stringify(pending))
  } catch {
    // Storage can be blocked (private mode); the time still counts for this visit.
  }
}

let account = GUEST
let pending: DaySeconds = readPending(GUEST)
const listeners = new Set<() => void>()

function emit() {
  for (const listener of listeners) listener()
}

function withoutDay(days: DaySeconds, day: string): DaySeconds {
  const out = { ...days }
  delete out[day]
  return out
}

function setPending(next: DaySeconds) {
  pending = next
  writePending(account, pending)
  emit()
}

export function subscribeStudyTime(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

// Seconds counted on this device and not yet stored on the server (all of it for a guest).
export const getPendingStudyTime = (): DaySeconds => pending

const getLocalDay = () => format(new Date(), 'yyyy-MM-dd')

// Switch to an account (null = guest). A guest's time joins the account that signs in.
export function setStudyTimeAccount(userId: string | null) {
  const next = userId ?? GUEST
  if (next === account) return
  account = next
  const merged = readPending(account)
  if (userId) {
    const guest = readPending(GUEST)
    for (const [day, seconds] of Object.entries(guest)) merged[day] = (merged[day] ?? 0) + seconds
    writePending(GUEST, {})
  }
  setPending(merged)
}

let isFlushing = false

// Sends the pending seconds; `onStored` gets what the server accepted, so the caller can add it
// to its copy. Days the server no longer takes (over 30 days old) are dropped.
export async function flushStudyTime(onStored: (stored: DaySeconds) => void) {
  const client = supabase
  if (!client || account === GUEST || isFlushing || !navigator.onLine) return
  isFlushing = true
  const sentFor = account
  const oldest = format(subDays(new Date(), MAX_DAYS_BACK - 1), 'yyyy-MM-dd')
  const stored: DaySeconds = {}
  try {
    for (const day of Object.keys(pending).sort()) {
      if (day < oldest) {
        setPending(withoutDay(pending, day))
        continue
      }
      while ((pending[day] ?? 0) > 0 && account === sentFor) {
        const seconds = Math.min(pending[day], MAX_PER_CALL)
        const { error } = await client.rpc('add_activity', { p_day: day, p_seconds: seconds })
        if (error) return
        stored[day] = (stored[day] ?? 0) + seconds
        const left = (pending[day] ?? 0) - seconds
        setPending(left > 0 ? { ...pending, [day]: left } : withoutDay(pending, day))
      }
    }
  } finally {
    isFlushing = false
    if (Object.keys(stored).length > 0 && account === sentFor) onStored(stored)
  }
}

// Starts counting; returns a function that stops it.
export function startStudyTimeTracking(onFlush: () => void): () => void {
  let lastActive = Date.now()
  let lastTick = Date.now()
  const markActive = () => {
    lastActive = Date.now()
  }
  const events = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart', 'scroll'] as const
  for (const name of events) window.addEventListener(name, markActive, { passive: true, capture: true })

  const tick = () => {
    const now = Date.now()
    // A sleeping laptop or a frozen tab resumes with a long gap: count at most one tick.
    const elapsed = Math.min(now - lastTick, TICK_MS)
    lastTick = now
    if (document.visibilityState !== 'visible' || now - lastActive > IDLE_MS) return
    const seconds = Math.round(elapsed / 1000)
    if (seconds <= 0) return
    const day = getLocalDay()
    setPending({ ...pending, [day]: (pending[day] ?? 0) + seconds })
  }

  const onVisibility = () => {
    if (document.visibilityState === 'visible') {
      lastTick = Date.now()
      markActive()
    } else {
      tick()
      onFlush()
    }
  }
  const onPageHide = () => onFlush()
  const onOnline = () => onFlush()

  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('pagehide', onPageHide)
  window.addEventListener('online', onOnline)
  const tickTimer = window.setInterval(tick, TICK_MS)
  const flushTimer = window.setInterval(onFlush, FLUSH_MS)

  return () => {
    for (const name of events) window.removeEventListener(name, markActive, { capture: true })
    document.removeEventListener('visibilitychange', onVisibility)
    window.removeEventListener('pagehide', onPageHide)
    window.removeEventListener('online', onOnline)
    window.clearInterval(tickTimer)
    window.clearInterval(flushTimer)
  }
}

// Adds the server's days and this device's pending seconds.
export function mergeStudyTime(server: DaySeconds, local: DaySeconds): DaySeconds {
  const out: DaySeconds = { ...server }
  for (const [day, seconds] of Object.entries(local)) out[day] = (out[day] ?? 0) + seconds
  return out
}

export function formatStudySeconds(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m ? `${h}h ${m}m` : `${h}h`
}
