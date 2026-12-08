import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarCheck, CircleCheck, Lock, Search, Timer } from 'lucide-react'
import { ChoiceTest } from '@/components/learn/ChoiceTest'
import { FlashcardSession } from '@/components/learn/FlashcardSession'
import { useReviewDeck } from '@/components/learn/ReviewDeckContext'
import { LessonTestCard } from '@/components/learn/LessonTestCard'
import { LESSON_BY_ID, LESSON_TESTS, getConceptCount, isLessonTestPassed } from '@/data/lessons'
import { WEEK_TEST_LESSON, WEEK_TEST_SIZE, getDayMockTest, getTestedLessonIds, getWeekTestQuestions, isTaskLocked, isWeekTestPassed } from '@/lib/testGate'
import { DayNotes } from '@/components/roadmap/DayNotes'
import { ResourceList } from '@/components/roadmap/ResourceList'
import { TaskItem } from '@/components/roadmap/TaskItem'
import { TheoryCard } from '@/components/roadmap/TheoryCard'
import { ReviewList } from '@/components/roadmap/ReviewList'
import type { RoadmapReview } from '@/hooks/useRoadmapReviews'
import { formatMinutes } from '@/hooks/useStudySessions'
import type { Course } from '@/data/courses'
import type { RoadmapTask } from '@/data/roadmap/types'
import { MODULE_TEST_SIZE, getMixedKey, getModuleTest, isModuleTestPassed } from '@/lib/moduleTests'
import { CourseMapSheet } from '@/components/roadmap/CourseMapSheet'
import type { RoadmapNote } from '@/hooks/useRoadmapNotes'
import type { NoteTopic } from '@/data/roadmap/topics'
import type { RoadmapResource } from '@/hooks/useRoadmapResources'
import { formatStudyTime, isPlanTrack, type StudyDay } from '@/data/roadmap/studyDays'
import { cn } from '@/lib/utils'
import { appear, listContainer, section, slide } from '@/lib/motion'
import { tr } from '@/lib/i18n'

interface TodayViewProps {
  day: StudyDay
  // The first day with work left: flashcards and due reviews show there.
  currentDay: StudyDay
  // The courses the learner can switch between.
  courses: Course[]
  onOpenSearch: () => void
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
  focusMinutes: number
  onOpenLesson: (task: RoadmapTask) => void
  // On desktop the week list and the notes/resources live in side columns.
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

function SectionTitle({ children }: { children: string }) {
  return <h3 className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground mb-2 mt-8">{children}</h3>
}

export function TodayView({
  day,
  currentDay,
  courses,
  onOpenSearch,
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
  focusMinutes,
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
  const testedLessonIds = getTestedLessonIds(tasks)
  const passedTests = testedLessonIds.filter((id) => isLessonTestPassed(id, passed)).length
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
    <div>
      <button
        type="button"
        onClick={onOpenSearch}
        className="mb-4 flex w-full items-center gap-2.5 rounded-2xl border border-border px-4 py-3 text-left text-sm text-muted-foreground hover:border-foreground/40 hover:bg-foreground/[0.03] transition-colors"
      >
        <Search className="h-4 w-4 shrink-0" />
        <span className="min-w-0 flex-1 truncate">{courses.length > 1 ? tr('Search all {0} courses…', courses.length) : tr('Search every day…')}</span>
      </button>
      {!isDesktop && courses.length > 1 && (
        <div role="tablist" aria-label={tr('Course')} className="mb-4 grid grid-cols-2 gap-1 rounded-2xl bg-foreground/[0.05] p-1 sm:grid-cols-4">
          {courses.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={t.id === day.track}
              onClick={() => t.id !== day.track && onSelectTrack(t.id)}
              className={cn(
                'flex min-w-0 items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-sm font-semibold transition-colors',
                t.id === day.track ? 'bg-background shadow-sm ring-1 ring-border' : 'text-muted-foreground hover:bg-foreground/[0.05]'
              )}
            >
              <t.icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{tr(t.title)}</span>
            </button>
          ))}
        </div>
      )}
      {!isDesktop && <CourseMapSheet day={day} currentDay={currentDay} doneIds={doneIds} onSelect={onSelectDay} passed={passed} onOpenTest={onOpenModuleTest} />}

      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.div key={`${day.track}-${day.number}`} custom={direction} variants={slide} initial="enter" animate="center" exit="exit">
          <motion.div variants={section} className={cn('flex items-end justify-between gap-3', !isDesktop && 'mt-5')}>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                {tr(week.label)} · {formatStudyTime(day.minutes)}
                {isCurrent ? ` · ${tr('Today')}` : ''}
              </p>
              <h2 className="font-display font-bold text-2xl leading-tight">{tr('Day')}{' '}{day.number}</h2>
            </div>
            {!isCurrent && (
              <button
                type="button"
                onClick={() => onSelectDay(currentDay.number)}
                className="shrink-0 rounded-full border border-border px-3 py-1.5 text-xs font-semibold hover:border-foreground/40 hover:bg-foreground/[0.06] transition-colors"
              >
                {tr('Today')}
              </button>
            )}
          </motion.div>
          <motion.p variants={section} className="mt-1 text-base font-semibold leading-snug">
            {tr(day.title)}
          </motion.p>
          <motion.p variants={section} className="mt-1 text-sm text-muted-foreground">
            {tr(week.goal)}
          </motion.p>
          {focusMinutes > 0 && (
            <motion.p variants={section} className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <Timer className="h-3.5 w-3.5" /> {tr('Focused')}{' '}{formatMinutes(focusMinutes)}
            </motion.p>
          )}

