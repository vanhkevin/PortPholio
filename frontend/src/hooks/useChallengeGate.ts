import { useState } from 'react'
import { CHALLENGES, type Challenge } from '@/data/lessons/challenges'

// How the challenge ended: solved, given up, or the chosen option of a guess ("choice:<index>").
export type ChallengeResult = 'solved' | 'stuck' | `choice:${number}`

// loading: the saved answers are not here yet, so it is unknown whether the lesson was opened before.
export type ChallengeStatus = 'none' | 'loading' | 'locked' | 'open'

export interface ChallengeGate {
  challenge: Challenge | undefined
  status: ChallengeStatus
  result: ChallengeResult | undefined
  onResult: (result: ChallengeResult) => void
}

interface ChallengeGateOptions {
  lessonId: string | undefined
  passed: Set<string>
  savedCode: Map<string, string>
  // The saved answers have loaded (or failed to load: that must never keep a lesson closed).
  isSettled: boolean
  // The link points at a place inside the lesson.
  hasTarget: boolean
  onSave: ((key: string, value: string) => void) | undefined
}

export const challengeKey = (lessonId: string) => `${lessonId}:challenge`
export const challengeCodeKey = (lessonId: string) => `${lessonId}:challenge-code`

const isResult = (value: string | undefined): value is ChallengeResult => value === 'solved' || value === 'stuck' || /^choice:\d+$/.test(value ?? '')

// Keeps a new lesson closed until its challenge is answered or given up. A lesson with any saved work is open.
export function useChallengeGate({ lessonId, passed, savedCode, isSettled, hasTarget, onSave }: ChallengeGateOptions): ChallengeGate {
  const [results, setResults] = useState<Record<string, ChallengeResult>>({})
  const [opened, setOpened] = useState<ReadonlySet<string>>(new Set())
  if (lessonId && hasTarget && !opened.has(lessonId)) setOpened(new Set(opened).add(lessonId))

  const challenge = lessonId ? CHALLENGES[lessonId] : undefined
  if (!lessonId || !challenge) return { challenge: undefined, status: 'none', result: undefined, onResult: () => undefined }

  const saved = savedCode.get(challengeKey(lessonId))
  const result = results[lessonId] ?? (isResult(saved) ? saved : undefined)
  const prefix = `${lessonId}:`
  const hasWork =
    [...passed].some((key) => key.startsWith(prefix)) ||
    [...savedCode.keys()].some((key) => key.startsWith(prefix) && key !== challengeCodeKey(lessonId))
  const isOpen = result !== undefined || hasTarget || opened.has(lessonId) || hasWork
  return {
    challenge,
    status: isOpen ? 'open' : isSettled ? 'locked' : 'loading',
    result,
    onResult: (next) => {
      setResults((prev) => ({ ...prev, [lessonId]: next }))
      onSave?.(challengeKey(lessonId), next)
    },
  }
}
