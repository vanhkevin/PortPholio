import { createElement, Fragment, type ReactNode } from 'react'
import { VI, translatePattern } from '@/data/i18n/vi'
import { getLang } from '@/lib/lang'

export { getLang, setLang, type Lang } from '@/lib/lang'

// The text in the current language. `en` is the English text itself; {0}, {1}… are filled from `args`.
export function tr(en: string, ...args: unknown[]): string {
  const text = getLang() === 'vi' ? (VI[en] ?? translatePattern(en) ?? en) : en
  return args.length ? text.replace(/\{(\d+)\}/g, (_, i: string) => String(args[Number(i)])) : text
}

// Like tr, but {0}, {1}… can be elements (bold numbers, code), so a sentence stays one translatable text.
export function trNodes(en: string, ...args: ReactNode[]): ReactNode {
  const parts = tr(en).split(/\{(\d+)\}/)
  return createElement(Fragment, null, ...parts.map((part, i) => (i % 2 === 1 ? args[Number(part)] : part)))
}
