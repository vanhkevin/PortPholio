import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, BookOpen, CircleCheck, Lock, RotateCcw, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { EASE_OUT } from '@/lib/motion'
import { QuestionCard } from '@/components/learn/QuestionCard'
import { STEP_ICON } from '@/components/learn/stepIcon'
import { jumpTo } from '@/hooks/useScrollMemory'
import type { LessonSteps } from '@/hooks/useLessonSteps'
import type { LessonStep } from '@/lib/lessonSteps'
import type { ChoiceQuestion } from '@/data/lessons/types'
import { tr } from '@/lib/i18n'

const PRIMARY = 'flex flex-1 items-center justify-center gap-2 rounded-2xl bg-foreground py-3.5 text-sm font-semibold text-background transition-colors hover:bg-foreground/85'
const SECONDARY = 'flex items-center justify-center gap-2 rounded-2xl border border-border px-4 py-3.5 text-sm font-semibold transition-colors hover:border-foreground/40 hover:bg-foreground/[0.04]'

// The same order on every visit, and a different place for the right option in each question.
function getOrder(lessonId: string, question: ChoiceQuestion): number[] {
  const seed = [...`${lessonId}/${question.id}`].reduce((sum, ch) => (sum * 31 + ch.charCodeAt(0)) >>> 0, 7)
  const [a, b, c] = [seed % 3, (seed % 3) + 1, (seed % 3) + 2].map((n) => n % 3)
  return (seed >>> 4) % 2 === 0 ? [a, b, c] : [a, c, b]
}

const isTyping = (target: EventTarget | null) => target instanceof HTMLElement && (target.isContentEditable || Boolean(target.closest('input, textarea, button, a, select, [role="dialog"]')))

interface StepBarProps {
  steps: LessonSteps
}

export function StepBar({ steps: { steps, current, reached, progress, goTo } }: StepBarProps) {
  const step = steps[current]
  return (
    <div className="mt-4">
      <div className="flex gap-1">
        {steps.map((s, i) => {
          const isMissed = s.check !== undefined && progress.picks[s.id] !== undefined && progress.picks[s.id] !== s.check.answer && !progress.fixed.includes(s.id)
          return (
            <button key={s.id} type="button" disabled={i > reached} onClick={() => goTo(i)} title={tr(s.label)} aria-label={tr('Step {0}: {1}', i + 1, tr(s.label))} aria-current={i === current ? 'step' : undefined} className="group flex-1 py-2 disabled:cursor-default">
              <span
                className={cn(
                  'block h-1.5 rounded-full transition-colors',
                  i === current ? 'bg-foreground' : i < reached || i < current ? (isMissed ? 'bg-amber-500' : 'bg-emerald-500') : 'bg-foreground/15',
                  i <= reached && 'group-hover:opacity-70'
                )}
              />
            </button>
          )
        })}
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        {tr('Step {0} of {1}', current + 1, steps.length)} · {tr(step.label)}
      </p>
    </div>
  )
}

interface LessonStepperProps {
  lessonId: string
  steps: LessonSteps
  // The lesson text, code and cards of a step.
  renderBlocks: (step: LessonStep) => ReactNode
  intro: ReactNode
  ticket: ReactNode
  words: ReactNode
  test: ReactNode
}

