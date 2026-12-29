import { BookOpen, BriefcaseBusiness, ClipboardCheck, FileText, Languages, MessageCircle, RotateCcw, SquareCode, Ticket, type LucideIcon } from 'lucide-react'
import type { StepKind } from '@/lib/lessonSteps'

export const STEP_ICON: Record<StepKind, LucideIcon> = {
  start: BookOpen,
  section: FileText,
  practice: BriefcaseBusiness,
  exercise: SquareCode,
  quiz: MessageCircle,
  ticket: Ticket,
  again: RotateCcw,
  words: Languages,
  test: ClipboardCheck,
}
