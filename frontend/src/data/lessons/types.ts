import type { TaskLink } from '../roadmap/types'

// compare: how other languages (C, Java, JavaScript, Go…) do the same thing, and the trade-off.
export type CalloutTone = 'tip' | 'warning' | 'interview' | 'compare'

// Markdown in lessons and tests may mark technical words as [[word]] or [[glossary key|shown text]];
// they render as tap-to-explain terms (see data/lessons/glossary.ts).
export type LessonBlock =
  | { type: 'text'; md: string }
  | { type: 'callout'; tone: CalloutTone; md: string }
  // Runnable example; the learner can edit and run it.
  | { type: 'code'; id: string; code: string; caption?: string }
  // Mermaid source: flowcharts, mind maps, sequence diagrams.
  | { type: 'diagram'; mermaid: string; caption?: string }
  // Auto-checked exercise: `tests` (Python asserts) run after the learner's code.
  | {
      type: 'exercise'
      id: string
      title: string
      prompt: string
      starter: string
      tests: string
      hint?: string
      solution: string
    }
  | { type: 'quiz'; items: Array<{ question: string; answer: string }> }
  // Interactive, animated diagram (components/learn/visuals).
  | { type: 'visual'; visual: VisualId; caption?: string }
  // Simulated hacking target with a flag to capture (components/learn/MissionCard).
  | { type: 'mission'; mission: Mission }
  // Find the insecure line (components/learn/SpotBug).
  | { type: 'spot'; challenge: SpotChallenge }

export interface MissionRule {
  // Set once this rule has answered; other rules can need it.
  id?: string
  // Regular expressions (flags i, m) that must all match the input.
  match: string[]
  // None of these may match.
  not?: string[]
  // Steps that must have been reached.
  needs?: string[]
  reply: string
  // Leaving the agreed scope: costs points.
  foul?: boolean
}

// A file of a mission's simulated machine (lib/miniShell.ts).
export interface MissionFile {
  content: string
  // "rw-r--r--" when not given.
  mode?: string
  // The learner's user, "agent", when not given.
  owner?: string
}

// A target simulated in the page (lib/missionEngine.ts); no network traffic is made.
export interface Mission {
  id: string
  title: string
  skin: 'terminal' | 'http'
  story: string
  objective: string
  // Terminal welcome text.
  banner?: string
  // Text in the input at the start (the request to edit, for http).
  start: string
  flag: string
  // First rule that matches answers.
  rules: MissionRule[]
  // Terminal only: files by absolute path. Lines no rule answers run in a small shell over them.
  files?: Record<string, MissionFile>
  fallback: string
  hints: string[]
  // Shown after the capture: why it worked and how to fix it.
  debrief: string
  // Inputs that capture the flag, checked by scripts/build-private-track.ts.
  walkthrough: string[]
}

export interface SpotChallenge {
  id: string
  title: string
  prompt: string
  code: string
  // 1-based numbers of the insecure lines; any of them counts.
  lines: number[]
  hint: string
  explain: string
}

export type VisualId =
  | 'aliasing'
  | 'slicing'
  | 'dynamic-array'
  | 'hash-table'
  | 'call-stack'
  | 'heap'
  | 'two-sum'
  | 'prefix-suffix'
  | 'bucket-sort'
  | 'handshake'
  | 'slow-start'
  | 'hol-blocking'
  | 'globe'
  | 'two-pointers'
  | 'sliding-window'
  | 'udp-vs-tcp'

// "Learn first": a short explanation of the idea a question needs (without giving the answer
// away), plus the part of a lesson that teaches it. Filled in from tests/primers.ts.
export interface Primer {
  read: string
  // An item of the lesson outline: a `## heading`, an exercise title or a visual title.
  section?: string
  // The lesson that holds `section`; defaults to the test's own lesson.
  lessonId?: string
}

export interface ChoiceQuestion {
  id: string
  // Questions with the same concept test the same idea; a test asks one of them per attempt.
  // Defaults to the question's own id.
  concept?: string
  question: string
  // Python snippet shown under the question. For "What does this print?" questions
  // the correct option is the snippet's exact output.
  code?: string
  options: string[]
  answer: number
  explain: string
  // The page the fact comes from (filled in from tests/sources.ts).
  ref?: TaskLink
  primer?: Primer
}

export interface CodeQuestion {
  id: string
  title: string
  prompt: string
  starter: string
  tests: string
  hint?: string
  solution: string
  // The original problem, when there is one (filled in from tests/sources.ts).
  ref?: TaskLink
  primer?: Primer
}

// Interview-style open question: the learner answers in their own words, then compares
// with the key points and a model answer.
export interface ExplainQuestion {
  id: string
  question: string
  points: string[]
  answer: string
  primer?: Primer
}

export interface LessonTest {
  choice: ChoiceQuestion[]
  code: CodeQuestion[]
  explain: ExplainQuestion[]
  // Boss fights.
  missions?: Mission[]
  // References the test was written from.
  sources?: TaskLink[]
}

export interface Lesson {
  id: string
  title: string
  summary: string
  minutes: number
  blocks: LessonBlock[]
  // Best free videos on the topic, watched before or after the lesson.
  videos?: TaskLink[]
  // Read more / extra practice — the lesson itself is meant to be enough.
  furtherReading: TaskLink[]
}
