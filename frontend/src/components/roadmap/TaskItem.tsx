import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ArrowUpRight, BookOpen, CalendarClock, ChevronDown, CircleCheck, ClipboardCheck, Code2, GraduationCap, Lock, RotateCcw } from 'lucide-react'
import { CodeReadingCard } from '@/components/roadmap/CodeReadingCard'
import { TheoryCard } from '@/components/roadmap/TheoryCard'
import { hasCodeReading } from '@/data/codeReading'
import { LESSON_BY_ID } from '@/data/lessons'
import { isLessonTask } from '@/lib/testGate'
import { cn } from '@/lib/utils'
import { EASE_OUT, SPRING, listItem } from '@/lib/motion'
import { TOPICS } from '@/data/roadmap/topics'
import type { RoadmapTask } from '@/data/roadmap/types'
import { tr } from '@/lib/i18n'

const DIFFICULTY_CLASS = {
  easy: 'text-easy',
  medium: 'text-medium',
  hard: 'text-hard',
} as const

interface TaskItemProps {
  task: RoadmapTask
  isDone: boolean
  onToggle: (taskId: string, isDone: boolean) => void
  showTheoryToggle?: boolean
  // Spaced repetition: only passed for problems when the owner is signed in.
  isReviewScheduled?: boolean
  onToggleReview?: () => void
  onOpenLesson?: (task: RoadmapTask) => void
  // Lesson / week-test tasks stay locked until their in-app test is passed.
  isLocked?: boolean
  // The lesson's test, opened in place under the task.
  test?: ReactNode
  // e.g. "Quiz · 6 questions"
  testMeta?: string
  isTestPassed?: boolean
  isTestOpen?: boolean
  onToggleTest?: () => void
}

