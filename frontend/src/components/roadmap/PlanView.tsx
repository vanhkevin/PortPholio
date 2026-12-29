import { motion } from 'framer-motion'
import { CourseView } from '@/components/roadmap/CourseView'
import { format, parseISO, startOfWeek } from 'date-fns'
import { formatMinutes, type StudySession } from '@/hooks/useStudySessions'
import { ActivityHeatmap } from '@/components/roadmap/ActivityHeatmap'
import { ProgressBar } from '@/components/roadmap/ProgressBar'
import { TaskItem } from '@/components/roadmap/TaskItem'
import { WeekCard } from '@/components/roadmap/WeekCard'
import { PHASES, TARGETS, WEEKS } from '@/data/roadmap/plan'
import { getPhaseTasks, getProgress, toPercent } from '@/lib/roadmapStats'
import { STUDY_DAYS, STUDY_DAY_COUNT, formatDayRange, getWeekDays, type StudyDay } from '@/data/roadmap/studyDays'
import { EASE_OUT } from '@/lib/motion'
import { tr } from '@/lib/i18n'

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.45, ease: EASE_OUT },
} as const

interface PlanViewProps {
  doneIds: Set<string>
  today: string
  onToggle: (taskId: string, isDone: boolean) => void
  onOpenDay: (day: StudyDay) => void
  currentDay: StudyDay
  sessions: StudySession[]
  passed: Set<string>
  savedCode: Map<string, string>
  onOpenLesson: (lessonId: string, anchor?: string) => void
  // One course as a roadmap (topics only); missing = every course as one map.
  courseId?: string
  // Everything to learn by topic, or progress week by week.
  mode: 'topics' | 'schedule'
}

function SectionLabel({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="pb-3 mb-4 border-b border-border">
      <p className="text-[10px] font-mono text-muted-foreground mb-1.5 tracking-widest">{eyebrow}</p>
      <h2 className="font-display font-bold uppercase leading-none tracking-tight text-2xl md:text-4xl">{title}</h2>
    </div>
  )
}

export function PlanView({ doneIds, today, onToggle, onOpenDay, currentDay, sessions, passed, savedCode, onOpenLesson, mode, courseId }: PlanViewProps) {
  const weekStart = format(startOfWeek(parseISO(today), { weekStartsOn: 1 }), 'yyyy-MM-dd')
  const totalMinutes = sessions.reduce((sum, s) => sum + s.minutes, 0)
  const weekMinutes = sessions.filter((s) => s.day >= weekStart && s.day <= today).reduce((sum, s) => sum + s.minutes, 0)
  const studyStats = [
    { label: tr('Total focus'), value: formatMinutes(totalMinutes) },
    { label: tr('This week'), value: formatMinutes(weekMinutes) },
    { label: tr('Sessions'), value: String(sessions.length) },
  ]

  return (
    <div>
      {mode === 'topics' ? (
        <CourseView courseId={courseId} currentDay={currentDay} passed={passed} savedCode={savedCode} onOpenLesson={onOpenLesson} onOpenDay={onOpenDay} />
      ) : (
        <>
          <motion.section {...reveal} className="mb-10 grid grid-cols-3 divide-x divide-border rounded-2xl border border-border">
            {studyStats.map((stat) => (
              <div key={stat.label} className="px-3 py-4 text-center">
                <p className="font-display text-xl font-bold md:text-2xl">{stat.value}</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{tr(stat.label)}</p>
              </div>
            ))}
          </motion.section>

          <motion.section {...reveal}>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground mb-3">{tr('Days completed')}</p>
            <ActivityHeatmap doneIds={doneIds} currentDay={currentDay} />
          </motion.section>

          <motion.section {...reveal} className="mt-12">
            <SectionLabel eyebrow={tr('GOAL · {0} DAYS', STUDY_DAY_COUNT)} title={tr('Targets')} />
            <ul className="divide-y divide-border/50">
              {TARGETS.map((t) => (
                <TaskItem key={t.id} task={t} isDone={doneIds.has(t.id)} onToggle={onToggle} />
              ))}
            </ul>
          </motion.section>

          {PHASES.map((phase) => {
            const percent = toPercent(getProgress(getPhaseTasks(phase.id), doneIds))
            const phaseDays = STUDY_DAYS.filter((d) => d.week.phaseId === phase.id)
            const range = phaseDays.length > 0 ? formatDayRange(phaseDays[0].number, phaseDays[phaseDays.length - 1].number) : ''
            return (
              <motion.section key={phase.id} {...reveal} className="mt-14">
                <SectionLabel
                  eyebrow={`${phase.label ? tr(phase.label) : tr('PHASE {0}', phase.number)} · ${range.toUpperCase()}`}
                  title={tr(phase.title)}
                />
                <p className="text-sm text-muted-foreground">{tr(phase.goal)}</p>
                <div className="flex items-center gap-3 mt-3 mb-2">
                  <ProgressBar percent={percent} />
                  <span className="text-[11px] font-mono text-muted-foreground w-10 text-right">{percent}%</span>
                </div>

                <div className="border-t border-border">
                  {WEEKS.filter((w) => w.phaseId === phase.id && getWeekDays(w).length > 0).map((week) => (
                    <WeekCard key={week.id} week={week} doneIds={doneIds} currentDay={currentDay} onToggle={onToggle} onOpenDay={onOpenDay} />
                  ))}
                </div>

                <p className="text-[11px] uppercase tracking-widest text-muted-foreground mt-6 mb-1">{tr('Self-check: I can…')}</p>
                <ul className="divide-y divide-border/40">
                  {phase.selfCheck.map((t) => (
                    <TaskItem key={t.id} task={t} isDone={doneIds.has(t.id)} onToggle={onToggle} />
                  ))}
                </ul>
              </motion.section>
            )
          })}
        </>
      )}
    </div>
  )
}
