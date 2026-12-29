import { useEffect, useRef, useState } from 'react'
import { Send } from 'lucide-react'
import { SHELL_COMMANDS, SHELL_HOME, runShell } from '@/lib/miniShell'
import { normalizeMissionInput } from '@/lib/missionEngine'
import type { MissionFile } from '@/data/lessons/types'
import { tr } from '@/lib/i18n'

interface DeskTerminalProps {
  files: Record<string, MissionFile>
}

interface LogEntry {
  input: string
  cwd: string
  text: string
}

const showFolder = (path: string) => (path === SHELL_HOME || path.startsWith(`${SHELL_HOME}/`) ? `~${path.slice(SHELL_HOME.length)}` : path)

// The terminal of a practice ticket: the simulated read-only shell over the ticket's files.
export function DeskTerminal({ files }: DeskTerminalProps) {
  const [input, setInput] = useState('')
  const [log, setLog] = useState<LogEntry[]>([])
  const [cwd, setCwd] = useState(SHELL_HOME)
  const [history, setHistory] = useState<number | null>(null)
  const screenRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (screenRef.current) screenRef.current.scrollTop = screenRef.current.scrollHeight
  }, [log])

  function run() {
    const line = normalizeMissionInput(input)
    if (!line) return
    setInput('')
    setHistory(null)
    if (line === 'clear') return setLog([])
    const result = runShell(line, files, cwd)
    const text = line === 'help' ? tr('Commands: {0}. Join them with |. Files:\n{1}', SHELL_COMMANDS.join(', '), Object.keys(files).sort().join('\n')) : result.isKnown ? result.text : tr('{0}: command not found. Type help to see what this desk has.', line.split(' ')[0])
    setCwd(result.cwd)
    setLog((prev) => [...prev, { input: line, cwd, text }])
  }

  function recall(step: -1 | 1) {
    const index = (history ?? log.length) + step
    if (index < 0 || index > log.length) return
    setHistory(index)
    setInput(log[index]?.input ?? '')
  }

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d1117] font-mono text-[12.5px] leading-relaxed text-slate-200">
      <div ref={screenRef} role="log" aria-live="polite" aria-label={tr('Terminal')} tabIndex={0} className="h-80 overflow-auto px-3 py-2 outline-none">
        <p className="mb-2 whitespace-pre-wrap text-slate-400">{tr('Start with: cat notes.txt\nType help for the commands and files of this desk.')}</p>
        {log.map((entry, i) => (
          <div key={i} className="mb-2">
            <p className="break-words">
              <span className="text-sky-400">{showFolder(entry.cwd)} </span>
              <span className="text-emerald-400">$ </span>
              {entry.input}
            </p>
            <pre className="whitespace-pre-wrap break-words font-mono text-slate-300">{entry.text}</pre>
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          run()
        }}
        className="flex items-center gap-2 border-t border-white/10 px-3 py-2"
      >
        <span className="max-w-[35%] truncate">
          <span className="text-sky-400">{showFolder(cwd)} </span>
          <span className="text-emerald-400">$</span>
        </span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
            e.preventDefault()
            recall(e.key === 'ArrowUp' ? -1 : 1)
          }}
          aria-label={tr('Command')}
          placeholder={tr('type a command, or help')}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          enterKeyHint="send"
          // 16 px on phones: iOS zooms the page when a smaller field gets focus.
          className="min-w-0 flex-1 bg-transparent font-mono text-[16px] text-slate-100 outline-none placeholder:text-slate-500 sm:text-[13px]"
        />
        <button
          type="button"
          aria-label={tr('Run')}
          // pointerdown: iOS drops the first click while the keyboard is open.
          onPointerDown={(e) => {
            e.preventDefault()
            run()
          }}
          onClick={(e) => {
            if (e.detail === 0) run()
          }}
          className="rounded-lg bg-emerald-600 p-1.5 text-white hover:bg-emerald-700"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  )
}
