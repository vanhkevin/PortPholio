import type { MissionFile } from '@/data/lessons/types'

// A small read-only shell for terminal missions: real text tools and pipes over files written in the
// lesson, so any correct command line works, not only the one the author thought of.

export const SHELL_USER = 'agent'
export const SHELL_HOME = `/home/${SHELL_USER}`

type Files = Record<string, MissionFile>

interface Io {
  files: Files
  cwd: string
  stdin: string[] | null
}

interface Result {
  out: string[]
  // Errors go to the screen, not into the next command of a pipe.
  err: string[]
  cwd?: string
}

export interface ShellResult {
  text: string
  cwd: string
  // False when the first word is no command of this shell.
  isKnown: boolean
}

class ShellError extends Error {}

const UNSUPPORTED = 'this lab shell supports single commands and pipes ( | ), not '

// ── Parsing ──────────────────────────────────────────────────────────────────

interface Word {
  text: string
  // Quoted text keeps its * and is never an operator.
  isQuoted: boolean
}

function parse(line: string): Word[][] {
  const commands: Word[][] = [[]]
  let text = ''
  let isQuoted = false
  let hasWord = false
  const flush = () => {
    if (hasWord) commands[commands.length - 1].push({ text, isQuoted })
    text = ''
    isQuoted = false
    hasWord = false
  }
  for (let i = 0; i < line.length; i++) {
    const c = line[i]
    if (c === "'" || c === '"') {
      const end = line.indexOf(c, i + 1)
      if (end < 0) throw new ShellError(`missing closing ${c}`)
      text += line.slice(i + 1, end)
      isQuoted = true
      hasWord = true
      i = end
    } else if (c === '\\' && i + 1 < line.length) {
      text += line[++i]
      isQuoted = true
      hasWord = true
    } else if (c === '|') {
      if (line[i + 1] === '|') throw new ShellError(`${UNSUPPORTED}||`)
      flush()
      commands.push([])
    } else if (c === ';' || c === '&' || c === '<' || c === '`') {
      throw new ShellError(`${UNSUPPORTED}${c}`)
    } else if (c === '>') {
      throw new ShellError('this lab shell is read only: no >')
    } else if (c === ' ') {
      flush()
    } else {
      text += c
      hasWord = true
    }
  }
  flush()
  if (commands.length > 1 && commands.some((words) => words.length === 0)) throw new ShellError('a command is missing next to |')
  return commands
}

// "-rn5" → r, n=5; "-n 5" → n=5. Returns flags and the remaining words.
function options(args: Word[], withValue = ''): { flags: Map<string, string>; rest: Word[] } {
  const flags = new Map<string, string>()
  const rest: Word[] = []
  for (let i = 0; i < args.length; i++) {
    const word = args[i]
    if (!/^-[A-Za-z0-9]/.test(word.text)) {
      rest.push(word)
      continue
    }
    if (/^-\d+$/.test(word.text)) {
      flags.set('n', word.text.slice(1))
      continue
    }
    for (let j = 1; j < word.text.length; j++) {
      const flag = word.text[j]
      if (!withValue.includes(flag)) {
        flags.set(flag, '')
        continue
      }
      const value = word.text.slice(j + 1) || args[++i]?.text
      if (value === undefined) throw new ShellError(`option -${flag} needs a value`)
      flags.set(flag, value)
      break
    }
  }
  return { flags, rest }
}

function allow(command: string, flags: Map<string, string>, allowed: string) {
  for (const flag of flags.keys()) if (!allowed.includes(flag)) throw new ShellError(`${command}: option -${flag} is not in this lab`)
}

// ── Files ────────────────────────────────────────────────────────────────────

export function resolvePath(path: string, cwd: string): string {
  const full = path === '~' || path.startsWith('~/') ? SHELL_HOME + path.slice(1) : path.startsWith('/') ? path : `${cwd}/${path}`
  const parts: string[] = []
  for (const part of full.split('/')) {
    if (part === '..') parts.pop()
    else if (part && part !== '.') parts.push(part)
  }
  return `/${parts.join('/')}`
}

const isDir = (files: Files, path: string) => path === '/' || path === SHELL_HOME || Object.keys(files).some((f) => f.startsWith(`${path}/`))

