import type { ReactNode } from 'react'
import { CalendarClock, CircleCheck, CircleDot, Circle } from 'lucide-react'
import type { GraphStatus } from '@/components/roadmap/CourseGraph'

export const STATUS_ICON = {
  done: <CircleCheck className="h-3.5 w-3.5 text-emerald-500" />,
  started: <CircleDot className="h-3.5 w-3.5 text-violet-500" />,
  new: <Circle className="h-3.5 w-3.5 text-muted-foreground/60" />,
  planned: <CalendarClock className="h-3.5 w-3.5 text-muted-foreground/50" />,
} satisfies Record<GraphStatus, ReactNode>

export const STATUS_CLASS = {
  done: 'border-emerald-500/50 bg-emerald-500/[0.06]',
  started: 'border-violet-500/50 bg-violet-500/[0.05]',
  new: 'border-border bg-background',
  planned: 'border-dashed border-border bg-background text-muted-foreground',
} satisfies Record<GraphStatus, string>
