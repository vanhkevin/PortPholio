// Checks a private study track and writes the SQL that uploads it (owner-only table, see
// supabase/migrations/012_private_tracks.sql). The track's content is kept outside this public
// repository; only this tool lives here.
//
//   npx tsx scripts/build-private-track.ts <track.ts> <out.sql>
//
// <track.ts> default-exports a PrivateTrackSource. Paste <out.sql> into the Supabase SQL Editor;
// running it again replaces the track (progress is kept: task ids depend on lesson ids).
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { trackSchema } from '../src/lib/privateTrackSchema'
import { runMission } from '../src/lib/missionEngine'
import type { Mission } from '../src/data/lessons/types'
import { GLOSSARY } from '../src/data/lessons/glossary'

const [input, output] = process.argv.slice(2)
if (!input || !output) {
  console.error('Usage: npx tsx scripts/build-private-track.ts <track.ts> <out.sql>')
  process.exit(1)
}

const mod = (await import(pathToFileURL(resolve(input)).href)) as { default: unknown }
const parsed = trackSchema.safeParse(mod.default)
if (!parsed.success) {
  console.error(parsed.error.issues.map((i) => `- ${i.path.join('.')}: ${i.message}`).join('\n'))
  process.exit(1)
}
const track = parsed.data
const problems: string[] = []
const fail = (msg: string) => problems.push(msg)

const pythonDir = mkdtempSync(join(tmpdir(), 'track-check-'))
function runPython(code: string) {
  const file = join(pythonDir, 'snippet.py')
  writeFileSync(file, code)
  const r = spawnSync(process.platform === 'win32' ? 'python' : 'python3', ['-I', file], { encoding: 'utf-8', timeout: 20_000 })
  return { ok: r.status === 0, out: (r.stdout ?? '').replace(/\r/g, '').trimEnd(), err: (r.stderr ?? '').trim().split('\n').pop() ?? '' }
}
function checkTask(where: string, q: { prompt: string; starter: string; tests: string; solution: string }) {
  checkTerms(where, q.prompt)
  const solved = runPython(`${q.solution}\n${q.tests}`)
  if (!solved.ok) fail(`${where}: solution fails its tests: ${solved.err}`)
  if (runPython(`${q.starter}\n${q.tests}`).ok) fail(`${where}: starter passes its tests`)
}
// Every `print(...)  # output` line must print its comment; a longer output is given in the lines "# ..." after it.
function checkExample(where: string, code: string) {
  const r = runPython(code)
  if (!r.ok) return fail(`${where}: raises ${r.err}`)
  const expected = code.split('\n').flatMap((line) => {
    const m = /^\s*print\(.*\)\s+# (.*)$/.exec(line) ?? /^# (?:> )(.*)$/.exec(line)
    return m ? [m[1].trimEnd()] : []
  })
  if (expected.length > 0 && expected.join('\n') !== r.out) fail(`${where}: prints\n${r.out}\n--- comments say ---\n${expected.join('\n')}`)
}

const lessonIds = new Set<string>()
for (const lesson of track.lessons) {
  if (lessonIds.has(lesson.id)) fail(`duplicate lesson id ${lesson.id}`)
  lessonIds.add(lesson.id)
}
const planned = track.modules.flatMap((m) => m.days.flatMap((d) => d.lessons))
for (const id of planned) if (!lessonIds.has(id)) fail(`a day lists unknown lesson ${id}`)
for (const id of lessonIds) if (!planned.includes(id)) fail(`lesson ${id} is in no day`)