function children(files: Files, dir: string): string[] {
  const prefix = dir === '/' ? '/' : `${dir}/`
  const names = Object.keys(files).flatMap((f) => (f.startsWith(prefix) ? [f.slice(prefix.length).split('/')[0]] : []))
  return [...new Set(names)].sort()
}

const modeOf = (file: MissionFile) => file.mode ?? 'rw-r--r--'
const ownerOf = (file: MissionFile) => file.owner ?? SHELL_USER

function isReadable(file: MissionFile): boolean {
  return modeOf(file)[ownerOf(file) === SHELL_USER ? 0 : 6] === 'r'
}

function toLines(content: string): string[] {
  const lines = content.split('\n')
  if (lines[lines.length - 1] === '') lines.pop()
  return lines
}

const toPattern = (glob: string) => new RegExp(`^${glob.replace(/[.+^${}()|\\]/g, '\\$&').replace(/\*/g, '[^/]*').replace(/\?/g, '[^/]')}$`)

// Unquoted * and ? become the matching names, as in a real shell.
function expand(words: Word[], io: Io): Word[] {
  return words.flatMap((word) => {
    if (word.isQuoted || !/[*?]/.test(word.text)) return [word]
    const slash = word.text.lastIndexOf('/')
    const base = slash < 0 ? '' : word.text.slice(0, slash + 1)
    const pattern = word.text.slice(slash + 1)
    const names = children(io.files, resolvePath(base || '.', io.cwd)).filter((n) => toPattern(pattern).test(n) && (pattern.startsWith('.') || !n.startsWith('.')))
    return names.length > 0 ? names.map((n) => ({ text: base + n, isQuoted: false })) : [word]
  })
}

interface Input {
  name: string | null
  lines: string[]
}

// The named files, or what the previous command of the pipe printed.
function readInputs(command: string, names: string[], io: Io, err: string[]): Input[] {
  if (names.length === 0) {
    if (!io.stdin) throw new ShellError(`${command}: give it a file, or put it after a pipe`)
    return [{ name: null, lines: io.stdin }]
  }
  return names.flatMap((name) => {
    const path = resolvePath(name, io.cwd)
    const file = io.files[path]
    if (!file) err.push(isDir(io.files, path) ? `${command}: ${name}: Is a directory` : `${command}: ${name}: No such file or directory`)
    else if (!isReadable(file)) err.push(`${command}: ${name}: Permission denied`)
    else return [{ name, lines: toLines(file.content) }]
    return []
  })
}

// ── Commands ─────────────────────────────────────────────────────────────────

const texts = (words: Word[]) => words.map((w) => w.text)

function ls(args: Word[], io: Io): Result {
  const { flags, rest } = options(args)
  allow('ls', flags, 'la1h')
  const out: string[] = []
  const err: string[] = []
  const targets = rest.length > 0 ? texts(rest) : ['.']
  const line = (name: string, path: string) => {
    if (!flags.has('l')) return name
    const file = io.files[path]
    const size = file ? new TextEncoder().encode(file.content).length : 4096
    const owner = file ? ownerOf(file) : SHELL_USER
    return `${file ? `-${modeOf(file)}` : 'drwxr-xr-x'} ${owner.padEnd(6)} ${String(size).padStart(6)} ${name}`
  }
  for (const target of targets) {
    const path = resolvePath(target, io.cwd)
    if (io.files[path]) out.push(line(target, path))
    else if (isDir(io.files, path)) {
      const names = children(io.files, path).filter((n) => flags.has('a') || !n.startsWith('.'))
      if (targets.length > 1) out.push(`${target}:`)
      out.push(...[...(flags.has('a') ? ['.', '..'] : []), ...names].map((n) => line(n, resolvePath(n, path))))
    } else err.push(`ls: cannot access '${target}': No such file or directory`)
  }
  return { out, err }
}

function cd(args: Word[], io: Io): Result {
  const target = args[0]?.text ?? '~'
  const path = resolvePath(target, io.cwd)
  if (isDir(io.files, path)) return { out: [], err: [], cwd: path }
  return { out: [], err: [`cd: ${target}: ${io.files[path] ? 'Not a directory' : 'No such file or directory'}`] }
}

function cat(args: Word[], io: Io): Result {
  const { flags, rest } = options(args)
  allow('cat', flags, 'n')
  const err: string[] = []
  const lines = readInputs('cat', texts(rest), io, err).flatMap((i) => i.lines)
  return { out: flags.has('n') ? lines.map((l, i) => `${String(i + 1).padStart(6)}\t${l}`) : lines, err }
}

