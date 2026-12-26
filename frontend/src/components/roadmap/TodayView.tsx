import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarCheck, ChevronDown, CircleCheck, Code2, Lock, NotebookPen, Paperclip, type LucideIcon } from 'lucide-react'
import { ChoiceTest } from '@/components/learn/ChoiceTest'
import { FlashcardSession } from '@/components/learn/FlashcardSession'
import { useReviewDeck } from '@/components/learn/ReviewDeckContext'
import { LessonTestCard } from '@/components/learn/LessonTestCard'
import { LESSON_TESTS, getConceptCount, isLessonTestPassed } from '@/data/lessons'
import { WEEK_TEST_LESSON, WEEK_TEST_SIZE, getDayMockTest, getWeekTestQuestions, isLessonTask, isTaskLocked, isWeekTestPassed } from '@/lib/testGate'
import { DayNotes } from '@/components/roadmap/DayNotes'
import { ResourceList } from '@/components/roadmap/ResourceList'
import { TaskItem } from '@/components/roadmap/TaskItem'
import { TheoryCard } from '@/components/roadmap/TheoryCard'
import { ReviewList } from '@/components/roadmap/ReviewList'
import type { RoadmapReview } from '@/hooks/useRoadmapReviews'
import type { Course } from '@/data/courses'
import type { RoadmapTask } from '@/data/roadmap/types'
import { MODULE_TEST_SIZE, getMixedKey, getModuleTest, isModuleTestPassed } from '@/lib/moduleTests'
import { CourseList } from '@/components/roadmap/CourseList'
import { DayPath } from '@/components/roadmap/DayPath'
import { NextStepCard } from '@/components/roadmap/NextStepCard'
import { Sheet } from '@/components/roadmap/Sheet'
import { StudyTimeCard } from '@/components/roadmap/StudyTimeCard'
import type { SideTool } from '@/components/roadmap/SidePanel'
import { getDayStages, getNextStep } from '@/lib/nextStep'
import { DAILY_CARD_LIMIT, getDueCards } from '@/lib/reviewDeck'
import type { DaySeconds } from '@/lib/studyTime'
import type { RoadmapNote } from '@/hooks/useRoadmapNotes'
import type { NoteTopic } from '@/data/roadmap/topics'
import type { RoadmapResource } from '@/hooks/useRoadmapResources'
import { getDayState, getTrackDays, isPlanTrack, type StudyDay } from '@/data/roadmap/studyDays'
import { appear, listContainer, section, slide } from '@/lib/motion'
import { tr } from '@/lib/i18n'

interface TodayViewProps {
  day: StudyDay
  // The first day with work left: flashcards and due reviews show there.
  currentDay: StudyDay
  // The courses the learner can switch between.
  courses: Course[]
  // A lesson whose test should open and scroll into view (from /roadmap/day/<n>#test-<lesson id>).
  focusTestId?: string | null
  onOpenModuleTest: (day: number) => void
  onSelectTrack: (id: string) => void
  // Calendar date, for reviews and flashcards that fall due.
  today: string
  doneIds: Set<string>
  isOwner: boolean
  isSignedIn: boolean
  notes: RoadmapNote[]
  isNotesReady: boolean
  resources: RoadmapResource[]
  onSelectDay: (day: number) => void
  onToggle: (taskId: string, isDone: boolean) => void
  onRequestSignIn: () => void
  reviews: RoadmapReview[]
  isReviewBusy: boolean
  onToggleReview: (task: RoadmapTask, isScheduled: boolean) => void
  onCompleteReview: (review: RoadmapReview, isStillHard: boolean) => void
  // The day before the current one was finished today.
  isResting: boolean
  studyTimeDays: DaySeconds
  streak: number
  // Shown on the path next to the number of days done.
  pathExtra?: string
  // Notes, resources and the scratchpad open in a drawer on desktop.
  tools: SideTool[]
  onOpenTool: (tool: SideTool) => void
  onOpenLesson: (task: RoadmapTask) => void
  isDesktop: boolean
  // Signed-in account (any, not only the owner): test answers and progress are saved for it.
  canSaveAnswers: boolean
  isAnswersReady: boolean
  // Loading the saved answers failed; offer a retry instead of a skeleton that never ends.
  isAnswersFailed?: boolean
  onRetryAnswers?: () => void
  // "lessonId:itemId" keys of passed exercises and test parts.
  passed: Set<string>
  savedCode: Map<string, string>
  onSaveCode: (key: string, code: string) => void
  onTestPassed: (lessonId: string, itemId: string) => void
}

