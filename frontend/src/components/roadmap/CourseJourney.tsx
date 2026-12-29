import { Check, ChevronDown, ChevronRight, Flag, Play, Ticket } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { tr } from '@/lib/i18n'
import type { GraphItem } from '@/components/roadmap/CourseGraph'
import type { RoadmapModule, RoadmapPart } from '@/components/roadmap/CourseRoadmap'

const ROW = 96
const HEX = 60
// Left edge of each hexagon: the path winds to the right and back.
const OFFSETS = [0, 26, 52, 26]
const TRACK = Math.max(...OFFSETS) + HEX
const HEX_SHAPE = 'polygon(50% 0, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)'

const offsetOf = (index: number) => OFFSETS[index % OFFSETS.length]

export interface JourneyTicket {
  id: string
  title: string
  detail: string
  isSolved: boolean
  onOpen: () => void
}

interface CourseJourneyProps {
  parts: RoadmapPart[]
  // The item of the next lesson to learn.
  nextId?: string
  // Practice tickets of the course's lessons.
  tickets: JourneyTicket[]
}

// A course studied step by step: one winding path of lessons per module.
export function CourseJourney({ parts, nextId, tickets }: CourseJourneyProps) {
  // In a course of several parts, each part is one path: its modules are only months of the plan.
  const modules = parts.length > 1 ? parts.map((part) => ({ title: part.title, items: part.modules.flatMap((m) => m.items) })) : (parts[0]?.modules ?? [])
  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {tickets.length > 0 && <TicketDesk tickets={tickets} />}
      {modules.map((module, i) => (
        <JourneyModule key={module.title} number={i + 1} module={module} nextId={nextId} />
      ))}
      <p className="flex justify-center">
        <span className="flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground">
          <Flag className="h-3.5 w-3.5" /> {tr('Course complete')}
        </span>
      </p>
    </div>
  )
}