function headTail(command: 'head' | 'tail', args: Word[], io: Io): Result {
  const { flags, rest } = options(args, 'n')
  allow(command, flags, 'n')
  const count = Number(flags.get('n') ?? 10)
  if (!Number.isInteger(count) || count < 0) throw new ShellError(`${command}: invalid number of lines`)
  const err: string[] = []
  const inputs = readInputs(command, texts(rest), io, err)
  const out = inputs.flatMap((input, i) => {
    const part = command === 'head' ? input.lines.slice(0, count) : count === 0 ? [] : input.lines.slice(-count)
    return inputs.length > 1 ? [...(i > 0 ? [''] : []), `==> ${input.name} <==`, ...part] : part
  })
  return { out, err }
}

function grep(args: Word[], io: Io): Result {
  const { flags, rest } = options(args, 'eABC')
  allow('grep', flags, 'ivnclrREFoehqw')
  const given = flags.get('e')
  const names = texts(given === undefined ? rest.slice(1) : rest)
  let pattern = given ?? rest[0]?.text
  if (pattern === undefined) throw new ShellError('usage: grep [options] PATTERN [file...]')
  if (flags.has('F')) pattern = pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  // In grep's basic patterns + ? | ( ) { } are ordinary characters.
  else if (!flags.has('E')) pattern = pattern.replace(/\\?[+?|(){}]/g, (c) => (c.length === 2 ? c[1] : `\\${c}`))
  if (flags.has('w')) pattern = `\\b(?:${pattern})\\b`
  let re: RegExp
  try {
    re = new RegExp(pattern, `g${flags.has('i') ? 'i' : ''}`)
  } catch {
    throw new ShellError('grep: invalid pattern')
  }
  const isRecursive = flags.has('r') || flags.has('R')
  const err: string[] = []
  let inputs: Input[]
  if (isRecursive) {
    inputs = (names.length > 0 ? names : ['.']).flatMap((name) => {
      const root = resolvePath(name, io.cwd)
      const paths = Object.keys(io.files).filter((f) => f === root || f.startsWith(root === '/' ? '/' : `${root}/`)).sort()
      if (paths.length === 0) err.push(`grep: ${name}: No such file or directory`)
      return paths.flatMap((path) => {
        const shown = path === root ? name : `${name.replace(/\/$/, '')}${path.slice(root === '/' ? 0 : root.length)}`
        const label = names.length === 0 ? shown.slice(2) : shown
        if (!isReadable(io.files[path])) {
          err.push(`grep: ${label}: Permission denied`)
          return []
        }
        return [{ name: label, lines: toLines(io.files[path].content) }]
      })
    })
  } else inputs = readInputs('grep', names, io, err)
  const hasNames = !flags.has('h') && (isRecursive || names.length > 1)
  const out: string[] = []
  for (const input of inputs) {
    const prefix = hasNames ? `${input.name}:` : ''
    const hits = input.lines.flatMap((line, i) => {
      re.lastIndex = 0
      return re.test(line) !== flags.has('v') ? [{ line, number: i + 1 }] : []
    })
    if (flags.has('l')) out.push(...(hits.length > 0 ? [input.name ?? '(standard input)'] : []))
    else if (flags.has('c')) out.push(`${prefix}${hits.length}`)
    else {
      for (const hit of hits) {
        re.lastIndex = 0
        const found = flags.has('o') ? [...hit.line.matchAll(re)].map((m) => m[0]).filter(Boolean) : [hit.line]
        for (const text of found) out.push(`${prefix}${flags.has('n') ? `${hit.number}:` : ''}${text}`)
      }
    }
  }
  return { out: flags.has('q') ? [] : out, err }
}

