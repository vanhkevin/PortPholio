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
