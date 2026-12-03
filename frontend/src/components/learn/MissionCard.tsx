import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CircleCheck, Crosshair, Flag, Lightbulb, RotateCcw, Send, Skull, TriangleAlert } from 'lucide-react'
import { cn } from '@/lib/utils'
import { EASE_OUT } from '@/lib/motion'
import { MarkdownPreview } from '@/components/roadmap/MarkdownPreview'
import { MISSION_POINTS, getMissionPoints, normalizeMissionInput, runMission } from '@/lib/missionEngine'
import { SHELL_HOME } from '@/lib/miniShell'
import type { Mission } from '@/data/lessons/types'
import { tr } from '@/lib/i18n'

interface MissionCardProps {
  mission: Mission
  isBoss?: boolean
  isPassed: boolean
  // Points of the first capture, once saved.
  savedPoints?: string
  onCapture: (points: number) => void
}

interface LogEntry {
  input: string
  // Folder the command ran in.
  cwd: string
  text: string
  isFoul: boolean
}

// 16 px on phones: iOS zooms the page when a smaller field gets focus.
const FIELD = 'bg-transparent font-mono text-[16px] sm:text-[13px] text-slate-100 outline-none placeholder:text-slate-500'

// "/home/agent/mail" → "~/mail ".
const showFolder = (path: string) => `${path === SHELL_HOME || path.startsWith(`${SHELL_HOME}/`) ? `~${path.slice(SHELL_HOME.length)}` : path} `

