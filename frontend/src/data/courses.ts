import { Binary, BrainCircuit, Code2, GraduationCap, Building2, LockKeyhole, Network, ShieldCheck, SquareTerminal, type LucideIcon } from 'lucide-react'
import { getTrackDays, type StudyDay } from '@/data/roadmap/studyDays'
import type { PrivateTrack } from '@/lib/privateTrackRegistry'

// The courses. The Big Tech courses ship with the app; the others are private tracks of the owner.

export interface Course {
  id: string
  title: string
  about: string
  days: StudyDay[]
  icon: LucideIcon
}

// Pinned first: System Design and Cybersecurity.
const ORDER = ['systems', 'cyber', 'python', 'dsa', 'ai', 'security', 'goa', 'claude-code']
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
    { id: 'systems', title: 'System Design', about: 'Networks and operating systems, then system design.', days: getTrackDays('systems'), icon: Network },
    {
      id: 'cyber',
      title: 'Cybersecurity',
      about: 'Defensive security for software engineers: threat modeling, cryptography, authentication, web and network attacks, cloud secrets and a security design review.',
      days: getTrackDays('cyber'),
      icon: LockKeyhole,
    },
    { id: 'ai', title: 'AI Engineering', about: 'LLM APIs, RAG, evals and agents, then one real AI project with evals and numbers.', days: getTrackDays('ai'), icon: BrainCircuit },
  ]
  const others = tracks.map((t): Course => ({ id: t.id, title: t.title, about: `${t.about} Checked against its sources on ${t.checkedOn}.`, days: t.days, icon: ICONS[t.id] ?? GraduationCap }))
  return [...plan, ...others].sort((a, b) => rank(a.id) - rank(b.id))
}