// One step of a lesson at a time: read a short section, answer a question about it, go on.
export function LessonStepper({ lessonId, steps, renderBlocks, intro, ticket, words, test }: LessonStepperProps) {
  const { current, progress, goTo, goNext } = steps
  const step = steps.steps[current]
  const topRef = useRef<HTMLDivElement>(null)
  const shownStep = useRef(step.id)

  useEffect(() => {
    if (shownStep.current === step.id) return
    shownStep.current = step.id
    jumpTo(0)
    topRef.current?.focus({ preventScroll: true })
  }, [step.id])

  const back = current > 0 && (
    <button type="button" onClick={() => goTo(current - 1)} className={SECONDARY} aria-label={tr('Previous step')}>
      <ArrowLeft className="h-4 w-4" />
    </button>
  )

  return (
    <div ref={topRef} tabIndex={-1} className="mt-5 outline-none">
      <motion.div key={step.id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.22, ease: EASE_OUT }}>
        {step.check ? (
          <SectionStep lessonId={lessonId} check={step.check} chosen={progress.picks[step.id] ?? null} onChoose={(option) => steps.pick(step.id, option)} onNext={goNext} back={back}>
            {renderBlocks(step)}
          </SectionStep>
        ) : step.kind === 'again' ? (
          <AgainStep lessonId={lessonId} steps={steps} back={back} />
        ) : (
          <>
            {step.kind === 'start' && intro}
            {step.kind === 'ticket' && ticket}
            {step.kind === 'words' && words}
            {step.kind === 'test' && <TestStep steps={steps}>{test}</TestStep>}
            {step.kind === 'practice' && <h2 className="mb-4 font-display text-xl font-bold">{tr(step.label)}</h2>}
            {step.blocks.length > 0 && renderBlocks(step)}
            {step.kind !== 'test' && (
              <div className="mt-8 flex gap-3">
                {back}
                <NextButton onNext={goNext} label={step.kind === 'start' ? tr('Start the lesson') : tr('Go on')} />
              </div>
            )}
          </>
        )}
      </motion.div>
    </div>
  )
}

function NextButton({ onNext, label }: { onNext: () => void; label: string }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.repeat || isTyping(e.target)) return
      e.preventDefault()
      onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
  return (
    <motion.button type="button" whileTap={{ scale: 0.98 }} onClick={onNext} className={PRIMARY}>
      {label} <ArrowRight className="h-4 w-4" />
    </motion.button>
  )
}

interface SectionStepProps {
  lessonId: string
  check: ChoiceQuestion
  chosen: number | null
  onChoose: (option: number) => void
  onNext: () => void
  back: ReactNode
  children: ReactNode
}

// The text goes away while the question is on screen: answering from memory is what makes it stick.
function SectionStep({ lessonId, check, chosen, onChoose, onNext, back, children }: SectionStepProps) {
  const [isAsking, setIsAsking] = useState(false)
  if (!isAsking) {
    return (
      <>
        {children}
        <div className="mt-8 flex gap-3">
          {back}
          <NextButton onNext={() => setIsAsking(true)} label={chosen === null ? tr('Quick check') : tr('See the quick check')} />
        </div>
      </>
    )
  }
  return (
    <div className="rounded-2xl border border-border bg-card/40 p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
          <Zap className="h-3.5 w-3.5" /> {tr('Quick check')}
        </p>
        <button type="button" onClick={() => setIsAsking(false)} className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
          <BookOpen className="h-3.5 w-3.5" /> {tr('Read it again')}
        </button>
      </div>
      <CheckQuestion lessonId={lessonId} check={check} chosen={chosen} onChoose={onChoose} />
      {chosen !== null && (
        <>
          {chosen !== check.answer && <p className="mt-3 text-sm text-muted-foreground">{tr('This question comes back once more before the test.')}</p>}
          <div className="mt-5 flex gap-3">
            <NextButton onNext={onNext} label={tr('Go on')} />
          </div>
        </>
      )}
    </div>
  )
}

interface CheckQuestionProps {
  lessonId: string
  check: ChoiceQuestion
  chosen: number | null
  onChoose: (option: number) => void
}