// A simulated target (terminal or HTTP requests). The flag in a reply is a button: tap it to capture.
export function MissionCard({ mission, isBoss = false, isPassed, savedPoints, onCapture }: MissionCardProps) {
  const isHttp = mission.skin === 'http'
  const [input, setInput] = useState(mission.start)
  const [log, setLog] = useState<LogEntry[]>([])
  const [seen, setSeen] = useState<string[]>([])
  const [cwd, setCwd] = useState(SHELL_HOME)
  const [hints, setHints] = useState(0)
  const [fouls, setFouls] = useState(0)
  const [captured, setCaptured] = useState<number | null>(null)
  const [history, setHistory] = useState<number | null>(null)
  const screenRef = useRef<HTMLDivElement>(null)
  const isDone = isPassed || captured !== null
  const points = getMissionPoints(hints, fouls)

  useEffect(() => {
    const screen = screenRef.current
    if (screen) screen.scrollTop = isHttp ? 0 : screen.scrollHeight
  }, [log, isHttp])

  function send() {
    const text = normalizeMissionInput(input)
    if (!text) return
    const reply = runMission(mission, text, seen, cwd)
    setCwd(reply.cwd)
    setSeen(reply.seen)
    if (reply.isFoul) setFouls((n) => n + 1)
    setLog((prev) => [...prev, { input: text, cwd, text: reply.text, isFoul: reply.isFoul }])
    setHistory(null)
    if (!isHttp) setInput('')
  }

  function restart() {
    setInput(mission.start)
    setLog([])
    setSeen([])
    setCwd(SHELL_HOME)
    setHistory(null)
  }

  function capture() {
    if (isDone) return
    setCaptured(points)
    onCapture(points)
  }

  function recall(step: -1 | 1) {
    const inputs = log.map((e) => e.input)
    const index = (history ?? inputs.length) + step
    if (index < 0 || index > inputs.length) return
    setHistory(index)
    setInput(inputs[index] ?? '')
  }

  function renderOutput(text: string): ReactNode {
    return text.split(mission.flag).map((part, i) => (
      <span key={i}>
        {i > 0 && (
          <motion.button
            type="button"
            onClick={capture}
            animate={!isDone ? { scale: [1, 1.06, 1] } : { scale: 1 }}
            transition={!isDone ? { duration: 1.2, repeat: Infinity } : undefined}
            className="mx-0.5 inline-flex max-w-full items-center gap-1 rounded-md bg-emerald-500 px-1.5 py-0.5 text-left font-bold break-all text-slate-950"
          >
            <Flag className="h-3 w-3 shrink-0" /> {mission.flag}
          </motion.button>
        )}
        {part}
      </span>
    ))
  }

  const last = log[log.length - 1]
  const accent = isBoss ? 'border-red-500/40 bg-red-500/[0.05]' : 'border-emerald-500/30 bg-emerald-500/[0.04]'
  const label = isBoss ? 'text-red-700 dark:text-red-300' : 'text-emerald-700 dark:text-emerald-300'

  return (
    <div className={cn('min-w-0 rounded-2xl border p-4', accent)}>
      <div className="flex items-center justify-between gap-2">
        <p className={cn('flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest', label)}>
          {isBoss ? <Skull className="h-3.5 w-3.5" /> : <Crosshair className="h-3.5 w-3.5" />}
          {isBoss ? tr('Boss fight') : tr('Mission')}
        </p>
        <span className="flex items-center gap-1 text-xs font-semibold tabular-nums text-muted-foreground">
          {isDone && <CircleCheck className="h-3.5 w-3.5 text-emerald-500" />}
          {isPassed && captured === null ? `${savedPoints ?? MISSION_POINTS} pts earned` : `${captured ?? points} pts`}
        </span>
      </div>
      <h3 className="mt-1 font-display text-lg font-bold">{mission.title}</h3>
      <div className="mt-1 [&_p_code]:break-all [&_p_code]:whitespace-normal">
        <MarkdownPreview content={mission.story} withGlossary />
      </div>
      <p className="mt-3 mb-3 flex items-start gap-2 rounded-xl bg-foreground/[0.05] px-3 py-2 text-sm">
        <Flag className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
        <span>
          <span className="font-semibold">{tr('Goal:')}{' '}</span>
          {mission.objective}
        </span>
      </p>

      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d1117] font-mono text-[12.5px] leading-relaxed text-slate-200">
        <div className="flex items-center gap-2 border-b border-white/10 px-3 py-1.5 text-[11px] text-slate-400">
          <span className="min-w-0 flex-1 truncate">{isHttp ? tr('Request') : 'nightjar@lab'}</span>
          <button type="button" onClick={restart} className="flex items-center gap-1 rounded px-1.5 py-0.5 hover:bg-white/10 hover:text-white">
            <RotateCcw className="h-3 w-3" /> {tr('Reset')}
          </button>
        </div>

        {isHttp && (
          <>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                  e.preventDefault()
                  send()
                }
              }}
              rows={Math.max(6, input.split('\n').length)}
              aria-label={tr('HTTP request')}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              className={cn(FIELD, 'block w-full resize-none px-3 py-2.5 leading-relaxed')}
            />
            <div className="flex items-center justify-between gap-2 border-y border-white/10 px-3 py-2">
              <span className="text-[11px] text-slate-500">{tr('Edit the request, then send it.')}</span>
              <button
                type="button"
                // pointerdown: iOS drops the first click while the keyboard is open.
                onPointerDown={(e) => {
                  e.preventDefault()
                  send()
                }}
                onClick={(e) => {
                  // Keyboard users (Enter or Space) trigger a click with no pointer.
                  if (e.detail === 0) send()
                }}
                className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                <Send className="h-3.5 w-3.5" /> {tr('Send')}
              </button>
            </div>
            <div className="px-3 pt-1.5 text-[11px] text-slate-400">{tr('Response')}{log.length > 0 && tr(' · request {0}', log.length)}</div>
          </>
        )}

        <div ref={screenRef} role="log" aria-live="polite" className={cn('overflow-y-auto px-3 py-2', isHttp ? 'max-h-72 min-h-24' : 'max-h-80 min-h-48')}>
          {isHttp ? (
            last ? (
              <pre className={cn('whitespace-pre-wrap break-words font-mono', last.isFoul && 'text-red-300')}>{renderOutput(last.text)}</pre>
            ) : (
              <p className="text-slate-500">{tr('Nothing sent yet.')}</p>
            )
          ) : (
            <>
              {mission.banner && <pre className="mb-2 whitespace-pre-wrap break-words font-mono text-slate-400">{mission.banner}</pre>}
              {log.map((entry, i) => (
                <div key={i} className="mb-2">
                  <p className="break-words">
                    {mission.files && <span className="text-sky-400">{showFolder(entry.cwd)}</span>}
                    <span className="text-emerald-400">$ </span>
                    {entry.input}
                  </p>
                  <pre className={cn('whitespace-pre-wrap break-words font-mono', entry.isFoul ? 'text-red-300' : 'text-slate-300')}>{renderOutput(entry.text)}</pre>
                </div>
              ))}
            </>
          )}
        </div>

        {!isHttp && (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              send()
            }}
            className="flex items-center gap-2 border-t border-white/10 px-3 py-2"
          >
            <span className="max-w-[40%] truncate">
              {mission.files && <span className="text-sky-400">{showFolder(cwd)}</span>}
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
              className={cn(FIELD, 'min-w-0 flex-1')}
            />
            <button
              type="button"
              aria-label={tr('Run')}
              onPointerDown={(e) => {
                e.preventDefault()
                send()
              }}
              onClick={(e) => {
                if (e.detail === 0) send()
              }}
              className="rounded-lg bg-emerald-600 p-1.5 text-white hover:bg-emerald-700"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        )}
      </div>

      {last?.isFoul && !isDone && (
        <p className="mt-2 flex items-start gap-1.5 text-xs text-red-700 dark:text-red-300">
          <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {tr('Out of scope. In a real job this could end the contract, or worse. Points lost.')}
        </p>
      )}

      {!isDone && (
        <div className="mt-3">
          {mission.hints.slice(0, hints).map((hint) => (
            <div key={hint} className="mb-2 flex items-start gap-2 text-sm text-muted-foreground">
              <Lightbulb className="mt-1 h-3.5 w-3.5 shrink-0 text-amber-500" />
              <div className="min-w-0">
                <MarkdownPreview content={hint} />
              </div>
            </div>
          ))}
          {hints < mission.hints.length && (
            <button
              type="button"
              onClick={() => setHints((n) => n + 1)}
              className="rounded-full bg-foreground/[0.06] px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:bg-foreground/[0.12] hover:text-foreground transition-colors"
            >
              {tr('Hint {0} of {1} (−{2} pts)', hints + 1, mission.hints.length, points - getMissionPoints(hints + 1, fouls))}
            </button>
          )}
        </div>
      )}

      <AnimatePresence initial={false}>
        {isDone && (
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, ease: EASE_OUT }} className="mt-3 rounded-xl bg-emerald-500/[0.08] px-3.5 py-3">
            <p className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
              <Flag className="h-3.5 w-3.5" /> {captured !== null ? tr('Flag captured · +{0} pts', captured) : tr('Flag captured')} {tr('— debrief')}
            </p>
            <MarkdownPreview content={mission.debrief} withGlossary />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
