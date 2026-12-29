import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Check, ChevronLeft, ChevronRight, ClipboardCheck, Clock, Footprints, Info, Languages, Lightbulb, PlayCircle, ScrollText, Search, Shuffle, Target, TriangleAlert, Zap, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { AgentBadge } from '@/components/learn/AgentBadge'
import { ChallengeCard } from '@/components/learn/ChallengeCard'
import { CodeCell } from '@/components/learn/CodeCell'
import { InlineText } from '@/components/learn/InlineText'
import { MissionCard } from '@/components/learn/MissionCard'
import { SpotBug } from '@/components/learn/SpotBug'
import { Reveal } from '@/components/learn/Reveal'
import { MermaidDiagram } from '@/components/learn/MermaidDiagram'
import { MarkdownPreview } from '@/components/roadmap/MarkdownPreview'
import { QuizItem } from '@/components/roadmap/TheoryCard'
import { listContainer, listItem } from '@/lib/motion'
import { CHALLENGE_ANCHOR, LESSONS, LESSON_ANCHORS, LESSON_TESTS, TICKET_ITEM, blockAnchor, getExerciseIds, getLessonTerms, sectionAnchor, splitTextSections } from '@/data/lessons'
import { LessonTestCard } from '@/components/learn/LessonTestCard'
import { LessonOutlineSheet, scrollToAnchor } from '@/components/learn/LessonOutline'
import { LessonStepper, StepBar } from '@/components/learn/LessonStepper'
import { LessonFind, type LessonFindRequest } from '@/components/learn/LessonFind'
import { LESSON_TICKETS } from '@/data/lessons/tickets'
import { ticketKey } from '@/lib/ticketEngine'
import { GLOSSARY } from '@/data/lessons/glossary'
import { challengeCodeKey, type ChallengeGate } from '@/hooks/useChallengeGate'
import type { LessonStepsView } from '@/hooks/useLessonSteps'
import type { LessonStep } from '@/lib/lessonSteps'
import type { CalloutTone, Lesson, LessonBlock } from '@/data/lessons/types'
import { tr, trNodes } from '@/lib/i18n'

const TicketCard = lazy(() => import('@/components/learn/TicketCard'))
const LessonVisual = lazy(() => import('@/components/learn/visuals'))

const CALLOUT: Record<CalloutTone, { icon: LucideIcon; label: string; className: string }> = {
  tip: { icon: Lightbulb, label: 'Tip', className: 'border-sky-500/30 bg-sky-500/[0.06] text-sky-700 dark:text-sky-300' },
  warning: { icon: TriangleAlert, label: 'Watch out', className: 'border-amber-500/30 bg-amber-500/[0.06] text-amber-700 dark:text-amber-300' },
  interview: { icon: Target, label: 'In the interview', className: 'border-violet-500/30 bg-violet-500/[0.06] text-violet-700 dark:text-violet-300' },
  compare: { icon: Shuffle, label: 'In other languages', className: 'border-teal-500/30 bg-teal-500/[0.06] text-teal-700 dark:text-teal-300' },
}

interface LessonViewProps {
  // Opened from a search: find and show the first match.
  findRequest?: LessonFindRequest | null
  onFindMiss?: (request: LessonFindRequest) => void
  lesson: Lesson
  // Signed in: code and exercise progress are saved to this account.
  canSave: boolean
  passed: Set<string>
  savedCode: Map<string, string>
  isTaskDone: boolean | null
  // The lesson's test is not passed yet, so the task cannot be ticked from here.
  isTestPending: boolean
  // The lesson's test is shown at the end of the lesson too, so it can be taken on any day.
  onTestPassed: (itemId: string) => void
  onBack: () => void
  onToggleDone: (isDone: boolean) => void
  onSaveCode: (key: string, code: string) => void
  onPassed: (itemId: string) => void
  // Phones get the floating "Contents" menu; desktop shows the menu in the right column.
  isDesktop: boolean
  isTestPassed: boolean
  onOpenLesson: (lessonId: string) => void
  // The end of the lesson came on screen.
  onReadToEnd: () => void
  // The problem to try before reading; the lesson stays closed while its status is 'locked'.
  gate: ChallengeGate
  stepsView: LessonStepsView
}

