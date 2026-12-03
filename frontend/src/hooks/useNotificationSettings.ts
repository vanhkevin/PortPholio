import { useEffect, useState } from 'react'
import type { GlossaryArea } from '@/data/lessons/glossary'
import { getLang } from '@/lib/lang'
import { supabase } from '@/lib/supabase'

// Areas a knowledge reminder can come from, System Design's first (the default).
export const KNOWLEDGE_AREAS: GlossaryArea[] = ['System design', 'Networking', 'Operating systems', 'Databases', 'AI engineering', 'DSA', 'Python']
export const MAX_KNOWLEDGE_TIMES = 6

export interface NotificationSettings {
  dailyEnabled: boolean
  knowledgeEnabled: boolean
  // Minutes after local midnight (9:30 = 570).
  knowledgeTimes: number[]
  knowledgeAreas: GlossaryArea[]
}

// The same defaults as supabase/migrations/013_notification_settings.sql.
const DEFAULTS: NotificationSettings = {
  dailyEnabled: true,
  knowledgeEnabled: false,
  knowledgeTimes: [9 * 60],
  knowledgeAreas: KNOWLEDGE_AREAS.slice(0, 5),
}

interface SettingsRow {
  daily_enabled: boolean
  knowledge_enabled: boolean
  knowledge_times: number[]
  knowledge_areas: GlossaryArea[]
}

// The owner's notification settings (one row). The Worker sends with them in the owner's time zone and language.
export function useNotificationSettings() {
  const [settings, setSettings] = useState(DEFAULTS)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const load = async () => {
      const result = await supabase?.from('notification_settings').select('daily_enabled, knowledge_enabled, knowledge_times, knowledge_areas').eq('id', 1).maybeSingle()
      const row = result?.data as SettingsRow | null | undefined
      if (row) {
        setSettings({
          dailyEnabled: row.daily_enabled,
          knowledgeEnabled: row.knowledge_enabled,
          knowledgeTimes: row.knowledge_times,
          knowledgeAreas: row.knowledge_areas,
        })
      }
      setIsLoaded(true)
    }
    void load()
  }, [])

  // Shows the change at once and puts it back when it cannot be saved. True when saved.
  async function save(patch: Partial<NotificationSettings>): Promise<boolean> {
    if (!supabase) return false
    const previous = settings
    const next = { ...settings, ...patch, knowledgeTimes: [...(patch.knowledgeTimes ?? settings.knowledgeTimes)].sort((a, b) => a - b) }
    setSettings(next)
    const { error } = await supabase.from('notification_settings').upsert({
      id: 1,
      daily_enabled: next.dailyEnabled,
      knowledge_enabled: next.knowledgeEnabled,
      knowledge_times: next.knowledgeTimes,
      knowledge_areas: next.knowledgeAreas,
      lang: getLang(),
      time_zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      updated_at: new Date().toISOString(),
    })
    if (error) setSettings(previous)
    return !error
  }

  return { settings, isLoaded, save }
}
