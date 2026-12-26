// Checks that real queries find the right days. Run after changing the search, its synonyms
// (src/data/searchSynonyms.ts) or many lessons:   npm run check:search
//
// `find`: "<course>:<day>" that must be among the first results of the first two courses, or
// "card:<title>" for an answer shown on top. The first day shown must be one of them.
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import type { SearchEntry, SearchResults } from '../src/lib/searchIndex'

type Lang = 'en' | 'vi'
interface Case {
  query: string
  find: string[]
  corrected?: string
}

const WEB_FLAWS = ['cyber:9', 'cyber:10', 'cyber:11']
const CASES: Case[] = [
  // Vietnamese, with accents
  { query: 'Các lỗi bảo mật thường gặp', find: WEB_FLAWS },
  { query: 'lỗ hổng bảo mật web', find: WEB_FLAWS },
  { query: 'bảo mật', find: ['cyber:1', 'cyber:26'] },
  { query: 'các kiểu tấn công mạng', find: ['cyber:18', 'cyber:19', 'cyber:20'] },
  { query: 'sql injection là gì', find: ['cyber:9', 'card:injection'] },
  { query: 'phân quyền', find: ['cyber:11'] },
  { query: 'mật khẩu lưu thế nào', find: ['cyber:6'] },
  { query: 'tấn công lừa đảo', find: ['cyber:18', 'card:phishing'] },
  { query: 'mã độc', find: ['cyber:19', 'card:malware'] },
  { query: 'mã độc tống tiền', find: ['cyber:23', 'cyber:19', 'card:ransomware'] },
  { query: 'sao lưu dữ liệu', find: ['cyber:23'] },
  { query: 'tường lửa', find: ['cyber:13', 'card:firewall'] },
  { query: 'chữ ký số', find: ['cyber:5', 'card:digital signature'] },
  { query: 'mã hóa', find: ['cyber:4'] },
  { query: 'mã hoá đối xứng', find: ['cyber:4', 'card:symmetric encryption'] },
  { query: 'xác thực hai lớp', find: ['cyber:8', 'card:mfa'] },
  { query: 'bộ nhớ đệm', find: ['systems:6', 'systems:3', 'card:cache'] },
  { query: 'cân bằng tải', find: ['systems:6', 'card:load balancer'] },
  { query: 'độ trễ mạng', find: ['systems:1', 'card:latency'] },
  { query: 'tìm kiếm nhị phân', find: ['dsa:15', 'card:binary search'] },
  { query: 'đệ quy', find: ['python:7', 'card:recursion'] },
  { query: 'vòng lặp', find: ['python:2', 'python:3', 'python:7'] },
  { query: 'đồ thị', find: ['dsa:45', 'card:graph'] },
  { query: 'quy hoạch động', find: ['card:dynamic programming'] },
  { query: 'cửa sổ trượt', find: ['dsa:7', 'card:sliding window'] },
  { query: 'danh sách liên kết', find: ['dsa:19', 'card:linked list'] },
  { query: 'độ phức tạp thuật toán', find: ['card:big o'] },
  { query: 'khi nào dùng hash map', find: ['dsa:2', 'card:hash map'] },
  { query: 'ảo giác của mô hình', find: ['ai:1', 'card:hallucination'] },
  { query: 'thiết kế hệ thống', find: ['systems:6'] },
  { query: 'so sánh tcp và udp', find: ['systems:1', 'systems:2', 'card:tcp', 'card:udp'] },
  { query: 'vì sao python chậm', find: ['python:1'] },
  { query: 'bẳng băm', find: ['python:5', 'dsa:2', 'card:hash table'] },
  { query: 'api key bị lộ', find: ['cyber:15', 'ai:4'] },
  // Vietnamese, without accents
  { query: 'tim kiem nhi phan', find: ['dsa:15', 'card:binary search'] },
  { query: 'loi bao mat', find: WEB_FLAWS },
  { query: 'can bang tai', find: ['systems:6', 'card:load balancer'] },
  { query: 'de quy', find: ['python:7', 'card:recursion'] },
  // English
  { query: 'common security vulnerabilities', find: WEB_FLAWS },
  { query: 'common attacks', find: ['cyber:18', 'cyber:20'] },
  { query: 'What is Big O notation?', find: ['card:big o'] },
  { query: 'how to store passwords', find: ['cyber:6'] },
  { query: 'load balancing', find: ['systems:6', 'card:load balancer'] },
  { query: 'how does caching work', find: ['systems:6', 'systems:3', 'card:cache'] },
  { query: 'binary search', find: ['dsa:15', 'card:binary search'] },
  { query: 'access control', find: ['cyber:11'] },
  { query: 'two sum', find: ['dsa:1', 'dsa:2'] },
  { query: 'sorted', find: ['card:sorted()'] },
  { query: 'threat model', find: ['cyber:2', 'card:threat model'] },
  { query: 'consistent hashing', find: ['systems:34', 'card:consistent hashing'] },
  { query: 'how to prevent xss', find: ['cyber:10', 'card:xss'] },
  { query: 'xss', find: ['cyber:10', 'card:xss'] },
  { query: 'jwt', find: ['cyber:7', 'card:jwt'] },
  // Typing mistakes
  { query: 'sql injecton', find: ['cyber:9'], corrected: 'sql injection' },
  { query: 'phising', find: ['cyber:18', 'card:phishing'], corrected: 'phishing' },
  { query: 'recursoin', find: ['python:7', 'card:recursion'], corrected: 'recursion' },
]
const DAYS_LOOKED_AT = 8

