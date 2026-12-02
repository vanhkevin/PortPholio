import { Code2, GraduationCap, Building2, ShieldCheck, SquareTerminal, type LucideIcon } from 'lucide-react'
import { MAIN_TRACK, STUDY_DAYS, type StudyDay } from '@/data/roadmap/studyDays'
import type { PrivateTrack } from '@/lib/privateTrackRegistry'

// The main courses. Big Tech ships with the app; the others are private tracks of the owner.

export interface Course {
  id: string
  title: string
  about: string
  days: StudyDay[]
  icon: LucideIcon
}

const ORDER = [MAIN_TRACK, 'security', 'goa', 'claude-code']
const ICONS: Record<string, LucideIcon> = { [MAIN_TRACK]: Code2, security: ShieldCheck, goa: Building2, 'claude-code': SquareTerminal }

const rank = (id: string) => (ORDER.includes(id) ? ORDER.indexOf(id) : ORDER.length)

// `mainDays`: Big Tech as studied now (focused on some topics, or all of it).
export function getCourses(tracks: PrivateTrack[], mainDays: StudyDay[] = STUDY_DAYS): Course[] {
  const main: Course = {
    id: MAIN_TRACK,
    title: 'Big Tech',
    about: 'Python, algorithms, computer science, system design and AI, up to the interviews.',
    days: mainDays,
    icon: Code2,
  }
  const others = tracks.map((t): Course => ({ id: t.id, title: t.title, about: `${t.about} Checked against its sources on ${t.checkedOn}.`, days: t.days, icon: ICONS[t.id] ?? GraduationCap }))
  return [main, ...others].sort((a, b) => rank(a.id) - rank(b.id))
}
