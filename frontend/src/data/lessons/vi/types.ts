// A lesson in Vietnamese: the English lesson's blocks, in the same order, with only their text.
// Code, tests, ids and links come from the English lesson (vi/index.ts merges the two).
export type BlockVi =
  | { type: 'text'; md: string }
  | { type: 'callout'; md: string }
  | { type: 'code'; caption?: string }
  | { type: 'diagram'; caption?: string; mermaid?: string }
  | { type: 'exercise'; title: string; prompt: string; hint?: string }
  | { type: 'quiz'; items: Array<{ question: string; answer: string }> }
  | { type: 'visual'; caption?: string }
  // Missions and spot-the-hole challenges stay in English.
  | { type: 'keep' }

export interface LessonVi {
  title: string
  summary: string
  blocks: BlockVi[]
}

// A lesson test in Vietnamese, keyed by question id (choice, code, explain) and by primer key
// (a choice concept or a code/explain id). Options keep the English order: the first is correct.
// `question` may be left out only for “What does this print?” questions.
export interface TestVi {
  choice: Record<string, { question?: string; options: string[]; explain: string }>
  code: Record<string, { title: string; prompt: string; hint?: string }>
  explain: Record<string, { question: string; points: string[]; answer: string }>
  primers: Record<string, string>
}

// A mock interview in Vietnamese (data/lessons/mockTests.ts), keyed by question id. Primers are
// keyed by the coding task or interview question id; the quiz comes from the lesson tests.
export interface MockVi {
  code: Record<string, { title: string; prompt: string; hint?: string }>
  explain: Record<string, { question: string; points: string[]; answer: string }>
  primers: Record<string, string>
}