function CheckQuestion({ lessonId, check, chosen, onChoose }: CheckQuestionProps) {
  const order = getOrder(lessonId, check)
  useEffect(() => {
    if (chosen !== null) return
    const onKey = (e: KeyboardEvent) => {
      const option = order[Number(e.key) - 1]
      if (option === undefined || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.target instanceof HTMLElement && (e.target.isContentEditable || e.target.closest('input, textarea'))) return
      onChoose(option)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
  return <QuestionCard question={check} order={order} chosen={chosen} onChoose={onChoose} />
}

// The questions missed the first time, one by one until each is answered right.
function AgainStep({ lessonId, steps, back }: { lessonId: string; steps: LessonSteps; back: ReactNode }) {
  const { missed, progress, fix, goNext } = steps
  const [shownId, setShownId] = useState(() => missed.find((s) => !progress.fixed.includes(s.id))?.id ?? null)
  const [chosen, setChosen] = useState<number | null>(null)
  const shown = missed.find((s) => s.id === shownId)
  const left = missed.filter((s) => !progress.fixed.includes(s.id))

  if (!shown?.check) {
    return (
      <>
        <h2 className="flex items-center gap-2 font-display text-xl font-bold">
          <CircleCheck className="h-5 w-5 text-emerald-500" /> {tr('All fixed')}
        </h2>
        <p className="mt-2 text-muted-foreground">{tr('You have now answered every question of this lesson right.')}</p>
        <div className="mt-8 flex gap-3">
          {back}
          <NextButton onNext={goNext} label={tr('Go on')} />
        </div>
      </>
    )
  }
  const isRight = chosen === shown.check.answer
  return (
    <>
      <h2 className="font-display text-xl font-bold">{tr('Once more')}</h2>
      <p className="mb-4 mt-1 text-sm text-muted-foreground">{tr('{0} to fix before the test. Coming back to a mistake after a while is what fixes it.', Math.max(left.length, 1))}</p>
      <div className="rounded-2xl border border-border bg-card/40 p-4 sm:p-6">
        <CheckQuestion
          key={shown.id}
          lessonId={`${lessonId}/again`}
          check={shown.check}
          chosen={chosen}
          onChoose={(option) => {
            setChosen(option)
            if (option === shown.check?.answer) fix(shown.id)
          }}
        />
        {chosen !== null && (
          <div className="mt-5 flex gap-3">
            <NextButton
              onNext={() => {
                setChosen(null)
                if (isRight) setShownId(left.find((s) => s.id !== shown.id)?.id ?? null)
              }}
              label={isRight ? tr('Go on') : tr('Try again')}
            />
          </div>
        )}
      </div>
    </>
  )
}

function TestStep({ steps, children }: { steps: LessonSteps; children: ReactNode }) {
  const checks = steps.steps.filter((s) => s.check)
  const answered = checks.filter((s) => steps.progress.picks[s.id] !== undefined)
  return (
    <>
      <h2 className="font-display text-xl font-bold">{tr('Last step: the test')}</h2>
      {answered.length > 0 && (
        <p className="mt-1 text-sm text-muted-foreground">
          {tr('Quick checks right the first time: {0} of {1}.', answered.length - steps.missed.length, checks.length)}{' '}
          <button type="button" onClick={steps.restart} className="inline-flex items-center gap-1 font-medium text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">
            <RotateCcw className="h-3 w-3" /> {tr('Go through it again')}
          </button>
        </p>
      )}
      {children}
    </>
  )
}

// Desktop: the steps in the right column.
export function LessonStepsPanel({ steps: { steps, current, reached, progress, goTo } }: StepBarProps) {
  return (
    <nav aria-label={tr('Steps of this lesson')} className="mb-6 rounded-2xl border border-border bg-card/40 p-4">
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{tr('Steps of this lesson')}</p>
      <ol className="space-y-0.5">
        {steps.map((step, i) => {
          const Icon = STEP_ICON[step.kind]
          const isOpen = i <= reached
          const isDone = step.check ? progress.picks[step.id] !== undefined : i < reached
          return (
            <li key={step.id}>
              <button
                type="button"
                disabled={!isOpen}
                onClick={() => goTo(i)}
                aria-current={i === current ? 'step' : undefined}
                className={cn(
                  'flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[13px] leading-snug transition-colors',
                  i === current ? 'bg-foreground/[0.08] font-semibold text-foreground' : isOpen ? 'text-muted-foreground hover:bg-foreground/[0.04] hover:text-foreground' : 'text-muted-foreground/60'
                )}
              >
                {isOpen ? <Icon className="h-3.5 w-3.5 shrink-0" /> : <Lock className="h-3.5 w-3.5 shrink-0" />}
                <span className="min-w-0 flex-1">{tr(step.label)}</span>
                {isDone && <CircleCheck className="h-3.5 w-3.5 shrink-0 text-emerald-500" />}
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
