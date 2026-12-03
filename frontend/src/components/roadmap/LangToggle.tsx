import { getLang, setLang } from '@/lib/lang'
import { cn } from '@/lib/utils'

export function LangToggle() {
  const lang = getLang()
  return (
    <div role="group" aria-label="Language / Ngôn ngữ" className="flex h-9 items-center rounded-full border border-border p-0.5 text-[11px] font-semibold">
      {(['en', 'vi'] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={cn(
            'h-full rounded-full px-2.5 uppercase transition-colors',
            lang === code ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {code}
        </button>
      ))}
    </div>
  )
}
