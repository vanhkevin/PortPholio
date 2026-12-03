import { motion } from 'framer-motion'
import { Flag, ShieldCheck } from 'lucide-react'
import { EASE_OUT } from '@/lib/motion'
import { getAgentRank } from '@/lib/agentRank'
import { tr } from '@/lib/i18n'

interface AgentBadgeProps {
  passed: Set<string>
  savedCode: Map<string, string>
}

// Rank, points and captured flags, on lessons that have missions.
export function AgentBadge({ passed, savedCode }: AgentBadgeProps) {
  const rank = getAgentRank(passed, savedCode)
  return (
    <div className="mt-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.05] px-4 py-3">
      <div className="flex items-center gap-3">
        <ShieldCheck className="h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-400" />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{tr('Your rank')}</p>
          <p className="truncate font-display text-lg font-bold leading-tight">{rank.name}</p>
        </div>
        <div className="shrink-0 text-right text-sm">
          <p className="font-semibold tabular-nums">{rank.points} {tr('pts')}</p>
          <p className="flex items-center justify-end gap-1 text-xs tabular-nums text-muted-foreground">
            <Flag className="h-3 w-3" /> {rank.flags}/{rank.total} {tr('flags')}
          </p>
        </div>
      </div>
      <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-foreground/10">
        <motion.div className="h-full rounded-full bg-emerald-500" initial={{ width: 0 }} animate={{ width: `${rank.ratio * 100}%` }} transition={{ duration: 0.6, ease: EASE_OUT }} />
      </div>
      {rank.next && (
        <p className="mt-1.5 text-xs text-muted-foreground">
          {tr('{0} points to {1}', rank.next.at - rank.points, rank.next.name)}
        </p>
      )}
    </div>
  )
}