// Section names a primer may point at: `## headings` of the lesson.
const headings = new Map(
  track.lessons.map((l) => [
    l.id,
    new Set(l.blocks.flatMap((b) => (b.type === 'text' ? b.md.split('\n').filter((x) => x.startsWith('## ')).map((x) => x.slice(3).replace(/[*_`]/g, '').trim()) : []))),
  ])
)
const TERM = /\[\[([A-Za-z][^\]|\n]*)(?:\|[^\]\n]+)?\]\]/g
const words = new Set([...Object.keys(GLOSSARY), ...Object.keys(track.glossary)])
function checkTerms(where: string, md: string) {
  for (const m of md.replace(/```[\s\S]*?```|`[^`\n]*`/g, '').matchAll(TERM)) if (!words.has(m[1].trim().toLowerCase())) fail(`${where}: unknown word "${m[1]}"`)
}
for (const lesson of track.lessons) for (const b of lesson.blocks) if (b.type === 'text' || b.type === 'callout') checkTerms(lesson.id, b.md)

// Plays the walkthrough: the flag must appear at its end, not before, and without a foul.
function checkMission(where: string, mission: Mission) {
  checkTerms(where, `${mission.story}\n${mission.debrief}`)
  if (runMission(mission, mission.start || 'help', []).hasFlag) fail(`${where}: the starting input already shows the flag`)
  const steps = new Set(mission.rules.flatMap((r) => (r.id ? [r.id] : [])))
  for (const rule of mission.rules) for (const need of rule.needs ?? []) if (!steps.has(need)) fail(`${where}: no rule sets step "${need}"`)
  let seen: string[] = []
  let cwd: string | undefined
  mission.walkthrough.forEach((input, i) => {
    const reply = runMission(mission, input, seen, cwd)
    seen = reply.seen
    cwd = reply.cwd
    const isLast = i === mission.walkthrough.length - 1
    if (reply.text === mission.fallback) fail(`${where}: step ${i + 1} of the walkthrough matches no rule`)
    if (reply.isFoul) fail(`${where}: step ${i + 1} of the walkthrough is a foul`)
    if (reply.hasFlag !== isLast) fail(`${where}: step ${i + 1} of the walkthrough ${isLast ? 'does not show' : 'already shows'} the flag`)
  })
}
const missionIds = new Set<string>()
for (const lesson of track.lessons) {
  for (const b of lesson.blocks) {
    const id = b.type === 'mission' ? b.mission.id : b.type === 'spot' ? b.challenge.id : b.type === 'exercise' || b.type === 'code' ? b.id : null
    if (id && missionIds.has(`${lesson.id}:${id}`)) fail(`${lesson.id}: duplicate challenge id ${id}`)
    if (id) missionIds.add(`${lesson.id}:${id}`)
    if (b.type === 'code') checkExample(`${lesson.id}/${b.id}`, b.code)
    if (b.type === 'exercise') checkTask(`${lesson.id}/${b.id}`, b)
    if (b.type === 'mission') checkMission(`${lesson.id}/${b.mission.id}`, b.mission)
    if (b.type === 'spot') {
      checkTerms(`${lesson.id}/${id}`, `${b.challenge.prompt}\n${b.challenge.explain}`)
      const lines = b.challenge.code.split('\n')
      for (const n of b.challenge.lines) if (!lines[n - 1]?.trim()) fail(`${lesson.id}/${id}: line ${n} is empty`)
    }
  }
}
for (const [lessonId, test] of Object.entries(track.tests)) for (const m of test.missions) checkMission(`${lessonId}/test/${m.id}`, m)

for (const [lessonId, test] of Object.entries(track.tests)) {
  if (!lessonIds.has(lessonId)) fail(`test for unknown lesson ${lessonId}`)
  const ids = new Set<string>()
  const concepts = new Map<string, number>()
  for (const q of [...test.choice, ...test.code, ...test.explain]) {
    if (ids.has(q.id)) fail(`${lessonId}: duplicate question id ${q.id}`)
    ids.add(q.id)
    if (q.primer?.section && !headings.get(lessonId)?.has(q.primer.section)) fail(`${lessonId}/${q.id}: primer section "${q.primer.section}" is not a heading`)
    if (q.primer) checkTerms(`${lessonId}/${q.id}`, q.primer.read)
  }
  for (const q of test.choice) {
    concepts.set(q.concept ?? q.id, (concepts.get(q.concept ?? q.id) ?? 0) + 1)
    if (new Set(q.options).size !== q.options.length) fail(`${lessonId}/${q.id}: duplicate options`)
    checkTerms(`${lessonId}/${q.id}`, `${q.question}\n${q.explain}`)
  }
  for (const [concept, n] of concepts) if (n < 2) fail(`${lessonId}: concept ${concept} has only ${n} question`)
  for (const q of test.code) checkTask(`${lessonId}/${q.id}`, q)
  for (const q of test.choice) {
    if (q.question !== 'What does this print?') continue
    const r = runPython(q.code ?? '')
    if (!r.ok || r.out !== q.options[0]) fail(`${lessonId}/${q.id}: prints ${JSON.stringify(r.out)} ${r.err}`)
    if (q.options.slice(1).includes(r.out)) fail(`${lessonId}/${q.id}: a wrong option equals the output`)
  }
  for (const q of test.explain) checkTerms(`${lessonId}/${q.id}`, `${q.question}\n${q.answer}`)
}

rmSync(pythonDir, { recursive: true, force: true })
if (problems.length > 0) {
  console.error(`${problems.length} problem(s):\n- ${problems.join('\n- ')}`)
  process.exit(1)
}

const json = JSON.stringify(mod.default)
let tag = 'track'
while (json.includes(`$${tag}$`)) tag += '_'
const sql = `-- Generated by scripts/build-private-track.ts — upload or replace the private track "${track.id}".
INSERT INTO roadmap_private_tracks (id, data, updated_at)
VALUES ('${track.id}', $${tag}$${json}$${tag}$::jsonb, NOW())
ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW();
`
writeFileSync(output, sql)
const days = track.modules.reduce((n, m) => n + m.days.length, 0)
console.log(`OK: ${track.id} — ${track.modules.length} modules, ${days} days, ${track.lessons.length} lessons → ${output}`)
