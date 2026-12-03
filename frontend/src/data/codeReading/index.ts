import { registerLanguages } from '@/lib/rehypeHighlightLite'
import { getLang } from '@/lib/lang'
import type { CodeReading, CodeReadingVi } from './types'

type Readings = Record<string, CodeReading>

// One chunk per NeetCode category, loaded only when a panel is opened.
const LOADERS: Record<string, () => Promise<Readings>> = {
  'Arrays & Hashing': async () => (await import('./arraysHashing')).ARRAYS_HASHING,
  'Two Pointers': async () => (await import('./twoPointers')).TWO_POINTERS,
  'Sliding Window': async () => (await import('./slidingWindow')).SLIDING_WINDOW,
  Stack: async () => (await import('./stack')).STACK,
  'Binary Search': async () => (await import('./binarySearch')).BINARY_SEARCH,
  'Linked List': async () => (await import('./linkedList')).LINKED_LIST,
  Trees: async () => (await import('./trees')).TREES,
  Tries: async () => (await import('./tries')).TRIES,
  Heap: async () => (await import('./heap')).HEAP,
  Backtracking: async () => (await import('./backtracking')).BACKTRACKING,
  Graphs: async () => (await import('./graphs')).GRAPHS,
  'Advanced Graphs': async () => (await import('./advancedGraphs')).ADVANCED_GRAPHS,
  '1-D DP': async () => (await import('./dp1d')).DP_1D,
  '2-D DP': async () => (await import('./dp2d')).DP_2D,
}

// Vietnamese text for a category, by problem slug. A category without an entry stays in English.
const VI_LOADERS: Record<string, () => Promise<Record<string, CodeReadingVi>>> = {
  'Arrays & Hashing': async () => (await import('./vi/arraysHashing')).ARRAYS_HASHING_VI,
  'Two Pointers': async () => (await import('./vi/twoPointers')).TWO_POINTERS_VI,
  'Sliding Window': async () => (await import('./vi/slidingWindow')).SLIDING_WINDOW_VI,
  Stack: async () => (await import('./vi/stack')).STACK_VI,
  'Binary Search': async () => (await import('./vi/binarySearch')).BINARY_SEARCH_VI,
  'Linked List': async () => (await import('./vi/linkedList')).LINKED_LIST_VI,
  Trees: async () => (await import('./vi/trees')).TREES_VI,
  Tries: async () => (await import('./vi/tries')).TRIES_VI,
  Heap: async () => (await import('./vi/heap')).HEAP_VI,
  Backtracking: async () => (await import('./vi/backtracking')).BACKTRACKING_VI,
  Graphs: async () => (await import('./vi/graphs')).GRAPHS_VI,
  'Advanced Graphs': async () => (await import('./vi/advancedGraphs')).ADVANCED_GRAPHS_VI,
  '1-D DP': async () => (await import('./vi/dp1d')).DP_1D_VI,
  '2-D DP': async () => (await import('./vi/dp2d')).DP_2D_VI,
}

// The code, the example and the complexity stay as they are; a reading whose notes changed in
// number since it was translated stays in English.
function withVietnamese(reading: CodeReading, vi: CodeReadingVi | undefined): CodeReading {
  if (!vi || vi.notes.length !== reading.notes.length) return reading
  return { ...reading, problem: vi.problem, idea: vi.idea, notes: vi.notes, example: { ...reading.example, why: vi.why ?? reading.example.why } }
}

let grammarsLoaded: Promise<void> | null = null

function loadGrammars(): Promise<void> {
  grammarsLoaded ??= (async () => {
    const [php, java] = await Promise.all([import('highlight.js/lib/languages/php'), import('highlight.js/lib/languages/java')])
    registerLanguages({ php: php.default, java: java.default })
  })()
  return grammarsLoaded
}

export function hasCodeReading(category: string | undefined): boolean {
  return category !== undefined && category in LOADERS
}

export async function loadCodeReading(category: string, slug: string): Promise<CodeReading | null> {
  const load = LOADERS[category]
  if (!load) return null
  const loadVi = getLang() === 'vi' ? VI_LOADERS[category] : undefined
  const [readings, vi] = await Promise.all([load(), loadVi?.(), loadGrammars()])
  const reading = readings[slug]
  return reading ? withVietnamese(reading, vi?.[slug]) : null
}
