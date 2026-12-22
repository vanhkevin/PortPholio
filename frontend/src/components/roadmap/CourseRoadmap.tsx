import { Flag } from 'lucide-react'
import { cn } from '@/lib/utils'
import { tr } from '@/lib/i18n'
import type { GraphItem, GraphStatus } from '@/components/roadmap/CourseGraph'
import { STATUS_CLASS, STATUS_ICON } from '@/components/roadmap/graphStatus'

export interface RoadmapModule {
  title: string
  items: GraphItem[]
}

export interface RoadmapPart {
  id: string
  title: string
  modules: RoadmapModule[]
}

interface CourseRoadmapProps {
  parts: RoadmapPart[]
  // The item of the next lesson to learn.
  nextId?: string
}

const LEGEND: Array<{ status: GraphStatus; label: string }> = [
  { status: 'done', label: 'Passed' },
  { status: 'started', label: 'Started' },
  { status: 'new', label: 'Not started' },
  { status: 'planned', label: 'Coming later' },
]

// One course as a roadmap: modules on a spine down the middle, their lessons on both sides.
export function CourseRoadmap({ parts, nextId }: CourseRoadmapProps) {
  const hasParts = parts.length > 1
  let number = 0
  return (
    <div>
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1.5">
        {LEGEND.map((entry) => (
          <li key={entry.status} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            {STATUS_ICON[entry.status]} {tr(entry.label)}
          </li>
        ))}
      </ul>
      <div className="relative mx-auto mt-6 max-w-2xl pb-2">
        <span className="absolute bottom-6 left-1/2 top-4 w-px -translate-x-1/2 bg-foreground/20" aria-hidden="true" />
        {parts.map((part) => (
          <section key={part.id} className="relative">
            {hasParts && (
              <div className="relative flex justify-center pb-5 pt-2">
                <h3 className="rounded-full bg-foreground px-4 py-1.5 text-sm font-bold text-background">{part.title}</h3>
              </div>
            )}
            {part.modules.map((module) => {
              const isOwnTitle = !(hasParts && part.modules.length === 1 && module.title === part.title)
              if (isOwnTitle) number += 1
              return (
                <div key={module.title} className="relative pb-8">
                  {isOwnTitle && <ModuleNode number={number} module={module} />}
                  <ul className="relative mt-4 grid grid-cols-2 gap-x-8 gap-y-3">
                    {module.items.map((item, index) => (
                      <LessonNode key={item.id} item={item} side={index % 2 === 0 ? 'left' : 'right'} isNext={item.id === nextId} />
                    ))}
                  </ul>
                </div>
              )
            })}
          </section>
        ))}
        <div className="relative flex justify-center">
          <span className="flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground">
            <Flag className="h-3.5 w-3.5" /> {tr('Course complete')}
          </span>
        </div>
      </div>
    </div>
  )
}

function ModuleNode({ number, module }: { number: number; module: RoadmapModule }) {
  const lessons = module.items.filter((item) => item.status !== 'planned')
  const done = lessons.filter((item) => item.status === 'done').length
  const isComplete = lessons.length > 0 && done === lessons.length
  const percent = lessons.length === 0 ? 0 : Math.round((done / lessons.length) * 100)
  return (
    <div className="relative flex justify-center">
      <div className={cn('w-full max-w-xs rounded-xl border-2 bg-background px-3 py-2.5 text-center', isComplete ? 'border-emerald-500' : 'border-foreground/70')}>
        <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{tr('Module {0}', number)}</p>
        <p className="mt-0.5 text-sm font-bold leading-snug">{module.title}</p>
        {lessons.length > 0 ? (
          <div className="mt-2 flex items-center gap-2">
            <span className="h-1 flex-1 overflow-hidden rounded-full bg-foreground/10">
              <span className="block h-full rounded-full bg-emerald-500" style={{ width: `${percent}%` }} />
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">{tr('{0}/{1} lessons', done, lessons.length)}</span>
          </div>
        ) : (
          <p className="mt-1 font-mono text-[10px] text-muted-foreground">{module.items.length === 1 ? tr('{0} topic', 1) : tr('{0} topics', module.items.length)}</p>
        )}
      </div>
    </div>
  )
}

interface LessonNodeProps {
  item: GraphItem
  side: 'left' | 'right'
  isNext: boolean
}

function LessonNode({ item, side, isNext }: LessonNodeProps) {
  const className = cn(
    'relative flex h-full w-full items-start gap-1.5 rounded-lg border px-2 py-2 text-left',
    STATUS_CLASS[item.status],
    isNext && 'ring-2 ring-emerald-500/70'
  )
  const content = (
    <>
      {isNext && (
        <span className="absolute -top-2 left-2 rounded-full bg-emerald-500 px-1.5 text-[9px] font-semibold uppercase leading-4 tracking-wider text-white">{tr('Next')}</span>
      )}
      <span className="mt-px shrink-0">{STATUS_ICON[item.status]}</span>
      <span className="min-w-0">
        <span className="block text-xs font-medium leading-snug line-clamp-3">{item.title}</span>
        <span className="mt-0.5 block text-[10px] leading-tight text-muted-foreground">{item.detail}</span>
      </span>
    </>
  )
  return (
    <li className="relative min-w-0">
      <span
        className={cn('absolute top-1/2 h-px w-4 bg-foreground/20', side === 'left' ? 'left-full' : 'right-full', item.status === 'done' && 'bg-emerald-500/60')}
        aria-hidden="true"
      />
      {item.onOpen ? (
        <button type="button" onClick={item.onOpen} className={cn(className, 'transition-colors hover:border-foreground/50')}>
          {content}
        </button>
      ) : (
        <div className={className}>{content}</div>
      )}
    </li>
  )
}