const TOOLS: Record<SideTool, { label: string; icon: LucideIcon }> = {
  notes: { label: 'Notes', icon: NotebookPen },
  resources: { label: 'Resources', icon: Paperclip },
  scratchpad: { label: 'Scratchpad', icon: Code2 },
}

// After the next render, and after another day has slid in.
const scrollToId = (id: string) => setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350)

function SectionTitle({ children }: { children: string }) {
  return <h3 className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground mb-2 mt-8">{children}</h3>
}

export function TodayView({
  day,
  currentDay,
  courses,
  focusTestId = null,
  onOpenModuleTest,
  onSelectTrack,
  today,
  doneIds,
  isOwner,
  isSignedIn,
  notes,
  isNotesReady,
  resources,
  onSelectDay,
  onToggle,
  onRequestSignIn,
  reviews,
  isReviewBusy,
  onToggleReview,
  onCompleteReview,
  isResting,
  studyTimeDays,
  streak,
  pathExtra,
  tools,
  onOpenTool,
  onOpenLesson,
  isDesktop,
  canSaveAnswers,
  isAnswersReady,
  isAnswersFailed = false,
  onRetryAnswers,
  passed,
  savedCode,
  onSaveCode,
  onTestPassed,
}: TodayViewProps) {
  const week = day.week
  const tasks = day.tasks
  const hasLessons = tasks.some(isLessonTask)
  const isCurrent = day.number === currentDay.number
  // Notes and files are saved under a calendar date of the main plan; private tracks have none.
  const hasNotes = isPlanTrack(day.track)
  const done = tasks.filter((t) => doneIds.has(t.id)).length
  // Notes and files written on any calendar date packed into this day.
  const dayNotes = notes.filter((n) => day.dates.includes(n.day))
  const suggestedTopics = [...new Set(tasks.map((t): NoteTopic => t.kind))]
  const dayResources = resources.filter((r) => day.dates.includes(r.day))
  const pendingReviews = reviews.filter((r) => !r.completed_at)
  const scheduledTaskIds = new Set(pendingReviews.map((r) => r.task_id))
  const dueReviews = isCurrent ? pendingReviews.filter((r) => r.due_date <= today) : []
  const reviewDeck = useReviewDeck()
  const hasFlashcards = Boolean(reviewDeck?.isReady) && Object.keys(reviewDeck?.deck ?? {}).length > 0
  const getTestId = (task: RoadmapTask) => (isLessonTask(task) && task.lessonId && LESSON_TESTS[task.lessonId] ? task.lessonId : null)
  const [openTestIds, setOpenTestIds] = useState<Set<string>>(() => new Set(focusTestId ? [focusTestId] : []))
  const [lastFocusTestId, setLastFocusTestId] = useState(focusTestId)
  if (focusTestId !== lastFocusTestId) {
    setLastFocusTestId(focusTestId)
    if (focusTestId && !openTestIds.has(focusTestId)) setOpenTestIds(new Set(openTestIds).add(focusTestId))
  }
  const [isPickerOpen, setIsPickerOpen] = useState(false)
  const closePicker = useCallback(() => setIsPickerOpen(false), [])
  // The day started on the same day as the one before it.
  const [aheadDay, setAheadDay] = useState<string | null>(null)
  const [cardRequest, setCardRequest] = useState(0)
  const allDueCards = reviewDeck?.isReady ? getDueCards(reviewDeck.deck, today).length : 0
  const dueCards = isCurrent ? Math.min(allDueCards, DAILY_CARD_LIMIT) : 0
  const step = getNextStep({ day, doneIds, passed, savedCode, dueCards, isResting: isCurrent && isResting && aheadDay !== day.key })

  function reviewCards() {
    if (!isCurrent) onSelectDay(currentDay.number)
    setCardRequest((n) => n + 1)
    scrollToId('daily-review')
  }

  function openTest(task: RoadmapTask) {
    if (task.isWeekTest) {
      scrollToId('day-test')
      return
    }
    if (!task.lessonId) return
    setOpenTestIds((prev) => new Set(prev).add(task.lessonId ?? ''))
    scrollToId(`test-${task.lessonId}`)
  }

  function toggleTest(id: string) {
    const next = new Set(openTestIds)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setOpenTestIds(next)
  }
  // Week tests are keyed by the calendar date of their task (the first 10 characters of its id).
  const testDay = tasks.find((t) => t.isWeekTest)?.id.slice(0, 10) ?? null
  const dayMock = testDay ? getDayMockTest(testDay) : null
  const weekTestQuestions = testDay && !dayMock ? getWeekTestQuestions(week, testDay) : []
  const moduleTest = getModuleTest(day.track, week.id)
  const isModuleTestHere = moduleTest !== null && moduleTest.day === day.number
  const references = [...new Map(tasks.flatMap((t) => (t.reference ? [[t.reference.title, t.reference] as const] : []))).values()]

  // Slide direction follows the day number: a later day comes in from the right.
  const [lastNumber, setLastNumber] = useState(day.number)
  const [direction, setDirection] = useState(0)
  if (day.number !== lastNumber) {
    setDirection(day.number > lastNumber ? 1 : -1)
    setLastNumber(day.number)
  }

  return (
    <div data-course={day.track}>
      <div className="mb-3 flex min-h-10 items-center gap-1">
        {isDesktop ? (
          <p className="min-w-0 truncate text-sm text-muted-foreground">
            {tr(week.label)}
            {hasLessons && ` · ${tr(week.goal)}`}
          </p>
        ) : (
          <button
            type="button"
            onClick={() => setIsPickerOpen(true)}
            aria-haspopup="dialog"
            className="-ml-2 flex min-h-11 min-w-0 items-center gap-2 rounded-xl px-2 text-[17px] font-bold hover:bg-foreground/[0.05] transition-colors"
          >
            <span className="h-3 w-3 shrink-0 rounded-full bg-[var(--course)]" />
            <span className="truncate">{tr(courses.find((c) => c.id === day.track)?.title ?? 'Course')}</span>
            <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground" />
          </button>
        )}
        <div className="-mr-2 ml-auto flex shrink-0 items-center">
          {tools.map((id) => {
            const { label, icon: Icon } = TOOLS[id]
            return (
              <button
                key={id}
                type="button"
                onClick={() => (isDesktop ? onOpenTool(id) : scrollToId(`day-${id}`))}
                aria-label={tr(label)}
                className="flex h-11 items-center gap-2 rounded-xl px-3 text-sm text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground transition-colors"
              >
                <Icon className="h-[18px] w-[18px]" />
                <span className="hidden lg:inline">{tr(label)}</span>
              </button>
            )
          })}
        </div>
      </div>
      <Sheet isOpen={isPickerOpen} title={tr('Your courses')} onClose={closePicker}>
        <div className="overflow-y-auto overscroll-contain px-3 pb-[calc(env(safe-area-inset-bottom)+1rem)]">
          <CourseList
            courses={courses}
            activeId={day.track}
            doneIds={doneIds}
            onSelect={(id) => {
              closePicker()
              if (id !== day.track) onSelectTrack(id)
            }}
          />
        </div>
      </Sheet>

      <NextStepCard
        day={day}
        nextDay={getTrackDays(day.track)[day.number]}
        isCurrent={isCurrent}
        isDayDone={getDayState(day, doneIds) === 'done'}
        step={step}
        stages={getDayStages(day, doneIds, passed, savedCode, dueCards)}
        dueCards={dueCards}
        isLoading={!isAnswersReady && !isAnswersFailed}
        onOpenLesson={onOpenLesson}
        onOpenTest={openTest}
        onTick={(task) => onToggle(task.id, true)}
        onReviewCards={reviewCards}
        onStudyAhead={() => setAheadDay(day.key)}
        onBackToToday={() => onSelectDay(currentDay.number)}
      />
      <DayPath
        day={day}
        currentDay={currentDay}
        doneIds={doneIds}
        passed={passed}
        extra={pathExtra}
        isDesktop={isDesktop}
        onSelect={onSelectDay}
        onOpenTest={onOpenModuleTest}
      />
      <StudyTimeCard days={studyTimeDays} today={today} dueCards={allDueCards} streak={streak} isSignedIn={isSignedIn} onReviewCards={reviewCards} onRequestSignIn={onRequestSignIn} />

      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.div key={`${day.track}-${day.number}`} custom={direction} variants={slide} initial="enter" animate="center" exit="exit" className="max-w-4xl">
          <motion.div variants={section} className="mt-6 flex items-baseline justify-between gap-3">
            <h2 className="text-xl font-bold tracking-tight">{isCurrent ? tr('Today’s tasks') : tr('Tasks of Day {0}', day.number)}</h2>
            {tasks.length > 0 && <span className="shrink-0 text-sm tabular-nums text-muted-foreground">{tr('{0}/{1} done', done, tasks.length)}</span>}
          </motion.div>

          <motion.section variants={section} layout="position" className="mt-3">
            {tasks.length === 0 ? (
              <p className="text-sm text-muted-foreground">{tr('Rest day. Recharge.')}</p>
            ) : (
              <motion.ul variants={listContainer} className="rounded-2xl border border-border bg-card/40 px-4 divide-y divide-border/50">
                {tasks.map((task) => {
                  const testId = getTestId(task)
                  const isTestPassed = testId !== null && isLessonTestPassed(testId, passed)
                  return (
                    <TaskItem
                      key={task.id}
                      task={task}
                      isDone={doneIds.has(task.id)}
                      onToggle={onToggle}
                      showTheoryToggle={false}
                      isReviewScheduled={scheduledTaskIds.has(task.id)}
                      onToggleReview={isOwner && task.difficulty ? () => onToggleReview(task, scheduledTaskIds.has(task.id)) : undefined}
                      onOpenLesson={onOpenLesson}
                      isLocked={isOwner && isTaskLocked(task, passed)}
                      testMeta={testId ? (isTestPassed && canSaveAnswers ? tr('Quiz passed') : tr('Quiz · {0} questions', getConceptCount(LESSON_TESTS[testId].choice))) : undefined}
                      isTestPassed={isTestPassed && canSaveAnswers}
                      isTestOpen={testId !== null && openTestIds.has(testId)}
                      onToggleTest={testId ? () => toggleTest(testId) : undefined}
                      test={
                        testId === null ? undefined : !isAnswersReady && isAnswersFailed ? (
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/[0.06] px-4 py-3 text-sm">
                            <span>{tr('Could not load your saved answers. Check your connection, then try again.')}</span>
                            <button
                              type="button"
                              onClick={onRetryAnswers}
                              className="rounded-full bg-foreground px-3.5 py-1.5 text-xs font-semibold text-background hover:bg-foreground/85 transition-colors"
                            >
                              {tr('Try again')}
                            </button>
                          </div>
                        ) : !isAnswersReady ? (
                          <div className="mt-3 h-16 rounded-2xl bg-foreground/[0.04] animate-pulse" />
                        ) : (
                          <LessonTestCard
                            id={testId}
                            title={tr('Test: {0}', task.title)}
                            test={LESSON_TESTS[testId]}
                            canSave={canSaveAnswers}
                            passed={passed}
                            savedCode={savedCode}
                            isEmbedded
                            onSaveCode={onSaveCode}
                            onPassed={(itemId) => onTestPassed(testId, itemId)}
                          />
                        )
                      }
                    />
                  )
                })}
              </motion.ul>
            )}
            {!isSignedIn && (
              <button
                type="button"
                onClick={onRequestSignIn}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-border py-3 text-sm text-muted-foreground hover:text-foreground hover:border-foreground/40 hover:bg-foreground/[0.03] transition-colors"
              >
                <Lock className="h-4 w-4" /> {tr('Sign in to save progress, notes and answers')}
              </button>
            )}
          </motion.section>

          {dayMock && isAnswersReady && (
            <motion.section variants={section} layout="position" id="day-test" className="scroll-mt-20">
              <SectionTitle>{dayMock.mock.kind === 'month' ? tr('Month test') : tr('Week test')}</SectionTitle>
              <p className="mb-3 text-sm text-muted-foreground">
                {dayMock.mock.kind === 'month'
                  ? tr('A mock interview over the whole month: quiz, two coding tasks and four spoken answers. Start the timer and try it without opening the lessons.')
                  : tr('A short mock interview: a quiz on this week’s lessons, one new coding task and two questions to answer out loud. Easier than the month test.')}
              </p>
              <LessonTestCard
                id={dayMock.id}
                title={tr(dayMock.mock.title)}
                test={dayMock.test}
                quizSize={dayMock.mock.quizSize}
                minutes={dayMock.mock.minutes}
                canSave={canSaveAnswers}
                passed={passed}
                savedCode={savedCode}
                isOpenByDefault={!testDay || !isWeekTestPassed(testDay, passed)}
                onSaveCode={onSaveCode}
                onPassed={(itemId) => onTestPassed(dayMock.id, itemId)}
              />
            </motion.section>
          )}

          {testDay && weekTestQuestions.length > 0 && isAnswersReady && (
            <motion.section variants={section} layout="position" id="day-test" className="scroll-mt-20">
              <SectionTitle>{tr('Week test')}</SectionTitle>
              <div className="rounded-2xl border border-violet-500/30 bg-violet-500/[0.04] p-4">
                <p className="flex items-center gap-2 font-semibold">
                  {isWeekTestPassed(testDay, passed) ? (
                    <CircleCheck className="h-5 w-5 text-emerald-500" />
                  ) : (
                    <CalendarCheck className="h-5 w-5 text-violet-500" />
                  )}
                  {tr('{0} mixed questions from {1} so far', Math.min(WEEK_TEST_SIZE, getConceptCount(weekTestQuestions)), tr(week.label))}
                </p>
                <p className="mt-1 mb-4 text-sm text-muted-foreground">
                  {tr('New questions are drawn at random on every attempt. Try it without opening the lessons. That is how memory gets stronger.')}
                </p>
                <ChoiceTest
                  questions={weekTestQuestions}
                  sampleSize={WEEK_TEST_SIZE}
                  isPassed={isWeekTestPassed(testDay, passed)}
                  onPass={() => {
                    if (canSaveAnswers) onTestPassed(WEEK_TEST_LESSON, testDay)
                  }}
                  savedState={savedCode.get(`${WEEK_TEST_LESSON}:${testDay}:choice-state`)}
                  onSaveState={canSaveAnswers ? (state) => onSaveCode(`${WEEK_TEST_LESSON}:${testDay}:choice-state`, state) : undefined}
                />
              </div>
            </motion.section>
          )}

          {moduleTest && isModuleTestHere && isAnswersReady && (
            <motion.section variants={section} layout="position" id="module-test" className="scroll-mt-32">
              <SectionTitle>{tr('Module test')}</SectionTitle>
              <div className="rounded-2xl border border-violet-500/30 bg-violet-500/[0.04] p-4">
                <p className="flex items-center gap-2 font-semibold">
                  {isModuleTestPassed(moduleTest, passed) ? <CircleCheck className="h-5 w-5 shrink-0 text-emerald-500" /> : <CalendarCheck className="h-5 w-5 shrink-0 text-violet-500" />}
                  {tr('{0} mixed questions from {1} lessons', Math.min(MODULE_TEST_SIZE, getConceptCount(moduleTest.questions)), moduleTest.lessonCount)}
                </p>
                <p className="mt-1 mb-4 text-sm text-muted-foreground">
                  {tr('Try it without opening the lessons. New questions are drawn on every attempt. It does not lock anything; mistakes go to your flashcards and weak spots.')}
                </p>
                <ChoiceTest
                  key={moduleTest.id}
                  questions={moduleTest.questions}
                  sampleSize={MODULE_TEST_SIZE}
                  keyOf={getMixedKey}
                  isPassed={isModuleTestPassed(moduleTest, passed)}
                  onPass={() => {
                    if (canSaveAnswers) onTestPassed(moduleTest.id, 'test:choice')
                  }}
                  savedState={savedCode.get(`${moduleTest.id}:test:choice-state`)}
                  onSaveState={canSaveAnswers ? (state) => onSaveCode(`${moduleTest.id}:test:choice-state`, state) : undefined}
                />
              </div>
            </motion.section>
          )}

          {isCurrent && hasFlashcards && (
            <motion.section variants={section} layout="position" id="daily-review" className="scroll-mt-20">
              <SectionTitle>{tr('Daily review')}</SectionTitle>
              <FlashcardSession today={today} startRequest={cardRequest} />
            </motion.section>
          )}

          {isOwner && dueReviews.length > 0 && (
            <motion.section variants={section} layout="position">
              <SectionTitle>{tr('Review · {0}', dueReviews.length)}</SectionTitle>
              <ReviewList reviews={dueReviews} today={today} isBusy={isReviewBusy} onComplete={onCompleteReview} />
            </motion.section>
          )}

          {references.length > 0 && (
            <motion.section variants={section} layout="position">
              <SectionTitle>{tr('Theory')}</SectionTitle>
              <div className="flex flex-col gap-3">
                {references.map((ref, i) => (
                  <TheoryCard key={ref.title} reference={ref} isOpenByDefault={i === 0} />
                ))}
              </div>
            </motion.section>
          )}

          {!isDesktop && hasNotes && isSignedIn && (
            <>
              <motion.section variants={section} layout="position" id="day-notes" className="scroll-mt-20">
                <SectionTitle>{tr('Notes')}</SectionTitle>
                <AnimatePresence mode="wait" initial={false}>
                  {isNotesReady ? (
                    <motion.div key="notes" {...appear()}>
                      <DayNotes day={day.key} notes={dayNotes} suggestedTopics={suggestedTopics} />
                    </motion.div>
                  ) : (
                    <motion.div key="skeleton" exit={{ opacity: 0 }} className="h-24 rounded-2xl bg-foreground/[0.04] animate-pulse" />
                  )}
                </AnimatePresence>
              </motion.section>
              <motion.section variants={section} layout="position" id="day-resources" className="scroll-mt-20">
                <SectionTitle>{tr('Resources')}</SectionTitle>
                <ResourceList day={day.key} resources={dayResources} />
              </motion.section>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
