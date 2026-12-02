import { useMemo, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Check, Target } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CourseMap } from '@/components/roadmap/CourseMap'
import { useReviewDeck } from '@/components/learn/ReviewDeckContext'
import { ProgressBar } from '@/components/roadmap/ProgressBar'
import { WeakSpots } from '@/components/roadmap/WeakSpots'
import { countIdeas, getWeakGroups } from '@/lib/weakSpots'
import type { Course } from '@/data/courses'
import { FOCUS_KINDS, FOCUS_LABELS, MAIN_TRACK, getCurrentDay, getDayState, getTrackModules, getTrackPercent, type FocusKind } from '@/data/roadmap/studyDays'
import type { CourseMode } from '@/hooks/useSavedView'

const MODES: Array<{ id: CourseMode; label: string }> = [
  { id: 'map', label: 'Days' },
  { id: 'topics', label: 'Topics' },
  { id: 'schedule', label: 'Progress' },
  { id: 'weak', label: 'Weak spots' },
]

interface CoursesViewProps {
  courses: Course[]
  // Private courses are still loading.
  isLoading: boolean
  openId: string | null
  // The course on the Study tab.
  activeId: string
  // Study day open on the Study tab.
  selectedDay: number
  mode: CourseMode
  doneIds: Set<string>
  onOpen: (id: string | null) => void
  onChangeMode: (mode: CourseMode) => void
  onOpenWeak: (id: string) => void
  // null = the course's current day.
  onStudy: (id: string, day: number | null) => void
  passed: Set<string>
  onOpenTest: (id: string, day: number) => void
  savedCode: Map<string, string>
  // The saved answers have loaded.
  isAnswersReady: boolean
  onOpenLesson: (lessonId: string, anchor?: string) => void
  // Big Tech topics being studied (empty = all of them).
  focus: FocusKind[]
  onChangeFocus: (kinds: FocusKind[]) => void
  // Big Tech's other two pages.
  topics: ReactNode
  schedule: ReactNode
}

const chip = (isOn: boolean) =>
  cn(
    'rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors',
    isOn ? 'border-foreground bg-foreground text-background' : 'border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground'
  )

// Study only some topics of Big Tech; the days, the map and the percentage follow the choice.
function FocusPicker({ focus, onChange }: { focus: FocusKind[]; onChange: (kinds: FocusKind[]) => void }) {
  const toggle = (kind: FocusKind) => onChange(focus.includes(kind) ? focus.filter((k) => k !== kind) : FOCUS_KINDS.filter((k) => k === kind || focus.includes(k)))
  return (
    <section className="mt-5">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Study only</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        <button type="button" aria-pressed={focus.length === 0} onClick={() => onChange([])} className={chip(focus.length === 0)}>
          Everything
        </button>
        {FOCUS_KINDS.map((kind) => (
          <button key={kind} type="button" aria-pressed={focus.includes(kind)} onClick={() => toggle(kind)} className={chip(focus.includes(kind))}>
            {FOCUS_LABELS[kind]}
          </button>
        ))}
      </div>
      {focus.length > 0 && (
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          Only days with these topics, and on them only these tasks and the reviews. Week tests are hidden. Your progress is kept.
        </p>
      )}
    </section>
  )
}

