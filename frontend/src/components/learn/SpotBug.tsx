import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bug, CircleCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { EASE_OUT } from '@/lib/motion'
import { MarkdownPreview } from '@/components/roadmap/MarkdownPreview'
import type { SpotChallenge } from '@/data/lessons/types'
import { tr } from '@/lib/i18n'

interface SpotBugProps {
  challenge: SpotChallenge
  isPassed: boolean
  onPassed: () => void
}

// Code with a security hole: tap the line that lets the attacker in.
export function SpotBug({ challenge, isPassed, onPassed }: SpotBugProps) {
  const [wrong, setWrong] = useState<number[]>([])
  const [isFound, setIsFound] = useState(isPassed)
  const lines = challenge.code.split('\n')
  const lastWrong = wrong[wrong.length - 1]

  function pick(line: number) {
    if (isFound) return
    if (!challenge.lines.includes(line)) {
      setWrong((prev) => [...prev.filter((n) => n !== line), line])
      return
    }
    setIsFound(true)
    if (!isPassed) onPassed()
  }

  return (
    <div className="rounded-2xl border border-rose-500/30 bg-rose-500/[0.04] p-4">
      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-rose-700 dark:text-rose-300">
        <Bug className="h-3.5 w-3.5" /> {tr('Spot the hole')}
      </p>
      <h3 className="mt-1 flex items-center gap-1.5 font-display text-lg font-bold">
        {isFound && <CircleCheck className="h-4 w-4 text-emerald-500" />}
        {challenge.title}
      </h3>
      <div className="mt-1 mb-3">
        <MarkdownPreview content={challenge.prompt} withGlossary />
      </div>
      <div className="overflow-x-auto rounded-xl bg-[#0d1117] py-2 font-mono text-[12.5px] leading-6 text-slate-200">
        <div className="w-max min-w-full">
          {lines.map((line, i) => {
            const number = i + 1
            const isHole = isFound && challenge.lines.includes(number)
            const isWrong = !isFound && wrong.includes(number)
            return (
              <motion.button
                key={number}
                type="button"
                disabled={isFound || !line.trim()}
                onClick={() => pick(number)}
                animate={!isFound && lastWrong === number ? { x: [0, -5, 5, -3, 0] } : { x: 0 }}
                transition={{ duration: 0.3 }}
                className={cn(
                  'flex w-full items-start gap-3 px-3 py-0.5 text-left whitespace-pre disabled:cursor-default',
                  !isFound && line.trim() && 'hover:bg-white/10',
                  isHole && 'bg-rose-500/30',
                  isWrong && 'opacity-40'
                )}
              >
                <span className="w-5 shrink-0 select-none text-right text-slate-500">{number}</span>
                <span>{line || ' '}</span>
              </motion.button>
            )
          })}
        </div>
      </div>
      {!isFound && (
        <p className="mt-2 text-xs text-muted-foreground" role="status">
          {wrong.length === 0 ? tr('Tap the line you would report.') : wrong.length >= 2 ? challenge.hint : tr('That line is fine. Think like an attacker: which value do you control?')}
        </p>
      )}
      <AnimatePresence initial={false}>
        {isFound && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, ease: EASE_OUT }} className="mt-3 rounded-xl bg-emerald-500/[0.08] px-3.5 py-3">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">{tr('Found it — why, and the fix')}</p>
            <MarkdownPreview content={challenge.explain} withGlossary />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
