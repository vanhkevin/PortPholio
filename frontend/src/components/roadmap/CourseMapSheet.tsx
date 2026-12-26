import { useState } from 'react'
import { ListTree } from 'lucide-react'
import { CourseMap } from '@/components/roadmap/CourseMap'
import { Sheet } from '@/components/roadmap/Sheet'
import { isPlanTrack, getTrackDays, getTrackModules, getTrackPercent, type StudyDay } from '@/data/roadmap/studyDays'
import { tr } from '@/lib/i18n'

interface CourseMapSheetProps {
  day: StudyDay
  currentDay: StudyDay
  doneIds: Set<string>
  onSelect: (day: number) => void
  passed: Set<string>
  onOpenTest: (day: number) => void
}

// "All days": the whole course map, by week or module.
export function CourseMapSheet({ day, currentDay, doneIds, onSelect, passed, onOpenTest }: CourseMapSheetProps) {
  const [isOpen, setIsOpen] = useState(false)
  const close = () => setIsOpen(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        className="flex h-10 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground transition-colors"
      >
        <ListTree className="h-4 w-4" /> {tr('All days')}
      </button>
      <Sheet
        isOpen={isOpen}
        title={tr('Course map')}
        subtitle={tr(
          isPlanTrack(day.track) ? '{0} weeks · {1} days · {2}% done' : '{0} modules · {1} days · {2}% done',
          getTrackModules(day.track).length,
          getTrackDays(day.track).length,
          getTrackPercent(day.track, doneIds)
        )}
        onClose={close}
      >
        <div data-course-map-scroll className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-[calc(env(safe-area-inset-bottom)+1rem)]">
          <CourseMap
            selectedDay={day}
            currentDay={currentDay}
            doneIds={doneIds}
            isSelectionShown
            onSelect={(number) => {
              close()
              onSelect(number)
            }}
            passed={passed}
            onOpenTest={(number) => {
              close()
              onOpenTest(number)
            }}
          />
        </div>
      </Sheet>
    </>
  )
}
