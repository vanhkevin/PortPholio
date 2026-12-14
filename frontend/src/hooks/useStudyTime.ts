import { useEffect, useMemo, useSyncExternalStore } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { z } from 'zod'
import { fetchAllRows } from '@/lib/fetchAllRows'
import { supabase } from '@/lib/supabase'
import {
  flushStudyTime,
  getPendingStudyTime,
  mergeStudyTime,
  setStudyTimeAccount,
  startStudyTimeTracking,
  subscribeStudyTime,
  type DaySeconds,
} from '@/lib/studyTime'

const rowSchema = z.object({ day: z.string(), seconds: z.number() })

const activityKey = (userId: string | undefined) => ['roadmap-activity', userId ?? 'guest'] as const

async function fetchActivity(): Promise<DaySeconds> {
  if (!supabase) return {}
  const client = supabase
  const rows = await fetchAllRows((from, to) => client.from('roadmap_activity').select('day, seconds').order('day').range(from, to))
  const out: DaySeconds = {}
  for (const row of z.array(rowSchema).parse(rows)) out[row.day] = row.seconds
  return out
}

// Counts study time on every /roadmap page and stores it for the signed-in account.
export function useStudyTimeTracking(userId: string | undefined) {
  const queryClient = useQueryClient()
  useEffect(() => {
    setStudyTimeAccount(userId ?? null)
    if (!userId) return startStudyTimeTracking(() => undefined)
    const key = activityKey(userId)
    const flush = () =>
      void flushStudyTime((stored) =>
        queryClient.setQueryData<DaySeconds>(key, (old) => (old ? mergeStudyTime(old, stored) : old))
      )
    flush()
    return startStudyTimeTracking(flush)
  }, [userId, queryClient])
}

// Seconds per local day: the server's copy plus what this device has not sent yet.
export function useStudyTime(userId: string | undefined) {
  const query = useQuery({
    queryKey: activityKey(userId),
    queryFn: fetchActivity,
    enabled: Boolean(userId),
    refetchOnMount: 'always',
  })
  const pending = useSyncExternalStore(subscribeStudyTime, getPendingStudyTime)
  const days = useMemo(() => mergeStudyTime(query.data ?? {}, pending), [query.data, pending])
  return { days, isReady: !userId || query.isSuccess }
}
