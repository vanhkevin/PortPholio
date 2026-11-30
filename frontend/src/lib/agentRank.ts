import { LESSON_BY_ID, LESSON_TESTS, missionItemId } from '@/data/lessons'
import { MISSION_POINTS } from '@/lib/missionEngine'

const RANKS = [
  { at: 0, name: 'Trainee' },
  { at: 150, name: 'Scout' },
  { at: 300, name: 'Operator' },
  { at: 800, name: 'Junior pentester' },
  { at: 1600, name: 'Pentester' },
  { at: 3000, name: 'Senior pentester' },
  { at: 4500, name: 'Red team lead' },
] as const

export interface AgentRank {
  points: number
  flags: number
  total: number
  name: string
  next: { name: string; at: number } | null
  // Progress from this rank to the next, 0–1.
  ratio: number
}

// Points and rank over every mission of every lesson. A captured flag whose score was not saved
// counts in full.
export function getAgentRank(passed: Set<string>, savedCode: Map<string, string>): AgentRank {
  let points = 0
  let flags = 0
  let total = 0
  const add = (key: string) => {
    total++
    if (!passed.has(key)) return
    flags++
    const saved = Number(savedCode.get(key))
    points += Number.isFinite(saved) && saved > 0 ? saved : MISSION_POINTS
  }
  for (const lesson of LESSON_BY_ID.values()) {
    for (const block of lesson.blocks) if (block.type === 'mission') add(`${lesson.id}:${block.mission.id}`)
    for (const mission of LESSON_TESTS[lesson.id]?.missions ?? []) add(`${lesson.id}:${missionItemId(mission.id)}`)
  }
  const index = RANKS.filter((r) => points >= r.at).length - 1
  const rank = RANKS[index]
  const next = RANKS[index + 1] ?? null
  return { points, flags, total, name: rank.name, next, ratio: next ? (points - rank.at) / (next.at - rank.at) : 1 }
}
