import { LESSON_BY_ID, LESSON_TESTS, rememberEnglishOutline } from '..'
import { GLOSSARY } from '../glossary'
import { GLOSSARY_VI } from './glossary'
import { CATEGORY_REFERENCES, CS_REFERENCES, SD_REFERENCES } from '@/data/roadmap/references'
import { DSA_REFERENCES_VI } from '@/data/roadmap/vi/dsaReferences'
import { CS_REFERENCES_VI } from '@/data/roadmap/vi/csReferences'
import { SD_REFERENCES_VI } from '@/data/roadmap/vi/sdReferences'
import type { TaskReference } from '@/data/roadmap/types'
import type { ReferenceVi } from '@/data/roadmap/vi/sdReferences'
import { PRINT } from '../tests/helpers'
import { MOCK_TESTS, type MockTest } from '../mockTests'
import type { LessonBlock, LessonTest } from '../types'
import type { BlockVi, LessonVi, MockVi, TestVi } from './types'
import { MOCK_TESTS_VI } from './mockTests'
import { NET_HTTP_DNS_VI } from './netHttpDns'
import { NET_LATENCY_TCP_VI } from './netLatencyTcp'
import { NET_UDP_TLS_VI } from './netUdpTls'
import { OS_PROCESSES_THREADS_VI } from './osProcessesThreads'
import { DSA_ARRAYS_HASHING_VI } from './dsaArraysHashing'
import { DSA_BINARY_SEARCH_VI } from './dsaBinarySearch'
import { DSA_LINKED_LIST_VI } from './dsaLinkedList'
import { DSA_SLIDING_WINDOW_VI } from './dsaSlidingWindow'
import { DSA_STACK_VI } from './dsaStack'
import { DSA_TREES_VI } from './dsaTrees'
import { DSA_TRIES_VI } from './dsaTries'
import { DSA_HEAP_VI } from './dsaHeap'
import { DSA_BACKTRACKING_VI } from './dsaBacktracking'
import { DSA_GRAPHS_VI } from './dsaGraphs'
import { DSA_TWO_POINTERS_VI } from './dsaTwoPointers'
import { SD_BASICS_VI } from './sdBasics'
import { LESSON_CHECKS } from '../checks'
import { LESSON_TICKETS } from '../tickets'
import { applyVietnameseTicket } from './tickets'
import { CHALLENGES } from '../challenges'
import { CHALLENGES_VI } from './challenges'
import { CYBER_CHECKS_VI } from './checks/cyber'
import { SYSTEM_DESIGN_CHECKS_VI } from './checks/systemDesign'
import { AI_AGENTS_VI, AI_EVALS_VI, AI_LLM_BASICS_VI, AI_PROMPTS_API_VI, AI_RAG_VI } from './ai'
import { CYBER_ACCESS_CONTROL_VI, CYBER_BACKUPS_VI, CYBER_CIA_THREATS_VI, CYBER_ENCRYPTION_VI, CYBER_HARDENING_VI, CYBER_HASHING_VI, CYBER_INCIDENT_RESPONSE_VI, CYBER_INJECTION_VI, CYBER_LEAST_PRIVILEGE_VI, CYBER_LOGGING_DETECTION_VI, CYBER_MALWARE_VI, CYBER_NETWORK_DEFENSE_VI, CYBER_OAUTH_VI, CYBER_PACKET_CAPTURE_VI, CYBER_PASSWORDS_VI, CYBER_PASSWORD_ATTACKS_VI, CYBER_PORT_SCANNING_VI, CYBER_SECRETS_SUPPLY_CHAIN_VI, CYBER_SECURITY_REVIEW_VI, CYBER_SESSIONS_JWT_VI, CYBER_SIGNATURES_VI, CYBER_SOCIAL_ENGINEERING_VI, CYBER_THREAT_MODELING_VI, CYBER_TLS_MITM_VI, CYBER_XSS_CSRF_VI, CYBER_ZERO_TRUST_VI } from './cyber'
import { NN_BIGRAM_VI, NN_MICROGRAD_VI, NN_GPT_VI, NN_MLP_VI, NN_TOKENIZER_VI, NN_TRAINING_HEALTH_VI } from './nn'
import { NET_HTTP_DNS_TEST_VI } from './tests/netHttpDns'
import { NET_LATENCY_TCP_TEST_VI } from './tests/netLatencyTcp'
import { NET_UDP_TLS_TEST_VI } from './tests/netUdpTls'
import { OS_PROCESSES_THREADS_TEST_VI } from './tests/osProcessesThreads'
import { DSA_ARRAYS_HASHING_TEST_VI } from './tests/dsaArraysHashing'
import { DSA_TWO_POINTERS_TEST_VI } from './tests/dsaTwoPointers'
import { DSA_SLIDING_WINDOW_TEST_VI } from './tests/dsaSlidingWindow'
import { DSA_BINARY_SEARCH_TEST_VI } from './tests/dsaBinarySearch'
import { DSA_LINKED_LIST_TEST_VI } from './tests/dsaLinkedList'
import { DSA_STACK_TEST_VI } from './tests/dsaStack'
import { DSA_TREES_TEST_VI } from './tests/dsaTrees'
import { DSA_TRIES_TEST_VI } from './tests/dsaTries'
import { DSA_HEAP_TEST_VI } from './tests/dsaHeap'
import { DSA_BACKTRACKING_TEST_VI } from './tests/dsaBacktracking'
import { DSA_GRAPHS_TEST_VI } from './tests/dsaGraphs'
import { SD_BASICS_TEST_VI } from './tests/sdBasics'
import { AI_AGENTS_TEST_VI, AI_EVALS_TEST_VI, AI_LLM_BASICS_TEST_VI, AI_PROMPTS_API_TEST_VI, AI_RAG_TEST_VI } from './tests/ai'
import { CYBER_ACCESS_CONTROL_TEST_VI, CYBER_BACKUPS_TEST_VI, CYBER_CIA_THREATS_TEST_VI, CYBER_ENCRYPTION_TEST_VI, CYBER_HARDENING_TEST_VI, CYBER_HASHING_TEST_VI, CYBER_INCIDENT_RESPONSE_TEST_VI, CYBER_INJECTION_TEST_VI, CYBER_LEAST_PRIVILEGE_TEST_VI, CYBER_LOGGING_DETECTION_TEST_VI, CYBER_MALWARE_TEST_VI, CYBER_NETWORK_DEFENSE_TEST_VI, CYBER_OAUTH_TEST_VI, CYBER_PACKET_CAPTURE_TEST_VI, CYBER_PASSWORDS_TEST_VI, CYBER_PASSWORD_ATTACKS_TEST_VI, CYBER_PORT_SCANNING_TEST_VI, CYBER_SECRETS_SUPPLY_CHAIN_TEST_VI, CYBER_SECURITY_REVIEW_TEST_VI, CYBER_SESSIONS_JWT_TEST_VI, CYBER_SIGNATURES_TEST_VI, CYBER_SOCIAL_ENGINEERING_TEST_VI, CYBER_THREAT_MODELING_TEST_VI, CYBER_TLS_MITM_TEST_VI, CYBER_XSS_CSRF_TEST_VI, CYBER_ZERO_TRUST_TEST_VI } from './tests/cyber'
import { NN_BIGRAM_TEST_VI, NN_MICROGRAD_TEST_VI, NN_GPT_TEST_VI, NN_MLP_TEST_VI, NN_TOKENIZER_TEST_VI, NN_TRAINING_HEALTH_TEST_VI } from './tests/nn'

