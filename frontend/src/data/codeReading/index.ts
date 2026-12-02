import { registerLanguages } from '@/lib/rehypeHighlightLite'
import type { CodeReading } from './types'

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
  const [readings] = await Promise.all([load(), loadGrammars()])
  return readings[slug] ?? null
}