export function TaskItem({ task, isDone, onToggle, showTheoryToggle = true, isReviewScheduled = false, onToggleReview, onOpenLesson, isLocked = false, test, testMeta, isTestPassed = false, isTestOpen = false, onToggleTest }: TaskItemProps) {
  const showLock = isLocked && !isDone
  const lessonTitle = isLessonTask(task) && task.lessonId ? LESSON_BY_ID.get(task.lessonId)?.title : undefined
  const [isTheoryOpen, setIsTheoryOpen] = useState(false)
  const [isReadingOpen, setIsReadingOpen] = useState(false)
  const readingSlug = hasCodeReading(task.category) ? task.problemSlug : undefined

  return (
    <motion.li variants={listItem} id={task.lessonId && test ? `test-${task.lessonId}` : undefined} className="flex scroll-mt-24 items-start gap-3 py-3.5">
      <motion.button
        type="button"
        role="checkbox"
        aria-checked={isDone}
        aria-label={isDone ? tr('Mark "{0}" as not done', tr(task.title)) : tr('Mark "{0}" as done', tr(task.title))}
        onClick={() => onToggle(task.id, !isDone)}
        whileTap={{ scale: 0.82 }}
        className="-m-2 p-2 shrink-0"
      >
        <motion.span
          animate={isDone ? { scale: [1, 1.18, 1] } : { scale: 1 }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
          className={cn(
            'h-6 w-6 rounded-md border-[1.5px] flex items-center justify-center transition-colors duration-200',
            isDone ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-foreground/30 hover:border-foreground',
            showLock && 'border-dashed text-muted-foreground'
          )}
        >
          {showLock && <Lock className="h-3 w-3" />}
          <AnimatePresence initial={false}>
            {isDone && (
              <motion.span
                initial={{ scale: 0, rotate: -30, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={SPRING}
              >
                <Check className="h-4 w-4" strokeWidth={3} />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.span>
      </motion.button>

      <div className="min-w-0 flex-1">
        {!lessonTitle && (
          <div className="mb-0.5 flex flex-wrap items-center gap-x-2">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              {tr(TOPICS[task.kind].label)}
            </span>
            {task.difficulty && (
              <span className={cn('text-[10px] font-semibold uppercase tracking-widest', DIFFICULTY_CLASS[task.difficulty])}>
                {task.difficulty}
              </span>
            )}
          </div>
        )}
        <p className={cn('text-[15px] font-medium leading-snug transition-colors duration-300', isDone && 'text-muted-foreground line-through decoration-foreground/30')}>
          {lessonTitle ?? tr(task.title)}
        </p>
        {testMeta && (
          <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
            {isTestPassed && <CircleCheck className="h-3.5 w-3.5 text-emerald-500" />}
            {testMeta}
          </p>
        )}
        {showLock && task.isWeekTest && <p className="mt-0.5 text-xs text-muted-foreground">{tr('Pass the week test below to tick this.')}</p>}
        {(task.links.length > 0 || (task.lessonId && onOpenLesson) || test) && (
          <div className="flex flex-wrap gap-2 mt-2">
            {task.lessonId && onOpenLesson && (
              <button
                type="button"
                onClick={() => onOpenLesson(task)}
                className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-3.5 py-1.5 text-xs font-semibold text-background hover:bg-foreground/85 transition-colors"
              >
                <GraduationCap className="h-3.5 w-3.5" />
                {tr('Open lesson')}
              </button>
            )}
            {test && onToggleTest && (
              <button
                type="button"
                onClick={onToggleTest}
                aria-expanded={isTestOpen}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
                  isTestOpen
                    ? 'bg-violet-500/20 text-violet-700 dark:text-violet-300'
                    : 'bg-violet-500/10 text-violet-700 dark:text-violet-300 hover:bg-violet-500/20'
                )}
              >
                <ClipboardCheck className="h-3.5 w-3.5" />
                {isTestOpen ? tr('Hide test') : isTestPassed ? tr('Retake test') : tr('Take test')}
                <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', isTestOpen && 'rotate-180')} />
              </button>
            )}
            {task.links.map((l) => (
              <a
                key={l.label + l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-foreground/[0.06] px-3 py-1.5 text-xs font-medium hover:bg-foreground/[0.12] active:bg-foreground/[0.16] transition-colors"
              >
                {l.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
            {onToggleReview && (
              <button
                type="button"
                onClick={onToggleReview}
                title={isReviewScheduled ? tr('Cancel the scheduled reviews') : tr('Schedule reviews in 3, 7 and 30 days')}
                className={cn(
                  'inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                  isReviewScheduled
                    ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 hover:bg-amber-500/30'
                    : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 hover:bg-amber-500/20'
                )}
              >
                {isReviewScheduled ? <CalendarClock className="h-3.5 w-3.5" /> : <RotateCcw className="h-3.5 w-3.5" />}
                {isReviewScheduled ? tr('Review set') : tr('Missed it')}
              </button>
            )}
            {readingSlug && (
              <button
                type="button"
                onClick={() => setIsReadingOpen((v) => !v)}
                aria-expanded={isReadingOpen}
                className={cn(
                  'inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                  isReadingOpen
                    ? 'bg-violet-500/20 text-violet-700 dark:text-violet-300'
                    : 'bg-violet-500/10 text-violet-700 dark:text-violet-300 hover:bg-violet-500/20'
                )}
              >
                <Code2 className="h-3.5 w-3.5" />
                {tr('Read the code')}
              </button>
            )}
            {showTheoryToggle && task.reference && (
              <button
                type="button"
                onClick={() => setIsTheoryOpen((v) => !v)}
                aria-expanded={isTheoryOpen}
                className={cn(
                  'inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                  isTheoryOpen ? 'bg-sky-500/20 text-sky-700 dark:text-sky-300' : 'bg-sky-500/10 text-sky-700 dark:text-sky-300 hover:bg-sky-500/20'
                )}
              >
                <BookOpen className="h-3.5 w-3.5" />
                {tr('Theory')}
              </button>
            )}
          </div>
        )}
        <AnimatePresence initial={false}>
          {isTestOpen && test && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              className="overflow-hidden"
            >
              {test}
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence initial={false}>
          {isReadingOpen && readingSlug && task.category && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              className="overflow-hidden"
            >
              <div className="pt-3">
                <CodeReadingCard category={task.category} slug={readingSlug} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence initial={false}>
          {isTheoryOpen && task.reference && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              className="overflow-hidden"
            >
              <div className="pt-3">
                <TheoryCard reference={task.reference} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.li>
  )
}
