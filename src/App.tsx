import { lazy } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import HouseAtmosphere from './components/HouseAtmosphere'
import Sidebar from './components/Sidebar'
import TrustStrip from './components/TrustStrip'
import ScrollToTop from './components/ScrollToTop'
import PageTransition from './components/PageTransition'
import TransitionOverlay from './components/TransitionOverlay'
import { GalleryLightboxProvider } from './context/GalleryLightboxContext'

const HomePage = lazy(() => import('./pages/HomePage'))
const StudioPage = lazy(() => import('./pages/StudioPage'))
const FamilyPage = lazy(() => import('./pages/FamilyPage'))
const CouplePage = lazy(() => import('./pages/CouplePage'))
const PetPage = lazy(() => import('./pages/PetPage'))
const ReviewsPage = lazy(() => import('./pages/ReviewsPage'))
const OrderPage = lazy(() => import('./pages/OrderPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))

function App() {
  const location = useLocation()

  return (
    <MotionConfig reducedMotion="user">
      <GalleryLightboxProvider>
        <div className="relative min-h-dvh bg-ink-950">
          <HouseAtmosphere />
          <Sidebar />
          <ScrollToTop />
          <main className="relative z-10 pt-16 lg:pl-[264px] lg:pt-0">
            <AnimatePresence initial={false}>
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
                <Route path="/studio" element={<PageTransition><StudioPage /></PageTransition>} />
                <Route path="/family" element={<PageTransition><FamilyPage /></PageTransition>} />
                <Route path="/couple" element={<PageTransition><CouplePage /></PageTransition>} />
                <Route path="/pet" element={<PageTransition><PetPage /></PageTransition>} />
                <Route path="/reviews" element={<PageTransition><ReviewsPage /></PageTransition>} />
                <Route path="/order" element={<PageTransition><OrderPage /></PageTransition>} />
                <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
                <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AnimatePresence>
            <TrustStrip />
          </main>
          <TransitionOverlay />
        </div>
      </GalleryLightboxProvider>
      <Analytics />
    </MotionConfig>
  )
}

export default App
