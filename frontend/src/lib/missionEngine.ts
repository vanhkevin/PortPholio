import { SHELL_HOME, runShell } from '@/lib/miniShell'
import type { Mission, MissionRule } from '@/data/lessons/types'

// Runs a hacking mission: a simulated target described as data. Nothing is sent to any network;
// the learner's command (or HTTP request) is matched against the mission's rules, in order.

export interface MissionReply {
  text: string
  // The learner left the agreed scope.
  isFoul: boolean
  hasFlag: boolean
  // Steps reached so far, including the one this input reached.
  seen: string[]
  // Current folder of a mission with files.
  cwd: string
}

export const MISSION_POINTS = 100
const HINT_COST = 15
const FOUL_COST = 20
const MIN_POINTS = 25

export function getMissionPoints(hints: number, fouls: number): number {
  return Math.max(MIN_POINTS, MISSION_POINTS - hints * HINT_COST - fouls * FOUL_COST)
}

// Phones replace "--" and straight quotes while typing.
export function normalizeMissionInput(text: string): string {
  return text
    .replace(/\r\n?/g, '\n')
    .replace(/[–—]/g, '--')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim()
}

function matchesRule(rule: MissionRule, input: string, seen: string[]): boolean {
  const test = (pattern: string) => new RegExp(pattern, 'im').test(input)
  return rule.match.every(test) && !(rule.not ?? []).some(test) && (rule.needs ?? []).every((step) => seen.includes(step))
}

export function runMission(mission: Mission, input: string, seen: string[], cwd = SHELL_HOME): MissionReply {
  const normal = normalizeMissionInput(input)
  // A terminal command is one line; extra spaces do not matter.
  const text = mission.skin === 'terminal' ? normal.replace(/\s+/g, ' ') : normal
  const rule = mission.rules.find((r) => matchesRule(r, text, seen))
  if (!rule) {
    // The shell sees the line as typed: spaces inside quotes matter.
    const shell = mission.files ? runShell(normal, mission.files, cwd) : null
    if (shell?.isKnown) return { text: shell.text, isFoul: false, hasFlag: shell.text.includes(mission.flag), seen, cwd: shell.cwd }
    return { text: mission.fallback, isFoul: false, hasFlag: false, seen, cwd }
  }
  return {
    text: rule.reply,
    isFoul: rule.foul ?? false,
    hasFlag: rule.reply.includes(mission.flag),
    seen: rule.id && !seen.includes(rule.id) ? [...seen, rule.id] : seen,
    cwd,
  }
}
