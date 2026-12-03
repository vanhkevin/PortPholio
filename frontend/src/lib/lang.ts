// Language of the /roadmap app. English is the source; Vietnamese comes from data/i18n/vi.ts
// (UI) and the translated lessons. Key terms (System Design, Big O, Hash Map…) stay in English.
export type Lang = 'en' | 'vi'

const STORAGE_KEY = 'roadmap-lang'

function readLang(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'vi' ? 'vi' : 'en'
  } catch {
    return 'en'
  }
}

const current: Lang = readLang()

export const getLang = (): Lang => current

// Saves the choice and reloads the page: titles, lists and the search index are built once when the
// app loads, so a reload is the one way every text switches together. The URL keeps the open screen.
export function setLang(next: Lang) {
  if (next === current) return
  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
    return
  }
  window.location.reload()
}
