import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bell, BellOff, BookOpen, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SPRING } from '@/lib/motion'
import { usePushReminders } from '@/hooks/usePushReminders'
import { KNOWLEDGE_AREAS, MAX_KNOWLEDGE_TIMES, useNotificationSettings, type NotificationSettings } from '@/hooks/useNotificationSettings'
import { tr } from '@/lib/i18n'

const HINTS = {
  'needs-install': 'Open this page in Safari, tap Share → Add to Home Screen, then turn reminders on from the installed app.',
  unsupported: 'This browser cannot receive push notifications.',
  blocked: 'Notifications are blocked. Allow them in Settings → Notifications → Roadmap.',
} as const

// Minutes after midnight, as 9:05.
const formatTime = (minutes: number) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`

// "09:05" from a time input, as minutes after midnight.
function parseTime(value: string): number | null {
  const [hour, minute] = value.split(':').map(Number)
  return Number.isInteger(hour) && Number.isInteger(minute) ? hour * 60 + minute : null
}

interface SwitchProps {
  label: string
  isOn: boolean
  isDisabled: boolean
  onToggle: () => void
}

function Switch({ label, isOn, isDisabled, onToggle }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-label={label}
      disabled={isDisabled}
      onClick={onToggle}
      className={cn(
        'relative h-7 w-12 shrink-0 rounded-full transition-colors disabled:opacity-40',
        isOn ? 'bg-emerald-500' : 'bg-foreground/15 hover:bg-foreground/25'
      )}
    >
      <motion.span layout transition={SPRING} className={cn('absolute top-1 h-5 w-5 rounded-full bg-white shadow', isOn ? 'right-1' : 'left-1')} />
    </button>
  )
}

type Kind = 'daily' | 'knowledge'

// The daily reminder and knowledge reminders. Both use this device's push subscription, which is
// removed only when both are off.
export function ReminderToggle() {
  const { status, isBusy, error, enable, disable } = usePushReminders(true)
  const { settings, isLoaded, save } = useNotificationSettings()
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [draftTime, setDraftTime] = useState('')
  const isSubscribed = status === 'on'
  const isAvailable = (status === 'on' || status === 'off') && isLoaded
  const isDisabled = !isAvailable || isBusy || isSaving
  const isDailyOn = isSubscribed && settings.dailyEnabled
  const isKnowledgeOn = isSubscribed && settings.knowledgeEnabled

  async function update(patch: Partial<NotificationSettings>) {
    setIsSaving(true)
    setSaveError(null)
    const isSaved = await save(patch)
    if (!isSaved) setSaveError(tr('Could not save the notification settings.'))
    setIsSaving(false)
    return isSaved
  }

  async function toggle(kind: Kind) {
    const setTo = (isOn: boolean): Partial<NotificationSettings> => (kind === 'daily' ? { dailyEnabled: isOn } : { knowledgeEnabled: isOn })
    const isOn = kind === 'daily' ? isDailyOn : isKnowledgeOn
    const isOtherOn = kind === 'daily' ? isKnowledgeOn : isDailyOn
    if (isOn) {
      if ((await update(setTo(false))) && !isOtherOn) await disable()
      return
    }
    // The settings are the same on every device; this device only has to be able to receive them.
    if (!isSubscribed && !(await enable())) return
    await update(setTo(true))
  }

  function addTime() {
    const time = parseTime(draftTime)
    setDraftTime('')
    if (time !== null && !settings.knowledgeTimes.includes(time)) void update({ knowledgeTimes: [...settings.knowledgeTimes, time] })
  }

  function toggleArea(area: NotificationSettings['knowledgeAreas'][number]) {
    const isPicked = settings.knowledgeAreas.includes(area)
    if (isPicked && settings.knowledgeAreas.length === 1) return
    void update({ knowledgeAreas: isPicked ? settings.knowledgeAreas.filter((a) => a !== area) : [...settings.knowledgeAreas, area] })
  }

  return (
    <div className="mt-5 rounded-2xl border border-border p-4">
      <div className="flex items-center gap-3">
        {isDailyOn ? <Bell className="h-5 w-5 text-emerald-500" /> : <BellOff className="h-5 w-5 text-muted-foreground" />}
        <div className="flex-1">
          <p className="text-sm font-semibold">{tr('Daily reminder')}</p>
          <p className="text-xs text-muted-foreground">{tr('20:00 if today\'s tasks or reviews are not done')}</p>
        </div>
        <Switch label={tr('Daily reminder')} isOn={isDailyOn} isDisabled={isDisabled} onToggle={() => void toggle('daily')} />
      </div>

      <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
        <BookOpen className={cn('h-5 w-5', isKnowledgeOn ? 'text-emerald-500' : 'text-muted-foreground')} />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">{tr('Knowledge reminders')}</p>
          <p className="text-xs text-muted-foreground">{tr('One glossary word from the areas you pick, at the times you pick.')}</p>
        </div>
        <Switch label={tr('Knowledge reminders')} isOn={isKnowledgeOn} isDisabled={isDisabled} onToggle={() => void toggle('knowledge')} />
      </div>

      {isKnowledgeOn && (
        <div className="mt-3 space-y-3">
          <div className="flex flex-wrap items-center gap-2" aria-label={tr('Times')}>
            {settings.knowledgeTimes.map((time) => (
              <span key={time} className="flex h-9 items-center gap-0.5 rounded-xl border border-emerald-500/60 pl-3 text-sm font-semibold">
                {formatTime(time)}
                <button
                  type="button"
                  aria-label={tr('Remove {0}', formatTime(time))}
                  disabled={isDisabled || settings.knowledgeTimes.length === 1}
                  onClick={() => void update({ knowledgeTimes: settings.knowledgeTimes.filter((t) => t !== time) })}
                  className="flex h-9 w-8 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-40"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            ))}
            {settings.knowledgeTimes.length < MAX_KNOWLEDGE_TIMES && (
              <form
                className="flex items-center gap-2"
                onSubmit={(event) => {
                  event.preventDefault()
                  addTime()
                }}
              >
                <input
                  type="time"
                  aria-label={tr('New time')}
                  required
                  value={draftTime}
                  onChange={(event) => setDraftTime(event.target.value)}
                  className="h-9 rounded-xl border border-border bg-transparent px-2 text-sm"
                />
                <button
                  type="submit"
                  disabled={isDisabled || draftTime === ''}
                  className="h-9 rounded-xl border border-border px-3 text-sm font-semibold hover:border-foreground/40 disabled:opacity-40"
                >
                  {tr('Add')}
                </button>
              </form>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5" aria-label={tr('Areas')}>
            {KNOWLEDGE_AREAS.map((area) => {
              const isPicked = settings.knowledgeAreas.includes(area)
              return (
                <button
                  key={area}
                  type="button"
                  aria-pressed={isPicked}
                  disabled={isDisabled}
                  onClick={() => toggleArea(area)}
                  className={cn(
                    'rounded-full border px-3 py-1 text-xs font-semibold transition-colors disabled:opacity-40',
                    isPicked ? 'border-emerald-500 bg-emerald-500/15' : 'border-border text-muted-foreground hover:border-foreground/40'
                  )}
                >
                  {area}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {status in HINTS && <p className="mt-3 text-xs text-muted-foreground">{tr(HINTS[status as keyof typeof HINTS])}</p>}
      {(error || saveError) && <p className="mt-3 text-xs text-hard">{error ?? saveError}</p>}
    </div>
  )
}
