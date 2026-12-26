import { useEffect, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { tr } from '@/lib/i18n'

interface SheetProps {
  isOpen: boolean
  title: string
  subtitle?: string
  // bottom: over the page, with a backdrop. side: a drawer on the right that leaves the page usable.
  placement?: 'bottom' | 'side'
  onClose: () => void
  children: ReactNode
}

export function Sheet({ isOpen, title, subtitle, placement = 'bottom', onClose, children }: SheetProps) {
  const isSide = placement === 'side'

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && !e.defaultPrevented && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  const hidden = isSide ? { x: '100%' } : { y: '100%' }
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {!isSide && (
            <motion.div key="backdrop" className="fixed inset-0 z-[60] bg-black/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          )}
          <motion.div
            key="sheet"
            role="dialog"
            aria-modal={!isSide}
            aria-label={title}
            className={cn(
              'fixed z-[61] flex flex-col bg-background',
              isSide ? 'inset-y-0 right-0 w-[440px] max-w-full border-l border-border pt-5 shadow-2xl' : 'inset-x-0 bottom-0 mx-auto max-h-[85dvh] max-w-lg rounded-t-3xl border-t border-border pt-3'
            )}
            initial={hidden}
            animate={isSide ? { x: 0 } : { y: 0 }}
            exit={hidden}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
          >
            {!isSide && <div className="mx-auto mb-3 h-1 w-10 shrink-0 rounded-full bg-foreground/20" />}
            <div className="flex items-start justify-between gap-3 px-6 pb-3">
              <div className="min-w-0">
                <h2 className="text-xl font-bold tracking-tight">{title}</h2>
                {subtitle && <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>}
              </div>
              <button
                type="button"
                autoFocus
                onClick={onClose}
                aria-label={tr('Close')}
                className="-mr-2 -mt-1 rounded-full p-2.5 text-muted-foreground hover:bg-foreground/[0.08] hover:text-foreground transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
