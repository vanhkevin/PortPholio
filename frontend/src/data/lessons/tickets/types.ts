import type { MissionFile } from '../types'

export interface Person {
  user: string
  name: string
  role: string
  // Name of their computer.
  host: string
  ip: string
}

export interface TicketMail {
  id: string
  to: string
  time: string
  // What a mail app shows; the real address is only in the headers.
  fromName: string
  from: string
  subject: string
  // Header lines after From, To, Subject and Date.
  headers: string[]
  body: string
}

// What the learner has changed in the company. Every list holds mail ids, user names, computers or addresses.
export interface TicketWorld {
  quarantined: string[]
  deleted: string[]
  locked: string[]
  reset: string[]
  signedOut: string[]
  isolated: string[]
  blocked: string[]
}

// One thing that must be true of the company when the ticket is closed.
export interface TicketRule {
  id: string
  isMet: (world: TicketWorld) => boolean
  met: string
  // Says what is wrong and where to look, never the answer itself.
  miss: string
}

export interface TicketQuestion {
  id: string
  question: string
  // Choices (the first is right), or a typed answer when there are none.
  options?: string[]
  accepts?: string[]
  miss: string
}

export interface TicketStep {
  md: string
  // A command that shows the evidence, and a text its output must contain (scripts/check-lessons.ts runs it).
  command?: string
  shows?: string
}

// A practice case: the learner is the only security person of a small invented company, looks into a
// report with a simulated terminal and console, acts, and is judged by the state the company is left in.
export interface Ticket {
  id: string
  title: string
  minutes: number
  // Who opened the ticket.
  from: string
  story: string
  goals: string[]
  people: Person[]
  // Users without a second sign-in step.
  noMfa: string[]
  mails: TicketMail[]
  files: Record<string, MissionFile>
  rules: TicketRule[]
  questions: TicketQuestion[]
  hints: string[]
  steps: TicketStep[]
  debrief: string
  // A right way to leave the company, played by scripts/check-lessons.ts.
  solution: { world: Partial<TicketWorld>; report: Record<string, string> }
}
