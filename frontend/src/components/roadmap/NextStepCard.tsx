import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { CourseArt } from '@/components/roadmap/CourseArt'
import { formatStudyTime, type StudyDay } from '@/data/roadmap/studyDays'
import type { RoadmapTask } from '@/data/roadmap/types'
import type { DayStage, NextStep } from '@/lib/nextStep'
import { appear } from '@/lib/motion'
import { getLang, tr } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const STAGE_LABEL: Record<DayStage['id'], string> = { learn: 'Learn', practice: 'Practice', test: 'Test', cards: 'Flashcards' }

// The part of the day a step belongs to; a tick goes with the first part still open.
const STEP_STAGE: Partial<Record<NextStep['kind'], DayStage['id']>> = { lesson: 'learn', lessonTest: 'test', weekTest: 'test', task: 'practice', cards: 'cards' }

interface Action {
  label: string
  // An outside page instead of something in the app.
  href?: string
  icon?: typeof ArrowRight
  onClick?: () => void
}

interface NextStepCardProps {
  day: StudyDay
  nextDay: StudyDay | undefined
  isCurrent: boolean
  isDayDone: boolean
  step: NextStep
  stages: DayStage[]
  dueCards: number
  // Saved answers are still loading, so the step is not known yet.
  isLoading: boolean
  onOpenLesson: (task: RoadmapTask) => void
  onOpenTest: (task: RoadmapTask) => void
  onTick: (task: RoadmapTask) => void
  onReviewCards: () => void
  // After a finished day: start the next one today.
  onStudyAhead: () => void
  onBackToToday: () => void
}

type Content = { title: string; reason: string; primary: Action | null; secondary: Action | null }

