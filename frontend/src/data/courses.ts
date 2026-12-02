import { Binary, Code2, GraduationCap, Building2, Network, ShieldCheck, SquareTerminal, type LucideIcon } from 'lucide-react'
import { getTrackDays, type StudyDay } from '@/data/roadmap/studyDays'
import type { PrivateTrack } from '@/lib/privateTrackRegistry'

// The courses. The three Big Tech courses ship with the app; the others are private tracks of the owner.

export interface Course {
  id: string
  title: string
  about: string
  days: StudyDay[]
  icon: LucideIcon
}

const ORDER = ['python', 'dsa', 'systems', 'security', 'goa', 'claude-code']
const ICONS: Record<string, LucideIcon> = { security: ShieldCheck, goa: Building2, 'claude-code': SquareTerminal }

const rank = (id: string) => (ORDER.includes(id) ? ORDER.indexOf(id) : ORDER.length)

export function getCourses(tracks: PrivateTrack[]): Course[] {
  const plan: Course[] = [
    { id: 'python', title: 'Python', about: 'Python syntax, data structures and the built-ins used in coding interviews.', days: getTrackDays('python'), icon: Code2 },
    {
      id: 'dsa',
      title: 'DSA & Interviews',
      about: 'Algorithms with NeetCode 150, from arrays to dynamic programming, plus week tests, mock interviews and applications.',
      days: getTrackDays('dsa'),
      icon: Binary,
    },
    { id: 'systems', title: 'System Design', about: 'Networks and operating systems, system design and AI engineering.', days: getTrackDays('systems'), icon: Network },
  ]
  const others = tracks.map((t): Course => ({ id: t.id, title: t.title, about: `${t.about} Checked against its sources on ${t.checkedOn}.`, days: t.days, icon: ICONS[t.id] ?? GraduationCap }))
  return [...plan, ...others].sort((a, b) => rank(a.id) - rank(b.id))
}
