import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import App from './App'
import { persistQueryCache, restoreQueryCache } from '@/lib/queryPersistence'
import './index.css'

// Study data is used on several devices (desktop web + iPhone PWA): keep it short-lived, so
// opening or returning to the app (focus / reconnect) always pulls what another device saved.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1 },
  },
})
// Show the last known study data at once (and offline), then refresh it in the background.
restoreQueryCache(queryClient)
persistQueryCache(queryClient)

// After a deploy, a tab opened on the old build still asks for its old chunks (a lesson's diagrams), which no
// longer exist: the import fails and the whole page went black. Reload once to get the new build; the URL keeps
// the screen. The time guard stops a reload loop if the chunk is missing for another reason.
window.addEventListener('vite:preloadError', (event) => {
  const lastReload = Number(sessionStorage.getItem('chunk-reload-at') ?? 0)
  if (Date.now() - lastReload < 10_000) return
  sessionStorage.setItem('chunk-reload-at', String(Date.now()))
  event.preventDefault()
  window.location.reload()
})

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register('/sw.js')
  })
  // A tapped notification while the app is open: the service worker asks the page to go to its URL
  // (a knowledge reminder's /roadmap/term/<word>, which the router turns into the lesson).
  navigator.serviceWorker.addEventListener('message', (event: MessageEvent) => {
    const data = event.data as { type?: unknown; url?: unknown } | null
    if (data?.type !== 'open-url' || typeof data.url !== 'string') return
    const target = new URL(data.url, window.location.origin)
    if (target.origin === window.location.origin) window.location.assign(target.href)
  })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider defaultTheme="dark">
          <App />
        </ThemeProvider>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>
)