// Does a mode such as "rwxr-xr-x" contain what -perm asks? "-o=w", "/o+w", "-002", "-0002", "777".
function hasPerm(mode: string, ask: string): boolean {
  const bits = (text: string) => [...text].reduce((n, c, i) => (c === '-' ? n : n | (1 << (8 - i))), 0)
  const symbolic = /^[-/]([ugoa])[=+]([rwx]+)$/.exec(ask)
  if (symbolic) {
    const groups = symbolic[1] === 'a' ? 'ugo' : symbolic[1]
    return [...groups].every((g) => [...symbolic[2]].every((p) => mode['ugo'.indexOf(g) * 3 + 'rwx'.indexOf(p)] === p))
  }
  const octal = /^([-/]?)0?([0-7]{3})$/.exec(ask)
  if (!octal) throw new ShellError(`find: -perm ${ask} is not in this lab`)
  const want = Number.parseInt(octal[2], 8)
  if (octal[1] === '-') return (bits(mode) & want) === want
  return octal[1] === '/' ? (bits(mode) & want) !== 0 : bits(mode) === want
}

function find(args: Word[], io: Io): Result {
  const words = texts(args)
  const roots: string[] = []
  while (words.length > 0 && !words[0].startsWith('-')) roots.push(words.shift() ?? '')
  const tests: Array<(path: string, file: MissionFile | undefined) => boolean> = []
  while (words.length > 0) {
    const test = words.shift()
    const value = words.shift()
    if (value === undefined) throw new ShellError(`find: ${test} needs a value`)
    const name = (path: string) => path.slice(path.lastIndexOf('/') + 1)
    if (test === '-name') tests.push((path) => toPattern(value).test(name(path)))
    else if (test === '-iname') tests.push((path) => toPattern(value.toLowerCase()).test(name(path).toLowerCase()))
    else if (test === '-type') tests.push((_path, file) => (value === 'f' ? file !== undefined : value === 'd' && file === undefined))
    else if (test === '-user') tests.push((_path, file) => (file ? ownerOf(file) : SHELL_USER) === value)
    else if (test === '-perm') tests.push((_path, file) => hasPerm(file ? modeOf(file) : 'rwxr-xr-x', value))
    else throw new ShellError(`find: ${test} is not in this lab`)
  }
  const out: string[] = []
  const err: string[] = []
  for (const root of roots.length > 0 ? roots : ['.']) {
    const base = resolvePath(root, io.cwd)
    if (!io.files[base] && !isDir(io.files, base)) {
      err.push(`find: '${root}': No such file or directory`)
      continue
    }
    const visit = (path: string, shown: string) => {
      const file = io.files[path]
      if (tests.every((t) => t(path, file))) out.push(shown)
      if (!file) for (const child of children(io.files, path)) visit(path === '/' ? `/${child}` : `${path}/${child}`, shown.endsWith('/') ? shown + child : `${shown}/${child}`)
    }
    visit(base, root)
  }
  return { out, err }
}

function wc(args: Word[], io: Io): Result {
  const { flags, rest } = options(args)
  allow('wc', flags, 'lwc')
  const err: string[] = []
  const inputs = readInputs('wc', texts(rest), io, err)
  const parts = ['l', 'w', 'c'].filter((f) => flags.size === 0 || flags.has(f))
  const out = inputs.map(({ name, lines }) => {
    const counts = parts.map((f) => (f === 'l' ? lines.length : f === 'w' ? lines.join(' ').split(/\s+/).filter(Boolean).length : new TextEncoder().encode(lines.map((l) => `${l}\n`).join('')).length))
    return `${counts.join(' ')}${name ? ` ${name}` : ''}`
  })
  return { out, err }
}

function sort(args: Word[], io: Io): Result {
  const { flags, rest } = options(args, 'kt')
  allow('sort', flags, 'nrukt')
  const err: string[] = []
  const field = flags.has('k') ? Number.parseInt(flags.get('k') ?? '', 10) : 0
  const separator = flags.get('t')
  const key = (line: string) => (field > 0 ? ((separator ? line.split(separator) : line.trim().split(/\s+/))[field - 1] ?? '') : line)
  const number = (line: string) => Number.parseFloat(key(line).trim()) || 0
  const compare = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0)
  const lines = readInputs('sort', texts(rest), io, err).flatMap((i) => i.lines)
  lines.sort((a, b) => {
    const order = (flags.has('n') ? number(a) - number(b) : compare(key(a), key(b))) || compare(a, b)
    return flags.has('r') ? -order : order
  })
  return { out: flags.has('u') ? lines.filter((l, i) => l !== lines[i - 1]) : lines, err }
}

