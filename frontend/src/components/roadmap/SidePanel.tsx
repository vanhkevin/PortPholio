import { motion } from 'framer-motion'
import { Lock } from 'lucide-react'
import { CodeCell } from '@/components/learn/CodeCell'
import { DayNotes } from '@/components/roadmap/DayNotes'
import { ResourceList } from '@/components/roadmap/ResourceList'
import { appear } from '@/lib/motion'
import type { StudyDay } from '@/data/roadmap/studyDays'
import type { NoteTopic } from '@/data/roadmap/topics'
import type { RoadmapNote } from '@/hooks/useRoadmapNotes'
import type { RoadmapResource } from '@/hooks/useRoadmapResources'
import { tr } from '@/lib/i18n'

const SCRATCH_KEY = 'scratchpad'
const SCRATCH_STARTER = `# Scratchpad: try anything here
nums = [3, 1, 2]
print(sorted(nums))`

export type SideTool = 'notes' | 'resources' | 'scratchpad'

interface SidePanelProps {
  tools: SideTool[]
  day: StudyDay
  // Notes and files are saved under a calendar date of the main plan; private tracks have none.
  hasNotes: boolean
  isSignedIn: boolean
  notes: RoadmapNote[]
  isNotesReady: boolean
  resources: RoadmapResource[]
  savedCode: Map<string, string>
  isCodeReady: boolean
  onSaveCode: (key: string, code: string) => void
  onRequestSignIn: () => void
}

function Title({ children }: { children: string }) {
  return <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{children}</h3>
}

// Desktop: notes, resources and a Python scratchpad, beside a lesson or in the drawer of the Study page.
export function SidePanel({ tools, day, hasNotes, isSignedIn, notes, isNotesReady, resources, savedCode, isCodeReady, onSaveCode, onRequestSignIn }: SidePanelProps) {
  const tasks = day.tasks
  // On its own in the drawer, a tool is already named by the drawer.
  const hasTitles = tools.length > 1
  const suggestedTopics = [...new Set(tasks.map((t): NoteTopic => t.kind))]

  if (!isSignedIn) {
    return (
      <motion.button
        {...appear()}
        type="button"
        onClick={onRequestSignIn}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground hover:text-foreground hover:border-foreground/40 hover:bg-foreground/[0.03] transition-colors"
      >
        <Lock className="h-4 w-4" /> {tr('Sign in to save progress, notes and answers')}
      </motion.button>
    )
  }

  return (
    <div className="flex flex-col gap-8">
      {hasNotes && tools.includes('notes') && (
        <motion.section {...appear(0)}>
          {hasTitles && <Title>{tr('Notes')}</Title>}
          {isNotesReady ? (
            <DayNotes key={day.key} day={day.key} notes={notes.filter((n) => day.dates.includes(n.day))} suggestedTopics={suggestedTopics} />
          ) : (
            <div className="h-24 animate-pulse rounded-2xl bg-foreground/[0.04]" />
          )}
        </motion.section>
      )}
      {hasNotes && tools.includes('resources') && (
        <motion.section {...appear(1)}>
          {hasTitles && <Title>{tr('Resources')}</Title>}
          <ResourceList day={day.key} resources={resources.filter((r) => day.dates.includes(r.day))} />
        </motion.section>
      )}
      {tools.includes('scratchpad') && (
        <motion.section {...appear(2)}>
          {hasTitles && <Title>{tr('Scratchpad')}</Title>}
          {isCodeReady ? (
            <CodeCell
              label={tr('Python scratchpad')}
              initialCode={SCRATCH_STARTER}
              savedCode={savedCode.get(SCRATCH_KEY)}
              onSave={(code) => onSaveCode(SCRATCH_KEY, code)}
            />
          ) : (
            <div className="h-32 animate-pulse rounded-2xl bg-foreground/[0.04]" />
          )}
        </motion.section>
      )}
    </div>
  )
}