// Vietnamese lessons by lesson id. A lesson without an entry stays in English.
const LESSONS_VI: Record<string, LessonVi> = {
  'net-latency-tcp': NET_LATENCY_TCP_VI,
  'net-udp-tls': NET_UDP_TLS_VI,
  'net-http-dns': NET_HTTP_DNS_VI,
  'os-processes-threads': OS_PROCESSES_THREADS_VI,
  'sd-basics': SD_BASICS_VI,
  'dsa-arrays-hashing': DSA_ARRAYS_HASHING_VI,
  'dsa-two-pointers': DSA_TWO_POINTERS_VI,
  'dsa-sliding-window': DSA_SLIDING_WINDOW_VI,
  'dsa-stack': DSA_STACK_VI,
  'dsa-binary-search': DSA_BINARY_SEARCH_VI,
  'dsa-linked-list': DSA_LINKED_LIST_VI,
  'dsa-trees': DSA_TREES_VI,
  'dsa-tries': DSA_TRIES_VI,
  'dsa-heap': DSA_HEAP_VI,
  'dsa-backtracking': DSA_BACKTRACKING_VI,
  'dsa-graphs': DSA_GRAPHS_VI,
  'ai-llm-basics': AI_LLM_BASICS_VI,
  'ai-prompts-api': AI_PROMPTS_API_VI,
  'ai-rag': AI_RAG_VI,
  'ai-evals': AI_EVALS_VI,
  'ai-agents': AI_AGENTS_VI,
  'nn-micrograd': NN_MICROGRAD_VI,
  'nn-bigram': NN_BIGRAM_VI,
  'nn-mlp': NN_MLP_VI,
  'nn-training-health': NN_TRAINING_HEALTH_VI,
  'nn-gpt': NN_GPT_VI,
  'nn-tokenizer': NN_TOKENIZER_VI,
  'cyber-cia-threats': CYBER_CIA_THREATS_VI,
  'cyber-threat-modeling': CYBER_THREAT_MODELING_VI,
  'cyber-hashing': CYBER_HASHING_VI,
  'cyber-encryption': CYBER_ENCRYPTION_VI,
  'cyber-signatures': CYBER_SIGNATURES_VI,
  'cyber-passwords': CYBER_PASSWORDS_VI,
  'cyber-sessions-jwt': CYBER_SESSIONS_JWT_VI,
  'cyber-oauth': CYBER_OAUTH_VI,
  'cyber-injection': CYBER_INJECTION_VI,
  'cyber-xss-csrf': CYBER_XSS_CSRF_VI,
  'cyber-access-control': CYBER_ACCESS_CONTROL_VI,
  'cyber-tls-mitm': CYBER_TLS_MITM_VI,
  'cyber-network-defense': CYBER_NETWORK_DEFENSE_VI,
  'cyber-least-privilege': CYBER_LEAST_PRIVILEGE_VI,
  'cyber-secrets-supply-chain': CYBER_SECRETS_SUPPLY_CHAIN_VI,
  'cyber-logging-detection': CYBER_LOGGING_DETECTION_VI,
  'cyber-incident-response': CYBER_INCIDENT_RESPONSE_VI,
  'cyber-social-engineering': CYBER_SOCIAL_ENGINEERING_VI,
  'cyber-malware': CYBER_MALWARE_VI,
  'cyber-password-attacks': CYBER_PASSWORD_ATTACKS_VI,
  'cyber-hardening': CYBER_HARDENING_VI,
  'cyber-zero-trust': CYBER_ZERO_TRUST_VI,
  'cyber-backups': CYBER_BACKUPS_VI,
  'cyber-port-scanning': CYBER_PORT_SCANNING_VI,
  'cyber-packet-capture': CYBER_PACKET_CAPTURE_VI,
  'cyber-security-review': CYBER_SECURITY_REVIEW_VI,
}

