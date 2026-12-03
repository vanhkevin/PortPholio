export const READING_LANGS = ['python', 'javascript', 'php', 'java'] as const

export type ReadingLang = (typeof READING_LANGS)[number]

// "Read the code" panel of a NeetCode problem: the problem in our own words and the most basic
// solution, written the same way in four languages so they can be read side by side.
// Text fields may use `backticks` for inline code.
export interface CodeReading {
  problem: string
  example: { input: string; output: string; why?: string }
  idea: string
  complexity: { time: string; space: string }
  code: Record<ReadingLang, string>
  // What reads differently from one language to the next in this solution.
  notes: string[]
}

// Vietnamese text of a reading (vi/*.ts): `notes` in the same order as the English ones.
export interface CodeReadingVi {
  problem: string
  why?: string
  idea: string
  notes: string[]
}