// The tickets on top of the path: practice that can be started from here, without opening the lesson first.
function TicketDesk({ tickets }: { tickets: JourneyTicket[] }) {
  return (
    <section className="rounded-3xl border border-border bg-card/40 p-4 sm:p-6">
      <h3 className="flex items-center gap-2 font-display text-lg font-bold leading-snug">
        <Ticket className="h-5 w-5 shrink-0" /> {tr('Security desk')}
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">{tr('You are the only security person at a small company. Look into what people report, act, and close the ticket. Read the lesson first if the topic is new.')}</p>
      <ul className="mt-3 divide-y divide-border/60">
        {tickets.map((ticket) => (
          <li key={ticket.id}>
            <button type="button" onClick={ticket.onOpen} className="group flex w-full items-center gap-3 py-3 text-left">
              <span className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-full', ticket.isSolved ? 'bg-emerald-500 text-white' : 'bg-foreground/[0.06] text-muted-foreground')}>
                {ticket.isSolved ? <Check className="h-4 w-4" strokeWidth={3} aria-label={tr('Solved')} /> : <Ticket className="h-4 w-4" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-semibold leading-snug group-hover:underline group-hover:decoration-foreground/30 group-hover:underline-offset-4">{ticket.title}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">{ticket.detail}</span>
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

interface JourneyModuleProps {
  number: number
  module: RoadmapModule
  nextId?: string
}

function JourneyModule({ number, module, nextId }: JourneyModuleProps) {
  const [isPlannedOpen, setIsPlannedOpen] = useState(false)
  const lessons = module.items.filter((item) => item.status !== 'planned')
  const planned = module.items.filter((item) => item.status === 'planned')
  const done = lessons.filter((item) => item.status === 'done').length
  return (
    <section className={cn('rounded-3xl border border-border p-4 sm:p-6', lessons.length > 0 ? 'bg-card/40' : 'border-dashed')}>
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{tr('Module {0}', number)}</p>
          <h3 className="mt-0.5 font-display text-lg font-bold leading-snug">{module.title}</h3>
        </div>
        {lessons.length > 0 && <span className="shrink-0 rounded-full bg-foreground/[0.06] px-2.5 py-1 font-mono text-[11px] tabular-nums text-muted-foreground">{tr('{0}/{1} lessons', done, lessons.length)}</span>}
      </header>

      {lessons.length > 0 && (
        <div className="relative mt-5">
          <svg width={TRACK} height={lessons.length * ROW} className="absolute left-0 top-0" fill="none" aria-hidden="true">
            {lessons.slice(1).map((item, i) => {
              const from = offsetOf(i) + HEX / 2
              const to = offsetOf(i + 1) + HEX / 2
              const y = i * ROW + ROW / 2
              const isWalked = lessons[i].status === 'done'
              return (
                <path
                  key={item.id}
                  d={`M${from} ${y} C${from} ${y + ROW / 2} ${to} ${y + ROW / 2} ${to} ${y + ROW}`}
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeDasharray={isWalked ? undefined : '1 9'}
                  className={isWalked ? 'stroke-emerald-500' : 'stroke-foreground/30'}
                />
              )
            })}
          </svg>
          <ol className="relative">
            {lessons.map((item, i) => (
              <JourneyLesson key={item.id} item={item} index={i} isNext={item.id === nextId} />
            ))}
          </ol>
        </div>
      )}

      {planned.length > 0 && (
        <div className="mt-4">
          <button type="button" aria-expanded={isPlannedOpen} onClick={() => setIsPlannedOpen(!isPlannedOpen)} className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
            <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', !isPlannedOpen && '-rotate-90')} /> {tr('{0} more coming later', planned.length)}
          </button>
          {isPlannedOpen && (
            <ul className="mt-2 divide-y divide-border/60">
              {planned.map((item) => (
                <li key={item.id}>
                  <button type="button" disabled={!item.onOpen} onClick={item.onOpen} className="flex w-full items-baseline justify-between gap-3 py-2 text-left text-sm text-muted-foreground transition-colors enabled:hover:text-foreground">
                    <span>{item.title}</span>
                    <span className="shrink-0 text-[11px]">{item.detail}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  )
}

function JourneyLesson({ item, index, isNext }: { item: GraphItem; index: number; isNext: boolean }) {
  const isDone = item.status === 'done'
  const percent = item.progress ? Math.round((item.progress[0] / item.progress[1]) * 100) : 0
  return (
    <li style={{ height: ROW }}>
      <button type="button" onClick={item.onOpen} aria-current={isNext ? 'step' : undefined} className="group flex h-full w-full items-center text-left">
        <span className="shrink-0" style={{ width: TRACK, paddingLeft: offsetOf(index) }}>
          <span
            className={cn(
              'flex items-center justify-center p-[3px] transition-transform group-hover:scale-105',
              isDone ? 'bg-emerald-500' : isNext ? 'bg-foreground' : item.status === 'started' ? 'bg-emerald-500' : 'bg-neutral-300 dark:bg-neutral-700'
            )}
            style={{ width: HEX, height: HEX, clipPath: HEX_SHAPE }}
          >
            <span
              className={cn('flex h-full w-full items-center justify-center font-mono text-base font-bold', isDone ? 'bg-emerald-500 text-white' : isNext ? 'bg-foreground text-background' : 'bg-background text-muted-foreground')}
              style={{ clipPath: HEX_SHAPE }}
            >
              {isDone ? <Check className="h-6 w-6" strokeWidth={3} /> : isNext ? <Play className="h-5 w-5 fill-current" /> : index + 1}
            </span>
          </span>
        </span>
        <span className="min-w-0 flex-1 pl-4">
          <span className="line-clamp-2 text-[15px] font-semibold leading-snug group-hover:underline group-hover:decoration-foreground/30 group-hover:underline-offset-4">{item.title}</span>
          {item.progress && !isDone ? (
            <span className="mt-1.5 flex items-center gap-2">
              <span className="h-1.5 w-24 overflow-hidden rounded-full bg-foreground/10">
                <span className="block h-full rounded-full bg-emerald-500" style={{ width: `${percent}%` }} />
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">{tr('{0}/{1} steps', item.progress[0], item.progress[1])}</span>
            </span>
          ) : (
            <span className="mt-0.5 block text-xs text-muted-foreground">{item.detail}</span>
          )}
        </span>
      </button>
    </li>
  )
}