// Vietnamese lesson tests by lesson id. A test without an entry stays in English.
const TESTS_VI: Record<string, TestVi> = {
  'net-latency-tcp': NET_LATENCY_TCP_TEST_VI,
  'net-udp-tls': NET_UDP_TLS_TEST_VI,
  'net-http-dns': NET_HTTP_DNS_TEST_VI,
  'os-processes-threads': OS_PROCESSES_THREADS_TEST_VI,
  'sd-basics': SD_BASICS_TEST_VI,
  'dsa-arrays-hashing': DSA_ARRAYS_HASHING_TEST_VI,
  'dsa-two-pointers': DSA_TWO_POINTERS_TEST_VI,
  'dsa-sliding-window': DSA_SLIDING_WINDOW_TEST_VI,
  'dsa-stack': DSA_STACK_TEST_VI,
  'dsa-binary-search': DSA_BINARY_SEARCH_TEST_VI,
  'dsa-linked-list': DSA_LINKED_LIST_TEST_VI,
  'dsa-trees': DSA_TREES_TEST_VI,
  'dsa-tries': DSA_TRIES_TEST_VI,
  'dsa-heap': DSA_HEAP_TEST_VI,
  'dsa-backtracking': DSA_BACKTRACKING_TEST_VI,
  'dsa-graphs': DSA_GRAPHS_TEST_VI,
  'ai-llm-basics': AI_LLM_BASICS_TEST_VI,
  'ai-prompts-api': AI_PROMPTS_API_TEST_VI,
  'ai-rag': AI_RAG_TEST_VI,
  'ai-evals': AI_EVALS_TEST_VI,
  'ai-agents': AI_AGENTS_TEST_VI,
  'nn-micrograd': NN_MICROGRAD_TEST_VI,
  'nn-bigram': NN_BIGRAM_TEST_VI,
  'nn-mlp': NN_MLP_TEST_VI,
  'nn-training-health': NN_TRAINING_HEALTH_TEST_VI,
  'nn-gpt': NN_GPT_TEST_VI,
  'nn-tokenizer': NN_TOKENIZER_TEST_VI,
  'cyber-cia-threats': CYBER_CIA_THREATS_TEST_VI,
  'cyber-threat-modeling': CYBER_THREAT_MODELING_TEST_VI,
  'cyber-hashing': CYBER_HASHING_TEST_VI,
  'cyber-encryption': CYBER_ENCRYPTION_TEST_VI,
  'cyber-signatures': CYBER_SIGNATURES_TEST_VI,
  'cyber-passwords': CYBER_PASSWORDS_TEST_VI,
  'cyber-sessions-jwt': CYBER_SESSIONS_JWT_TEST_VI,
  'cyber-oauth': CYBER_OAUTH_TEST_VI,
  'cyber-injection': CYBER_INJECTION_TEST_VI,
  'cyber-xss-csrf': CYBER_XSS_CSRF_TEST_VI,
  'cyber-access-control': CYBER_ACCESS_CONTROL_TEST_VI,
  'cyber-tls-mitm': CYBER_TLS_MITM_TEST_VI,
  'cyber-network-defense': CYBER_NETWORK_DEFENSE_TEST_VI,
  'cyber-least-privilege': CYBER_LEAST_PRIVILEGE_TEST_VI,
  'cyber-secrets-supply-chain': CYBER_SECRETS_SUPPLY_CHAIN_TEST_VI,
  'cyber-logging-detection': CYBER_LOGGING_DETECTION_TEST_VI,
  'cyber-incident-response': CYBER_INCIDENT_RESPONSE_TEST_VI,
  'cyber-social-engineering': CYBER_SOCIAL_ENGINEERING_TEST_VI,
  'cyber-malware': CYBER_MALWARE_TEST_VI,
  'cyber-password-attacks': CYBER_PASSWORD_ATTACKS_TEST_VI,
  'cyber-hardening': CYBER_HARDENING_TEST_VI,
  'cyber-zero-trust': CYBER_ZERO_TRUST_TEST_VI,
  'cyber-backups': CYBER_BACKUPS_TEST_VI,
  'cyber-port-scanning': CYBER_PORT_SCANNING_TEST_VI,
  'cyber-packet-capture': CYBER_PACKET_CAPTURE_TEST_VI,
  'cyber-security-review': CYBER_SECURITY_REVIEW_TEST_VI,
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
function testMatches(test: LessonTest, vi: TestVi): boolean {
  const primerKeys = [
    ...test.choice.flatMap((q) => (q.primer ? [q.concept ?? q.id] : [])),
    ...[...test.code, ...test.explain].flatMap((q) => (q.primer ? [q.id] : [])),
  ]
  return (
    test.choice.length === Object.keys(vi.choice).length &&
    test.choice.every((q) => {
      const v = vi.choice[q.id]
      if (!v || v.options.length !== q.options.length) return false
      // A printed output is the same in every language.
      return q.question === PRINT ? v.options.every((o, i) => o === q.options[i]) : v.question !== undefined
    }) &&
    test.code.length === Object.keys(vi.code).length &&
    test.code.every((q) => vi.code[q.id]) &&
    test.explain.length === Object.keys(vi.explain).length &&
    test.explain.every((q) => vi.explain[q.id]) &&
    new Set(primerKeys).size === Object.keys(vi.primers).length &&
    primerKeys.every((key) => vi.primers[key] !== undefined)
  )
}

// Puts the Vietnamese text into the test's question objects. A test whose questions no longer
// match the Vietnamese entries (questions were added, removed or changed) stays in English.
function applyVietnameseTest(test: LessonTest, vi: TestVi) {
  const withRead = <T extends { primer?: { read: string } }>(q: T, key: string) =>
    q.primer ? { primer: { ...q.primer, read: vi.primers[key] } } : {}
  for (const q of test.choice) {
    const v = vi.choice[q.id]
    Object.assign(q, { question: v.question ?? q.question, options: v.options, explain: v.explain }, withRead(q, q.concept ?? q.id))
  }
  for (const q of test.code) Object.assign(q, vi.code[q.id], { hint: vi.code[q.id].hint ?? q.hint }, withRead(q, q.id))
  for (const q of test.explain) Object.assign(q, vi.explain[q.id], withRead(q, q.id))
}

// A mock interview whose coding tasks, interview questions or primers changed stays in English.
function applyVietnameseMock(mock: MockTest, vi: MockVi): boolean {
  const items = [...mock.code, ...mock.explain]
  const primerIds = items.flatMap((q) => (q.primer ? [q.id] : []))
  const matches =
    mock.code.length === Object.keys(vi.code).length &&
    mock.code.every((q) => vi.code[q.id]) &&
    mock.explain.length === Object.keys(vi.explain).length &&
    mock.explain.every((q) => vi.explain[q.id]?.points.length === q.points.length) &&
    primerIds.length === Object.keys(vi.primers).length &&
    primerIds.every((id) => vi.primers[id] !== undefined)
  if (!matches) return false
  const withRead = (q: (typeof items)[number]) => (q.primer ? { primer: { ...q.primer, read: vi.primers[q.id] } } : {})
  for (const q of mock.code) Object.assign(q, vi.code[q.id], { hint: vi.code[q.id].hint ?? q.hint }, withRead(q))
  for (const q of mock.explain) Object.assign(q, vi.explain[q.id], withRead(q))
  return true
}

// A theory card whose lists changed length since it was translated stays in English.
function applyVietnameseReference(ref: TaskReference, vi: ReferenceVi): boolean {
  const same = (a: unknown[] | undefined, b: unknown[] | undefined) => (a?.length ?? 0) === (b?.length ?? 0)
  if (!same(ref.recognize, vi.recognize) || !same(ref.inWork, vi.inWork) || !same(ref.points, vi.points) || !same(ref.complexity, vi.complexity) || !same(ref.pitfalls, vi.pitfalls) || !same(ref.quiz, vi.quiz)) return false
  Object.assign(ref, {
    title: vi.title,
    summary: vi.summary,
    recognizeTitle: vi.recognizeTitle ?? ref.recognizeTitle,
    recognize: vi.recognize ?? ref.recognize,
    inWork: vi.inWork ?? ref.inWork,
    points: vi.points,
    tableTitle: vi.tableTitle ?? ref.tableTitle,
    complexity: ref.complexity?.map((row, i) => ({ ...row, cost: vi.complexity?.[i][0] ?? row.cost, note: vi.complexity?.[i][1] ?? undefined })),
    pitfalls: vi.pitfalls?.map(([title, fix]) => ({ title, fix })) ?? ref.pitfalls,
    interview: ref.interview && vi.when ? { ...ref.interview, when: vi.when } : ref.interview,
    quiz: vi.quiz?.map(([question, answer]) => ({ question, answer })) ?? ref.quiz,
  })
  return true
}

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
  for (const [key, [en, example]] of Object.entries(GLOSSARY_VI)) {
    if (GLOSSARY[key]) Object.assign(GLOSSARY[key], { en, example })
    else skipped.push(`glossary: ${key}`)
  }
  for (const [refs, refsVi] of [[SD_REFERENCES, SD_REFERENCES_VI], [CS_REFERENCES, CS_REFERENCES_VI], [CATEGORY_REFERENCES, DSA_REFERENCES_VI]] as const) {
    for (const [slug, vi] of Object.entries(refsVi)) {
      const ref = refs[slug]
      if (!ref || !applyVietnameseReference(ref, vi)) skipped.push(`theory: ${slug}`)
    }
  }
  for (const [id, vi] of Object.entries(TESTS_VI)) {
    const test = LESSON_TESTS[id]
    if (!test) continue
    if (!testMatches(test, vi)) {
      skipped.push(`${id} (test)`)
      continue
    }
    applyVietnameseTest(test, vi)
  }
  for (const [day, vi] of Object.entries(MOCK_TESTS_VI)) {
    const mock = MOCK_TESTS[day]
    if (!mock || !applyVietnameseMock(mock, vi)) skipped.push(`mock ${day}`)
  }
  for (const [id, vi] of Object.entries(CHALLENGES_VI)) {
    const challenge = CHALLENGES[id]
    const matches = challenge?.kind === 'guess' ? 'options' in vi && vi.options.length === challenge.options.length : challenge?.kind === 'code' && 'prompt' in vi
    if (matches) Object.assign(challenge, vi)
    else skipped.push(`${id} (challenge)`)
  }
  for (const [id, ticket] of Object.entries(LESSON_TICKETS)) if (!applyVietnameseTicket(id, ticket)) skipped.push(`${id} (ticket)`)
  const checksVi = { ...SYSTEM_DESIGN_CHECKS_VI, ...CYBER_CHECKS_VI }
  for (const [id, checks] of Object.entries(LESSON_CHECKS)) {
    const rows = checksVi[id]
    if (rows?.length === checks.length) checks.forEach((check, i) => Object.assign(check, { question: rows[i][0], options: rows[i].slice(1, 4), explain: rows[i][4] }))
    else skipped.push(`${id} (checks)`)
  }
  if (skipped.length > 0 && import.meta.env?.DEV) console.warn('Vietnamese lessons and tests that no longer match their English version (shown in English):', skipped)
  return skipped
}