function getContent({ day, nextDay, step, dueCards, isCurrent, onOpenLesson, onOpenTest, onTick, onReviewCards, onStudyAhead }: NextStepCardProps): Content {
  const cardsFirst: Action | null = isCurrent && dueCards > 0 ? { label: tr('Flashcards first'), onClick: onReviewCards } : null
  const taskTitle = (task: RoadmapTask) => {
    // "Two Sum · Arrays & Hashing": the category is shown under the title.
    const title = task.category ? task.title.replace(` · ${task.category}`, '') : task.title
    return tr(title).replace(/^(Lesson|Bài học): /, '')
  }
  switch (step.kind) {
    case 'lesson':
      return {
        title: step.lesson.title,
        // Summaries can hold inline code marks.
        reason: step.lesson.summary.replace(/`/g, ''),
        primary: { label: step.isStarted ? tr('Continue') : tr('Start lesson'), onClick: () => onOpenLesson(step.task) },
        secondary: cardsFirst,
      }
    case 'lessonTest':
      return {
        title: tr('Test: {0}', step.lesson.title),
        reason: tr('Take it while the lesson is fresh, to see what is not solid yet.'),
        primary: { label: tr('Take test'), onClick: () => onOpenTest(step.task) },
        secondary: { label: tr('Read the lesson again'), onClick: () => onOpenLesson(step.task) },
      }
    case 'tick':
      return {
        title: step.lesson?.title ?? taskTitle(step.task),
        reason: tr('Everything here is done. Tick it to move on.'),
        primary: { label: tr('Mark as done'), icon: Check, onClick: () => onTick(step.task) },
        secondary: step.lesson ? { label: tr('Read the lesson again'), onClick: () => onOpenLesson(step.task) } : null,
      }
    case 'weekTest':
      return {
        title: taskTitle(step.task),
        reason: tr('Try it without opening the lessons. That is how memory gets stronger.'),
        primary: { label: tr('Take test'), onClick: () => onOpenTest(step.task) },
        secondary: cardsFirst,
      }
    case 'task': {
      const link = step.task.links[0]
      const tick: Action = { label: tr('Mark as done'), icon: Check, onClick: () => onTick(step.task) }
      return {
        title: taskTitle(step.task),
        reason: [step.task.category, step.task.difficulty].filter(Boolean).join(' · ') || tr(day.week.goal),
        primary: link ? { label: tr('Open {0}', link.label), href: link.url, icon: ArrowUpRight } : tick,
        secondary: link ? tick : cardsFirst,
      }
    }
    case 'cards':
      return {
        title: step.count === 1 ? tr('Review {0} card', 1) : tr('Review {0} cards', step.count),
        reason: tr('One question per card. The ones you miss come back tomorrow.'),
        primary: { label: tr('Review cards'), onClick: onReviewCards },
        secondary: { label: tr('Start Day {0} now', day.number), onClick: onStudyAhead },
      }
    case 'finished':
      return {
        title: tr('Done for today'),
        reason: tr('Next up: {0}.', day.title),
        primary: { label: tr('Start Day {0} now', day.number), onClick: onStudyAhead },
        secondary: null,
      }
    case 'dayDone': {
      const { lessonTask } = step
      return {
        title: isCurrent && !nextDay ? tr('Course complete') : day.title,
        reason: tr(day.week.goal),
        primary: lessonTask ? { label: tr('Read the lesson again'), onClick: () => onOpenLesson(lessonTask) } : null,
        secondary: null,
      }
    }
  }
}

function getStageDetail({ id, done, total, minutes }: DayStage): string {
  if (id === 'cards') return total === 1 ? tr('{0} card', 1) : tr('{0} cards', total)
  if (minutes) return tr('{0} min', minutes)
  return done === total ? tr('Done') : `${done}/${total}`
}

// The big card of the Study page: one thing to do now, with one button.
export function NextStepCard(props: NextStepCardProps) {
  const { day, isCurrent, isDayDone, step, stages, isLoading, onBackToToday } = props
  const { title, reason, primary, secondary } = getContent(props)
  const isResting = step.kind === 'finished' || (step.kind === 'cards' && !isDayDone)
  const activeStage = STEP_STAGE[step.kind] ?? stages.find((s) => s.done < s.total)?.id
  const PrimaryIcon = primary?.icon ?? ArrowRight
  const primaryClass =
    'flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl bg-[var(--course)] px-7 text-[17px] font-bold text-[var(--on-course)] transition-[transform,filter] hover:brightness-110 active:scale-[0.98] sm:w-auto'
  const secondaryClass = 'min-h-11 text-[15px] text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors'

  return (
    <section
      aria-label={tr('What to do next')}
      className="relative grid overflow-hidden rounded-[20px] bg-[var(--course-soft)] sm:min-h-[340px] sm:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] sm:rounded-3xl"
    >
      <motion.div key={`${day.track}-${day.number}-${step.kind}`} {...appear()} className="flex min-w-0 flex-col items-start gap-3 px-5 pb-5 pt-9 sm:gap-3.5 sm:py-9 sm:pl-10 sm:pr-0">
        <p className="mb-3 flex flex-wrap items-center gap-x-3 pr-20 text-[15px] font-semibold text-[var(--course)] sm:mb-0 sm:pr-0">
          <span>
            {isResting
              ? tr('Day {0} finished', day.number - 1)
              : [isCurrent && tr('Today'), tr('Day {0}', day.number), isDayDone ? tr('Done') : formatStudyTime(day.minutes)].filter(Boolean).join(' · ')}
          </span>
          {!isCurrent && (
            <button type="button" onClick={onBackToToday} className="font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors">
              {tr('Back to today')}
            </button>
          )}
        </p>
        {/* Syne has no Vietnamese letters: accents would fall back to another font inside a word. */}
        <h1
          className={cn(
            'line-clamp-4 text-balance text-[27px] leading-[1.15] tracking-tight sm:text-4xl xl:text-[44px]',
            getLang() === 'vi' ? 'font-extrabold' : 'font-display font-bold'
          )}
        >
          {title}
        </h1>
        <p className="line-clamp-3 max-w-[56ch] text-base text-foreground/80 sm:text-[17px]">{reason}</p>

        {!isResting && !isDayDone && stages.length > 0 && (
          <ol className="mt-1 flex w-full max-w-[560px] gap-2">
            {stages.map((stage) => (
              <li key={stage.id} className={cn('min-w-0 flex-1 text-[13px] leading-snug sm:text-sm', stage.id === activeStage ? 'font-semibold' : 'text-muted-foreground')}>
                <span className="mb-2 block h-[5px] overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--course)_26%,var(--background))]">
                  <span className="block h-full rounded-full bg-[var(--course)] transition-[width] duration-500" style={{ width: `${(stage.done / stage.total) * 100}%` }} />
                </span>
                <span className="block truncate">{tr(STAGE_LABEL[stage.id])}</span>
                <span className="block text-[13px] font-normal tabular-nums text-muted-foreground">{getStageDetail(stage)}</span>
              </li>
            ))}
          </ol>
        )}

        <div className="mt-auto flex w-full flex-wrap items-center justify-center gap-x-5 gap-y-1 pt-3 sm:justify-start">
          {isLoading ? (
            <span className="h-14 w-full animate-pulse rounded-2xl bg-foreground/10 sm:w-44" />
          ) : (
            <>
              {primary &&
                (primary.href ? (
                  <a href={primary.href} target="_blank" rel="noopener noreferrer" className={primaryClass}>
                    {primary.label} <PrimaryIcon className="h-5 w-5 shrink-0" />
                  </a>
                ) : (
                  <button type="button" onClick={primary.onClick} className={primaryClass}>
                    {primary.label} <PrimaryIcon className="h-5 w-5 shrink-0" />
                  </button>
                ))}
              {secondary && (
                <button type="button" onClick={secondary.onClick} className={secondaryClass}>
                  {secondary.label}
                </button>
              )}
            </>
          )}
        </div>
      </motion.div>
      <CourseArt course={day.track} className="absolute right-3 top-2.5 h-[76px] w-[76px] stroke-[3] sm:static sm:h-full sm:max-h-[380px] sm:w-full sm:self-center sm:p-4 sm:stroke-[1.8]" />
    </section>
  )
}