const lang = process.argv[2] as Lang | undefined
if (!lang) {
  // The language is read once when the app loads: one process for each.
  const self = fileURLToPath(import.meta.url)
  const codes = (['en', 'vi'] as const).map((l) => spawnSync(process.execPath, [...process.execArgv, self, l], { stdio: 'inherit' }).status)
  process.exit(codes.every((c) => c === 0) ? 0 : 1)
}

Object.assign(globalThis, { localStorage: { getItem: (key: string) => (key === 'roadmap-lang' ? lang : null), setItem: () => {}, removeItem: () => {} } })
await import('../src/data/roadmap/plan')
if (lang === 'vi') (await import('../src/data/lessons/vi')).applyVietnameseLessons()
const { getSearchEntries, search } = await import('../src/lib/searchIndex')
const { PLAN_TRACKS } = await import('../src/data/roadmap/studyDays')

const courses = PLAN_TRACKS.map((id) => ({ id, title: id }))
const entries: SearchEntry[] = getSearchEntries(courses)
const isVerbose = process.argv.includes('-v')
const problems: string[] = []
let slowest = 0

const cardNames = (r: SearchResults) => r.cards.map((c) => `card:${c.entry.title.toLowerCase()}`)
const dayNames = (r: SearchResults) => r.courses.slice(0, 2).flatMap((c) => c.days.slice(0, DAYS_LOOKED_AT).map((d) => `${c.course.id}:${d.day}`))

for (const { query, find, corrected } of CASES) {
  const start = performance.now()
  const results = search(entries, query, { courses, activeCourse: 'dsa', course: null })
  const time = performance.now() - start
  slowest = Math.max(slowest, time)
  const cards = cardNames(results)
  const days = dayNames(results)
  if (isVerbose) {
    console.log(`\n# ${query}${results.corrected ? ` -> ${results.corrected}` : ''} (${time.toFixed(0)} ms)\n  ${cards.join(' | ') || '(no card)'}`)
    for (const c of results.courses)
      console.log(`  ${c.course.id}: ${c.days.map((d) => `${d.day} [${d.hits.slice(0, 2).map((h) => `${h.entry.title} ~ ${h.find || '-'}`).join(' | ')}]`).join('  ')}`)
  }
  const missing = find.filter((f) => !(f.startsWith('card:') ? cards : days).includes(f))
  if (missing.length > 0) problems.push(`"${query}": ${missing.join(', ')} not found (got ${[...cards, ...days].join(', ') || 'nothing'})`)
  const wanted = find.filter((f) => !f.startsWith('card:'))
  if (wanted.length > 0 && !wanted.includes(days[0])) problems.push(`"${query}": ${days[0]} comes first`)
  if (corrected !== undefined && results.corrected !== corrected) problems.push(`"${query}": corrected to "${results.corrected}", not "${corrected}"`)
}
console.log(`\n${lang}: ${CASES.length} queries, slowest ${slowest.toFixed(0)} ms, ${problems.length} problem(s)`)
if (problems.length > 0) {
  console.error(`- ${problems.join('\n- ')}`)
  process.exit(1)
}
