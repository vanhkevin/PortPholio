import { TICKET_ITEM } from '@/data/lessons'
import type { Ticket, TicketQuestion, TicketWorld } from '@/data/lessons/tickets/types'

// State and grading of a practice ticket. Everything happens in the page; nothing is sent to any network.

export interface TicketState {
  world: TicketWorld
  // Question id → the answer typed or chosen.
  report: Record<string, string>
  // Times the ticket was closed with something still wrong.
  misses: number
}

export interface TicketFinding {
  id: string
  isMet: boolean
  text: string
}

const WORLD_KEYS = ['quarantined', 'deleted', 'locked', 'reset', 'signedOut', 'isolated', 'blocked'] as const

export const NEW_TICKET_STATE: TicketState = {
  world: { quarantined: [], deleted: [], locked: [], reset: [], signedOut: [], isolated: [], blocked: [] },
  report: {},
  misses: 0,
}

// Where the state is saved (roadmap_code).
export const ticketKey = (lessonId: string) => `${lessonId}:${TICKET_ITEM}`

export function parseTicketState(json: string | undefined): TicketState | null {
  if (!json) return null
  try {
    const raw = JSON.parse(json) as { world?: Record<string, unknown>; report?: Record<string, unknown>; misses?: unknown }
    const world = { ...NEW_TICKET_STATE.world }
    for (const key of WORLD_KEYS) {
      const list = raw.world?.[key]
      if (Array.isArray(list)) world[key] = list.filter((item): item is string => typeof item === 'string')
    }
    const report = Object.fromEntries(Object.entries(raw.report ?? {}).filter((entry): entry is [string, string] => typeof entry[1] === 'string'))
    return { world, report, misses: typeof raw.misses === 'number' ? raw.misses : 0 }
  } catch {
    return null
  }
}

export function toggleInWorld(world: TicketWorld, key: keyof TicketWorld, item: string): TicketWorld {
  const list = world[key]
  return { ...world, [key]: list.includes(item) ? list.filter((i) => i !== item) : [...list, item] }
}

// "https://Shop.example/login" → "shop.example"; null when it is neither a domain nor an IPv4 address.
export function parseBlockTarget(text: string): string | null {
  const target = text
    .trim()
    .toLowerCase()
    .replace(/^[a-z]+:\/\//, '')
    .replace(/^.*@/, '')
    .replace(/^\*\./, '')
    .replace(/[/:?#].*$/, '')
    .replace(/\.$/, '')
  const isIp = /^\d{1,3}(\.\d{1,3}){3}$/.test(target) && target.split('.').every((n) => Number(n) <= 255)
  return isIp || /^([a-z0-9-]+\.)+[a-z][a-z0-9-]*$/.test(target) ? target : null
}

function isRightAnswer(question: TicketQuestion, answer: string | undefined): boolean {
  if (question.options) return answer === '0'
  return (question.accepts ?? []).includes((answer ?? '').trim().toLowerCase())
}

export function gradeTicket(ticket: Ticket, state: Pick<TicketState, 'world' | 'report'>): TicketFinding[] {
  return [
    ...ticket.rules.map((rule) => {
      const isMet = rule.isMet(state.world)
      return { id: rule.id, isMet, text: isMet ? rule.met : rule.miss }
    }),
    ...ticket.questions.map((question) => {
      const isMet = isRightAnswer(question, state.report[question.id])
      return { id: question.id, isMet, text: isMet ? question.question : question.miss }
    }),
  ]
}
