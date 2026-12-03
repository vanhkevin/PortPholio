import { LESSON_BY_ID, rememberEnglishOutline } from '..'
import type { LessonBlock } from '../types'
import type { BlockVi, LessonVi } from './types'
import { NET_HTTP_DNS_VI } from './netHttpDns'
import { NET_LATENCY_TCP_VI } from './netLatencyTcp'
import { NET_UDP_TLS_VI } from './netUdpTls'
import { OS_PROCESSES_THREADS_VI } from './osProcessesThreads'
import { SD_BASICS_VI } from './sdBasics'

// Vietnamese lessons by lesson id. A lesson without an entry stays in English.
const LESSONS_VI: Record<string, LessonVi> = {
  'net-latency-tcp': NET_LATENCY_TCP_VI,
  'net-udp-tls': NET_UDP_TLS_VI,
  'net-http-dns': NET_HTTP_DNS_VI,
  'os-processes-threads': OS_PROCESSES_THREADS_VI,
  'sd-basics': SD_BASICS_VI,
}

function mergeBlock(block: LessonBlock, vi: BlockVi): LessonBlock | null {
  if (vi.type === 'keep') return block
  if (vi.type !== block.type) return null
  switch (block.type) {
    case 'text':
    case 'callout':
      return vi.type === 'text' || vi.type === 'callout' ? { ...block, md: vi.md } : null
    case 'code':
    case 'visual':
      return vi.type === 'code' || vi.type === 'visual' ? { ...block, caption: vi.caption ?? block.caption } : null
    case 'diagram':
      return vi.type === 'diagram' ? { ...block, caption: vi.caption ?? block.caption, mermaid: vi.mermaid ?? block.mermaid } : null
    case 'exercise':
      return vi.type === 'exercise' ? { ...block, title: vi.title, prompt: vi.prompt, hint: vi.hint ?? block.hint } : null
    case 'quiz':
      return vi.type === 'quiz' && vi.items.length === block.items.length ? { ...block, items: vi.items } : null
    default:
      return null
  }
}

// Puts the Vietnamese text into the lesson objects themselves, so every screen, the outline and the
// search index read it. Runs once at start-up, before the app is loaded (main.tsx). A lesson whose
// blocks no longer match its English version (the lesson changed) stays in English.
export function applyVietnameseLessons(): string[] {
  const skipped: string[] = []
  for (const [id, vi] of Object.entries(LESSONS_VI)) {
    const lesson = LESSON_BY_ID.get(id)
    if (!lesson) continue
    const blocks = vi.blocks.length === lesson.blocks.length ? lesson.blocks.map((b, i) => mergeBlock(b, vi.blocks[i])) : []
    if (blocks.length === 0 || blocks.some((b) => b === null)) {
      skipped.push(id)
      continue
    }
    rememberEnglishOutline(lesson)
    Object.assign(lesson, { title: vi.title, summary: vi.summary, blocks })
  }
  if (skipped.length > 0 && import.meta.env?.DEV) console.warn('Vietnamese lessons that no longer match their English version (shown in English):', skipped)
  return skipped
}
