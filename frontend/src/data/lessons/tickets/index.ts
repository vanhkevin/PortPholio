import { BOSS_FAVOUR } from './bossFavour'
import { THREE_AM } from './threeAm'
import type { Ticket } from './types'

// Lesson id → its practice ticket. Extra practice: a lesson is passed without it.
export const LESSON_TICKETS: Record<string, Ticket> = {
  'cyber-social-engineering': BOSS_FAVOUR,
  'cyber-password-attacks': THREE_AM,
}