          {isCurrent && hasFlashcards && (
            <motion.section variants={section} layout="position">
              <SectionTitle>{tr('Daily review')}</SectionTitle>
              <FlashcardSession today={today} />
            </motion.section>
          )}

          {isOwner && dueReviews.length > 0 && (
            <motion.section variants={section} layout="position">
              <SectionTitle>{tr('Review · {0}', dueReviews.length)}</SectionTitle>
              <ReviewList reviews={dueReviews} today={today} isBusy={isReviewBusy} onComplete={onCompleteReview} />
            </motion.section>
          )}

          <motion.section variants={section} layout="position">
            <SectionTitle>{tasks.length === 0 ? tr('Tasks') : tr('Tasks · {0}/{1}', done, tasks.length)}</SectionTitle>
            {tasks.length === 0 ? (
              <p className="text-sm text-muted-foreground">{tr('Rest day. Recharge.')}</p>
            ) : (
              <motion.ul variants={listContainer} className="rounded-2xl border border-border bg-card/40 px-4 divide-y divide-border/50">
                {tasks.map((task) => (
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
                  />
                ))}
              </motion.ul>
            )}
          </motion.section>

          {testedLessonIds.length > 0 && (
            <motion.section variants={section} layout="position" id="day-test" className="scroll-mt-20">
              <SectionTitle>{tr('Day test · {0}', canSaveAnswers ? tr('{0}/{1} passed', passedTests, testedLessonIds.length) : `${testedLessonIds.length}`)}</SectionTitle>
              <p className="mb-3 text-sm text-muted-foreground">
                {tr('Study the lessons first, then test yourself here. A lesson can be ticked only after its test is passed.')}
              </p>
              {!canSaveAnswers && (
                <button
                  type="button"
                  onClick={onRequestSignIn}
                  className="mb-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-border py-3 text-sm text-muted-foreground hover:text-foreground hover:border-foreground/40 hover:bg-foreground/[0.03] transition-colors"
                >
                  <Lock className="h-4 w-4" /> {tr('Sign in with Google to save your answers')}
                </button>
              )}
              {!isAnswersReady && isAnswersFailed ? (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/[0.06] px-4 py-3 text-sm">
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
                <div className="h-16 rounded-2xl bg-foreground/[0.04] animate-pulse" />
              ) : (
              <div className="flex flex-col gap-3">
                {testedLessonIds.map((id, i) => {
                  const lesson = LESSON_BY_ID.get(id)
                  if (!lesson) return null
                  return (
                    <LessonTestCard
                      key={id}
                      id={id}
                      title={tr('Test: {0}', lesson.title)}
                      test={LESSON_TESTS[id]}
                      canSave={canSaveAnswers}
                      passed={passed}
                      savedCode={savedCode}
                      isOpenByDefault={i === 0 && !isLessonTestPassed(id, passed)}
                      onSaveCode={onSaveCode}
                      onPassed={(itemId) => onTestPassed(id, itemId)}
                    />
                  )
                })}
              </div>
              )}
            </motion.section>
          )}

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
                  {tr('New questions are drawn at random on every attempt. Try it without opening the lessons — that is how memory gets stronger.')}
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

          {isDesktop || !hasNotes ? null : isSignedIn ? (
            <>
              <motion.section variants={section} layout="position">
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
              <motion.section variants={section} layout="position">
                <SectionTitle>{tr('Resources')}</SectionTitle>
                <ResourceList day={day.key} resources={dayResources} />
              </motion.section>
            </>
          ) : (
            <motion.button
              variants={section}
              type="button"
              onClick={onRequestSignIn}
              className="mt-8 w-full flex items-center justify-center gap-2 rounded-2xl border border-dashed border-border py-4 text-sm text-muted-foreground hover:text-foreground hover:border-foreground/40 hover:bg-foreground/[0.03] transition-colors"
            >
              <Lock className="h-4 w-4" /> {tr('Sign in to tick tasks, write notes and attach files')}
            </motion.button>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