function uniq(args: Word[], io: Io): Result {
  const { flags, rest } = options(args)
  allow('uniq', flags, 'cd')
  const err: string[] = []
  const groups: Array<{ line: string; count: number }> = []
  for (const line of readInputs('uniq', texts(rest), io, err).flatMap((i) => i.lines)) {
    const last = groups[groups.length - 1]
    if (last?.line === line) last.count++
    else groups.push({ line, count: 1 })
  }
  const kept = flags.has('d') ? groups.filter((g) => g.count > 1) : groups
  return { out: kept.map((g) => (flags.has('c') ? `${String(g.count).padStart(7)} ${g.line}` : g.line)), err }
}

function cut(args: Word[], io: Io): Result {
  const { flags, rest } = options(args, 'df')
  allow('cut', flags, 'df')
  const delimiter = flags.get('d') ?? '\t'
  const list = flags.get('f')
  if (!list || !/^\d+(-\d*)?(,\d+(-\d*)?)*$/.test(list)) throw new ShellError('cut: say which fields, for example: cut -d, -f1')
  const wanted = (n: number) =>
    list.split(',').some((part) => {
      const [from, to] = part.split('-')
      return to === undefined ? n === Number(from) : n >= Number(from) && n <= (to === '' ? Infinity : Number(to))
    })
  const err: string[] = []
  const lines = readInputs('cut', texts(rest), io, err).flatMap((i) => i.lines)
  return { out: lines.map((l) => (l.includes(delimiter) ? l.split(delimiter).filter((_, i) => wanted(i + 1)).join(delimiter) : l)), err }
}

function base64(args: Word[], io: Io): Result {
  const { flags, rest } = options(args)
  allow('base64', flags, 'd')
  const err: string[] = []
  const text = readInputs('base64', texts(rest), io, err)
    .flatMap((i) => i.lines)
    .join('\n')
  if (err.length > 0) return { out: [], err }
  try {
    const out = flags.has('d')
      ? new TextDecoder().decode(Uint8Array.from(atob(text.replace(/\s/g, '')), (c) => c.charCodeAt(0)))
      : btoa(String.fromCharCode(...new TextEncoder().encode(`${text}\n`)))
    return { out: toLines(out), err }
  } catch {
    throw new ShellError('base64: invalid input')
  }
}

const COMMANDS: Record<string, (args: Word[], io: Io) => Result> = {
  ls,
  cd,
  cat,
  grep,
  find,
  wc,
  sort,
  uniq,
  cut,
  base64,
  head: (args, io) => headTail('head', args, io),
  tail: (args, io) => headTail('tail', args, io),
  pwd: (_args, io) => ({ out: [io.cwd], err: [] }),
  whoami: () => ({ out: [SHELL_USER], err: [] }),
  id: () => ({ out: [`uid=1000(${SHELL_USER}) gid=1000(${SHELL_USER}) groups=1000(${SHELL_USER})`], err: [] }),
  echo: (args) => ({ out: [texts(args).join(' ')], err: [] }),
}

export const SHELL_COMMANDS = Object.keys(COMMANDS).sort()

export function runShell(line: string, files: Files, cwd: string): ShellResult {
  // Errors are shown anyway; "2>/dev/null" is a habit from real shells.
  const isQuiet = /2>\s*\/dev\/null/.test(line)
  const clean = line.replace(/\s*2>\s*\/dev\/null/g, '').trim()
  const first = clean.split(/\s/)[0]
  if (!COMMANDS[first]) return { text: '', cwd, isKnown: false }
  let stdin: string[] | null = null
  const errors: string[] = []
  let newCwd = cwd
  try {
    const commands = parse(clean)
    for (const [i, words] of commands.entries()) {
      const run = COMMANDS[words[0].text]
      if (!run) throw new ShellError(`${words[0].text}: command not found`)
      const io: Io = { files, cwd, stdin }
      // find gets -name patterns as written; the others see expanded names.
      const result = run(words[0].text === 'find' ? words.slice(1) : expand(words.slice(1), io), io)
      stdin = result.out
      errors.push(...result.err)
      if (result.cwd && commands.length === 1 && i === 0) newCwd = result.cwd
    }
  } catch (err) {
    if (!(err instanceof ShellError)) throw err
    return { text: err.message, cwd, isKnown: true }
  }
  return { text: [...(isQuiet ? [] : errors), ...(stdin ?? [])].join('\n'), cwd: newCwd, isKnown: true }
}
