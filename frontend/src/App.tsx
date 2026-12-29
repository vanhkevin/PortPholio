import { lazy, Suspense } from 'react'
import { Navigate, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HireModalProvider } from '@/components/HireModal'
import HomePage from '@/pages/portfolio/HomePage'
import ResumePage from '@/pages/ResumePage'
import NotFoundPage from '@/pages/NotFoundPage'
import { getLang } from '@/lib/lang'
import { IS_ROADMAP_HIDDEN } from '@/lib/roadmapAccess'

// In Vietnamese, the translated lessons go into the lesson data before any roadmap module reads it.
const RoadmapPage = lazy(async () => {
  if (getLang() === 'vi') {
    // Task ids come from the English lesson titles: build the plan before the titles are translated.
    await import('@/data/roadmap/plan')
    ;(await import('@/data/lessons/vi')).applyVietnameseLessons()
  }
  return import('@/pages/RoadmapPage')
})
const JourneyPage = lazy(() => import('@/pages/JourneyPage'))

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2 } },
}

export default function App() {
  const location = useLocation()
  const isResume = location.pathname === '/resume'

  if (isResume) return <ResumePage />

  // Google sign-in that Supabase sent back to its Site URL (the home page) instead of /roadmap:
  // the roadmap page reads the session from the URL, so it goes there with the hash and query kept.
  const isRoadmap = location.pathname === '/roadmap' || location.pathname.startsWith('/roadmap/')
  const isSignInReturn = /[#&](access_token|error_description)=/.test(location.hash) || new URLSearchParams(location.search).has('code')
  if (IS_ROADMAP_HIDDEN && (isRoadmap || location.pathname === '/journey')) return <Navigate to="/" replace />
  if (!IS_ROADMAP_HIDDEN && isSignInReturn && !isRoadmap) return <Navigate to={`/roadmap${location.search}${location.hash}`} replace />

  // App-style page: no portfolio chrome, and kept outside the transformed motion wrapper so its fixed bars stay fixed.
  if (isRoadmap) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <RoadmapPage />
      </Suspense>
    )
  }

  return (
    <HireModalProvider>
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route
                path="/journey"
                element={
                  <Suspense fallback={<div className="min-h-screen" />}>
                    <JourneyPage />
                  </Suspense>
                }
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
    </HireModalProvider>
  )
}