export function LessonView({
  findRequest,
  onFindMiss,
  lesson,
  canSave,
  passed,
  savedCode,
  isTaskDone,
  isTestPending,
  onTestPassed,
  onBack,
  onToggleDone,
  onSaveCode,
  onPassed,
  isDesktop,
  isTestPassed,
  onOpenLesson,
  onReadToEnd,
  gate,
  stepsView,
}: LessonViewProps) {
  const position = LESSONS.findIndex((l) => l.id === lesson.id)
  const previous = position > 0 ? LESSONS[position - 1] : null
  const next = position >= 0 && position < LESSONS.length - 1 ? LESSONS[position + 1] : null
  const terms = getLessonTerms(lesson).filter((key) => GLOSSARY[key])
  const exerciseIds = getExerciseIds(lesson)
  const hasMissions = lesson.blocks.some((b) => b.type === 'mission')
  const passedCount = exerciseIds.filter((id) => passed.has(`${lesson.id}:${id}`)).length
  const codeKey = (blockId: string) => `${lesson.id}:${blockId}`
  const articleRef = useRef<HTMLElement>(null)
  const activeRequest = findRequest && findRequest.lessonId === lesson.id ? findRequest : null
  const [isFindOpen, setIsFindOpen] = useState(Boolean(activeRequest))
  const [openedFor, setOpenedFor] = useState(activeRequest?.id ?? null)
  if (activeRequest && activeRequest.id !== openedFor) {
    setOpenedFor(activeRequest.id)
    setIsFindOpen(true)
  }

  const isClosed = gate.status === 'locked' || gate.status === 'loading'
  // Null while the lesson shows as one page.
  const steps = stepsView.active
  const stepKind = steps?.steps[steps.current].kind
  const isEndShown = !isClosed && (!steps || stepKind === 'test')

  const readToEndRef = useRef(onReadToEnd)
  useEffect(() => {
    readToEndRef.current = onReadToEnd
  })
  useEffect(() => {
    const end = articleRef.current?.querySelector(`#${LESSON_ANCHORS.finish}`)
    if (!isEndShown || !end) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      readToEndRef.current()
    })
    observer.observe(end)
    return () => observer.disconnect()
  }, [lesson.id, isEndShown])

  function renderBlock(block: LessonBlock, index: number) {
    switch (block.type) {
      case 'text': {
        const parts = splitTextSections(block.md)
        if (parts.length === 1) return <MarkdownPreview content={block.md} withGlossary />
        return parts.map((part, j) => (
          <div key={j} id={j > 0 ? sectionAnchor(index, j) : undefined} className={cn(j > 0 && 'mt-6 scroll-mt-32')}>
            <MarkdownPreview content={part} withGlossary />
          </div>
        ))
      }
      case 'callout': {
        const style = CALLOUT[block.tone]
        return (
          <div className={cn('rounded-2xl border px-4 py-3', style.className)}>
            <p className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest">
              <style.icon className="h-3.5 w-3.5" /> {tr(style.label)}
            </p>
            <div className="text-foreground">
              <MarkdownPreview content={block.md} withGlossary />
            </div>
          </div>
        )
      }
      case 'code':
        return (
          <div>
            <CodeCell
              initialCode={block.code}
              savedCode={savedCode.get(codeKey(block.id))}
              onSave={canSave ? (code) => onSaveCode(codeKey(block.id), code) : undefined}
              title={tr('Example · {0}', lesson.title)}
              problem={block.caption ? <p className="text-sm text-muted-foreground">{block.caption}</p> : undefined}
            />
            {block.caption && <p className="mt-2 text-xs text-muted-foreground">{block.caption}</p>}
          </div>
        )
      case 'diagram':
        return <MermaidDiagram source={block.mermaid} caption={block.caption} />
      case 'visual':
        return (
          <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-foreground/[0.04]" />}>
            <LessonVisual id={block.visual} caption={block.caption} />
          </Suspense>
        )
      case 'exercise': {
        const isPassed = passed.has(codeKey(block.id))
        const help = (
          <div className="mt-3 flex flex-wrap gap-2">
            {block.hint && (
              <Reveal label={tr('Hint')}>
                <p className="text-sm text-muted-foreground">{block.hint}</p>
              </Reveal>
            )}
            <Reveal label={tr('Solution')}>
              <MarkdownPreview content={`\`\`\`python\n${block.solution}\n\`\`\``} />
            </Reveal>
          </div>
        )
        return (
          <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.04] p-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">{tr('Exercise')}</p>
            <h3 className="mt-1 font-display text-lg font-bold">{block.title}</h3>
            <div className="mt-1 mb-3">
              <MarkdownPreview content={block.prompt} withGlossary />
            </div>
            <CodeCell
              label={tr('Your solution')}
              initialCode={block.starter}
              savedCode={savedCode.get(codeKey(block.id))}
              tests={block.tests}
              isPassed={isPassed}
              onSave={canSave ? (code) => onSaveCode(codeKey(block.id), code) : undefined}
              onPassed={() => {
                if (canSave && !isPassed) onPassed(block.id)
              }}
              title={block.title}
              problem={
                <>
                  <MarkdownPreview content={block.prompt} withGlossary />
                  {help}
                </>
              }
            />
            {help}
          </div>
        )
      }
      case 'mission': {
        const { mission } = block
        return (
          <MissionCard
            key={mission.id}
            mission={mission}
            isPassed={passed.has(codeKey(mission.id))}
            savedPoints={savedCode.get(codeKey(mission.id))}
            onCapture={(points) => {
              if (!canSave) return
              onSaveCode(codeKey(mission.id), String(points))
              onPassed(mission.id)
            }}
          />
        )
      }
      case 'spot': {
        const { challenge } = block
        return (
          <SpotBug
            key={challenge.id}
            challenge={challenge}
            isPassed={passed.has(codeKey(challenge.id))}
            onPassed={() => {
              if (canSave) onPassed(challenge.id)
            }}
          />
        )
      }
      case 'quiz':
        return (
          <div>
            <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              <Info className="h-3.5 w-3.5" /> {tr('Check yourself')}
            </p>
            <ul className="space-y-2">
              {block.items.map((q) => (
                <QuizItem key={q.question} question={q.question} answer={q.answer} />
              ))}
            </ul>
          </div>
        )
    }
  }

  const renderStep = (step: LessonStep) => (
    <div className="space-y-6">
      {step.blocks.map(({ index, part }) => {
        const block = lesson.blocks[index]
        return (
          <div key={`${index}-${part ?? 0}`}>
            {block.type === 'text' && part !== undefined ? <MarkdownPreview content={splitTextSections(block.md)[part]} withGlossary /> : renderBlock(block, index)}
          </div>
        )
      })}
    </div>
  )

  const intro = (
    <>
      <motion.div variants={listItem} className="mt-4">
        <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{lesson.summary}</p>
        <p className="mt-3 text-xs text-muted-foreground">
          {trNodes('Words with a {0} are technical terms — hover over one (or tap it on a phone) to see what it means. Tapping also adds it to your flashcards.', <span className="underline decoration-sky-500/70 decoration-dotted decoration-2 underline-offset-4">{tr('dotted line')}</span>)}
        </p>
      </motion.div>
      {lesson.videos && lesson.videos.length > 0 && (
        <motion.div variants={listItem} className="mt-6">
          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            <PlayCircle className="h-3.5 w-3.5" /> {tr('Best videos')}
          </p>
          <div className="flex flex-wrap gap-2">
            {lesson.videos.map((v) => (
              <a
                key={v.url}
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-500/20 dark:text-red-300 transition-colors"
              >
                <PlayCircle className="h-3.5 w-3.5" /> {v.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </>
  )

  const practice = LESSON_TICKETS[lesson.id] && (
    <motion.section id={LESSON_ANCHORS.ticket} variants={listItem} className="mt-8 scroll-mt-32">
      <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-foreground/[0.04]" />}>
        <TicketCard
          key={lesson.id}
          ticket={LESSON_TICKETS[lesson.id]}
          isPassed={passed.has(`${lesson.id}:${TICKET_ITEM}`)}
          savedState={savedCode.get(ticketKey(lesson.id))}
          onSave={canSave ? (json) => onSaveCode(ticketKey(lesson.id), json) : undefined}
          onSolved={() => {
            if (canSave) onPassed(TICKET_ITEM)
          }}
        />
      </Suspense>
    </motion.section>
  )

  const words = terms.length > 0 && (
    <motion.section id={LESSON_ANCHORS.words} variants={listItem} className="mt-10 scroll-mt-32 border-t border-border pt-6">
      <p className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
        <Languages className="h-3.5 w-3.5" /> {tr('Words in this lesson')}
      </p>
      <p className="mb-3 text-xs text-muted-foreground">{tr('Plain-English explanations with a real-life example, written by Claude (AI).')}</p>
      <dl className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
        {terms.map((key) => (
          <div key={key} className="text-sm">
            <dt className="font-semibold">{key}</dt>
            <dd className="text-muted-foreground">
              <InlineText text={GLOSSARY[key].en} />
            </dd>
            <dd className="mt-0.5 text-[13px] text-muted-foreground/80">
              <span className="font-medium">{tr('e.g.')}</span> <InlineText text={GLOSSARY[key].example} />
            </dd>
          </div>
        ))}
      </dl>
    </motion.section>
  )

  const reading = (
    <motion.section id={LESSON_ANCHORS.reading} variants={listItem} className="mt-10 scroll-mt-32 border-t border-border pt-6">
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{tr('Further reading')}</p>
      <div className="flex flex-wrap gap-2">
        {lesson.furtherReading.map((l) => (
          <a
            key={l.url + l.label}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-foreground/[0.06] px-3 py-1.5 text-xs font-medium hover:bg-foreground/[0.12] transition-colors"
          >
            {l.label} <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ))}
      </div>

      <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
        <span className="font-semibold text-foreground">{tr('How this lesson was made.')}</span> {tr('Written for this app by Claude (Anthropic’s AI), based on the official docs and books in “Further reading” above.')}{' '}
        {hasMissions
          ? tr('Missions run inside this page: the companies and servers are invented, and no request leaves your device. Each mission was solved step by step to check it, and every Python example was run.')
          : tr('Every code example was run in Python 3 and its printed output matches the comments; every exercise’s solution passes its tests.')}{' '}
        {tr('Videos are made by their creators and only linked here.')}
      </p>
    </motion.section>
  )

  const ending = (
    <motion.footer variants={listItem}>
      {gate.challenge?.kind === 'code' && gate.result === 'stuck' && (
        <button
          type="button"
          onClick={() => scrollToAnchor(CHALLENGE_ANCHOR)}
          className="mt-6 flex w-full items-center gap-2 rounded-2xl border border-amber-500/30 bg-amber-500/[0.05] px-4 py-3 text-left text-sm font-semibold hover:bg-amber-500/10 transition-colors"
        >
          <Zap className="h-4 w-4 shrink-0 text-amber-500" /> {tr('Try the challenge again with what you know now')}
        </button>
      )}
      <div id={LESSON_ANCHORS.finish} className="h-px scroll-mt-32" />
      {LESSON_TESTS[lesson.id] && (
        <div className="mt-8">
          <LessonTestCard
            id={lesson.id}
            title={tr('Test: {0}', lesson.title)}
            test={LESSON_TESTS[lesson.id]}
            canSave={canSave}
            passed={passed}
            savedCode={savedCode}
            isOpenByDefault={Boolean(steps)}
            onSaveCode={onSaveCode}
            onPassed={onTestPassed}
          />
        </div>
      )}
      {isTaskDone === false && isTestPending ? (
        <p className="mt-4 flex items-center justify-center gap-2 rounded-2xl border border-dashed border-border py-3.5 text-sm text-muted-foreground">
          <ClipboardCheck className="h-4 w-4" /> {tr('Pass the test above to finish this lesson')}
        </p>
      ) : isTaskDone !== null && (
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => onToggleDone(!isTaskDone)}
          className={cn(
            'mt-4 flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-semibold transition-colors',
            isTaskDone
              ? 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15'
              : 'bg-foreground text-background hover:bg-foreground/85'
          )}
        >
          <Check className="h-4 w-4" /> {isTaskDone ? tr('Lesson done') : tr('Mark lesson as done')}
        </motion.button>
      )}

      {(previous || next) && (
        <nav aria-label={tr('Other lessons')} className="mt-8 grid grid-cols-2 gap-3">
          {previous ? (
            <button
              type="button"
              onClick={() => onOpenLesson(previous.id)}
              className="group rounded-2xl border border-border p-3 text-left hover:border-foreground/40 hover:bg-foreground/[0.03] transition-colors"
            >
              <span className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                <ChevronLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" /> {tr('Previous')}
              </span>
              <span className="mt-1 block text-sm font-semibold leading-snug">{previous.title}</span>
            </button>
          ) : (
            <span />
          )}
          {next && (
            <button
              type="button"
              onClick={() => onOpenLesson(next.id)}
              className="group rounded-2xl border border-border p-3 text-right hover:border-foreground/40 hover:bg-foreground/[0.03] transition-colors"
            >
              <span className="flex items-center justify-end gap-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                {tr('Next')}{' '}<ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="mt-1 block text-sm font-semibold leading-snug">{next.title}</span>
            </button>
          )}
        </nav>
      )}
    </motion.footer>
  )

  return (
    <motion.article ref={articleRef} variants={listContainer} initial={false} animate="show" className="pb-10">
      <LessonFind rootRef={articleRef} isOpen={isFindOpen} onClose={() => setIsFindOpen(false)} request={activeRequest} onMiss={onFindMiss} />
      <motion.div variants={listItem}>
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="-ml-2 flex items-center gap-1.5 rounded-full px-2 py-1 text-sm text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> {tr('Back')}
          </button>
          {!isClosed && (
            <div className="flex items-center gap-1">
              {stepsView.isAvailable && (
                <button
                  type="button"
                  data-find-skip
                  onClick={() => (steps ? stepsView.showPage(true) : stepsView.showSteps())}
                  className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-sm text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground transition-colors"
                >
                  {steps ? <ScrollText className="h-4 w-4" /> : <Footprints className="h-4 w-4" />} {steps ? tr('One page') : tr('Step by step')}
                </button>
              )}
              <button
                type="button"
                data-find-skip
                aria-label={tr('Find in lesson')}
                onClick={() => {
                  if (steps) stepsView.showPage(false)
                  setIsFindOpen(true)
                }}
                className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-sm text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground transition-colors"
              >
                <Search className="h-4 w-4" /> <span className={cn(stepsView.isAvailable && 'hidden sm:inline')}>{tr('Find in lesson')}</span>
              </button>
            </div>
          )}
        </div>
        <p className="mt-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
          {tr('Lesson')} <span>·</span> <Clock className="h-3.5 w-3.5" /> {tr('{0} min', lesson.minutes)}
          {exerciseIds.length > 0 && (
            <>
              <span>·</span> {tr(hasMissions ? '{0}/{1} challenges' : '{0}/{1} exercises', passedCount, exerciseIds.length)}
            </>
          )}
        </p>
        <h1 className={cn('mt-1 font-display font-bold leading-tight', steps && !isClosed && stepKind !== 'start' ? 'text-xl' : 'text-3xl')}>{lesson.title}</h1>
        {steps && !isClosed && <StepBar steps={steps} />}
        {hasMissions && <AgentBadge passed={passed} savedCode={savedCode} />}
      </motion.div>

      {gate.status === 'loading' && <div className="mt-6 h-64 animate-pulse rounded-2xl bg-foreground/[0.04]" />}
      {gate.challenge && gate.status !== 'loading' && (isClosed || !steps || stepKind === 'start') && (
        <ChallengeCard
          key={lesson.id}
          lessonId={lesson.id}
          challenge={gate.challenge}
          isLocked={gate.status === 'locked'}
          result={gate.result}
          onResult={gate.onResult}
          savedCode={savedCode.get(challengeCodeKey(lesson.id))}
          onSaveCode={canSave ? (code) => onSaveCode(challengeCodeKey(lesson.id), code) : undefined}
        />
      )}

      {steps && !isClosed ? (
        <LessonStepper
          key={`${lesson.id}-steps`}
          lessonId={lesson.id}
          steps={steps}
          renderBlocks={renderStep}
          intro={intro}
          ticket={practice}
          words={
            <>
              {words}
              {reading}
            </>
          }
          test={ending}
        />
      ) : !isClosed && (
        <>
          {intro}
          {lesson.blocks.map((block, i) => (
            <motion.div key={i} id={blockAnchor(i)} variants={listItem} className="mt-6 scroll-mt-32">
              {renderBlock(block, i)}
            </motion.div>
          ))}
          {practice}
          {words}
          {reading}
          {ending}
        </>
      )}
      {!isDesktop && !isClosed && !steps && <LessonOutlineSheet lesson={lesson} passed={passed} isTestPassed={isTestPassed} />}
    </motion.article>
  )
}