export function CoursesView({ courses, isLoading, openId, activeId, selectedDay, mode, doneIds, onOpen, onChangeMode, onOpenWeak, onStudy, passed, onOpenTest, savedCode, isAnswersReady, onOpenLesson, focus, onChangeFocus, topics, schedule }: CoursesViewProps) {
  const reviewDeck = useReviewDeck()
  const deck = reviewDeck?.deck
  const isWeakReady = isAnswersReady && Boolean(reviewDeck?.isReady)
  const weakByCourse = useMemo(
    () => new Map(courses.map((c) => [c.id, isWeakReady ? getWeakGroups(c.days, savedCode, deck ?? {}) : []])),
    [courses, isWeakReady, savedCode, deck]
  )
  const open = openId ? courses.find((c) => c.id === openId) : undefined
  if (openId && !open && isLoading) return <div className="h-64 rounded-2xl bg-foreground/[0.04] animate-pulse" />

  if (open) {
    const current = getCurrentDay(doneIds, open.days)
    const shown = open.id === activeId ? (open.days.find((d) => d.number === selectedDay) ?? current) : current
    const percent = getTrackPercent(open.id, doneIds)
    const isMain = open.id === MAIN_TRACK
    const page = isMain || mode === 'weak' ? mode : 'map'
    const modes = isMain ? MODES : MODES.filter((m) => m.id === 'map' || m.id === 'weak')
    const weak = weakByCourse.get(open.id) ?? []
    return (
      <div>
        <button
          type="button"
          onClick={() => onOpen(null)}
          className="-ml-2 flex items-center gap-1.5 rounded-full px-2 py-1 text-sm text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> All courses
        </button>
        <div className="mt-3 flex items-start gap-3">
          <open.icon className="mt-1 h-7 w-7 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-2xl font-bold leading-tight">{open.title}</h1>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{open.about}</p>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <ProgressBar percent={percent} />
          <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
            {percent}% · {open.days.length} days
          </span>
        </div>
        <button
          type="button"
          onClick={() => onStudy(open.id, null)}
          className="mt-4 flex w-full items-center gap-3 rounded-2xl bg-foreground px-4 py-3 text-left text-background hover:bg-foreground/85 transition-colors"
        >
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold">Continue: Day {current.number}</span>
            <span className="block truncate text-xs opacity-70">{current.title}</span>
          </span>
          <ArrowRight className="h-5 w-5 shrink-0" />
        </button>
        {isMain && <FocusPicker focus={focus} onChange={onChangeFocus} />}
          <div role="tablist" aria-label="Course pages" className={cn('mt-6 grid gap-1 rounded-2xl bg-foreground/[0.05] p-1', isMain ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2')}>
            {modes.map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={page === m.id}
                onClick={() => onChangeMode(m.id)}
                className={cn('rounded-xl px-3 py-2 text-sm font-semibold transition-colors', page === m.id ? 'bg-background shadow-sm ring-1 ring-border' : 'text-muted-foreground hover:bg-foreground/[0.05]')}
              >
                {m.label}
                {m.id === 'weak' && weak.length > 0 && <span className="ml-1.5 font-mono text-xs text-amber-600 dark:text-amber-400">{countIdeas(weak)}</span>}
              </button>
            ))}
          </div>
        <div className="mt-5">
          {page === 'topics' ? (
            topics
          ) : page === 'schedule' ? (
            schedule
          ) : page === 'weak' ? (
            isWeakReady ? (
              <WeakSpots key={open.id} groups={weak} onOpenLesson={onOpenLesson} />
            ) : (
              <div className="h-40 rounded-2xl bg-foreground/[0.04] animate-pulse" />
            )
          ) : (
            <div className="-mx-3">
              <CourseMap key={open.id} selectedDay={shown} currentDay={current} doneIds={doneIds} isSelectionShown={false} onSelect={(day) => onStudy(open.id, day)} passed={passed} onOpenTest={(day) => onOpenTest(open.id, day)} />
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Courses</h1>
      <p className="mt-1 text-sm text-muted-foreground">Pick a course and continue where you stopped.</p>
      <ul className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-2">
        {courses.map((course) => {
          const current = getCurrentDay(doneIds, course.days)
          const percent = getTrackPercent(course.id, doneIds)
          const doneDays = course.days.filter((d) => getDayState(d, doneIds) === 'done').length
          const isComplete = doneDays === course.days.length
          const modules = getTrackModules(course.id).length
          const weakCount = countIdeas(weakByCourse.get(course.id) ?? [])
          return (
            <li key={course.id} className={cn('flex min-w-0 flex-col rounded-2xl border p-4', course.id === activeId ? 'border-emerald-500/40 bg-emerald-500/[0.04]' : 'border-border bg-card/40')}>
              <button type="button" onClick={() => onOpen(course.id)} className="-m-2 flex flex-1 flex-col rounded-xl p-2 text-left hover:bg-foreground/[0.04] transition-colors">
                <span className="flex items-center gap-3">
                  <course.icon className="h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg font-bold leading-tight">{course.title}</span>
                    <span className="block text-xs text-muted-foreground">
                      {modules} {course.id === MAIN_TRACK ? 'weeks' : modules === 1 ? 'module' : 'modules'} · {doneDays}/{course.days.length} days
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-sm font-semibold tabular-nums">{percent}%</span>
                </span>
                <ProgressBar percent={percent} className="mt-3" />
                <span className="mt-3 line-clamp-2 text-sm leading-snug text-muted-foreground">{course.about}</span>
              </button>
              <button
                type="button"
                onClick={() => onStudy(course.id, null)}
                className="mt-4 flex items-center gap-2 rounded-xl bg-foreground/[0.06] px-3 py-2.5 text-left text-sm hover:bg-foreground/[0.12] transition-colors"
              >
                {isComplete ? <Check className="h-4 w-4 shrink-0 text-emerald-500" /> : <ArrowRight className="h-4 w-4 shrink-0" />}
                <span className="min-w-0 flex-1 truncate">
                  <span className="font-semibold">{isComplete ? 'Done' : `Day ${current.number}`}</span>
                  <span className="text-muted-foreground"> · {current.title}</span>
                </span>
              </button>
              {weakCount > 0 && (
                <button
                  type="button"
                  onClick={() => onOpenWeak(course.id)}
                  className="mt-2 flex items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-amber-700 hover:bg-amber-500/10 dark:text-amber-300 transition-colors"
                >
                  <Target className="h-4 w-4 shrink-0" /> {weakCount} weak {weakCount === 1 ? 'spot' : 'spots'}
                </button>
              )}
            </li>
          )
        })}
        {isLoading && <li className="h-48 rounded-2xl bg-foreground/[0.04] animate-pulse" />}
      </ul>
    </div>
  )
}
