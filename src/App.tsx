import { MotionConfig } from 'motion/react'
import HouseAtmosphere from './components/HouseAtmosphere'
import Sidebar from './components/Sidebar'
import Hero from './components/Hero'
import StudioSection from './components/StudioSection'
import FamilyRoomSection from './components/FamilyRoomSection'
import CoupleRoomSection from './components/CoupleRoomSection'
import PetCornerSection from './components/PetCornerSection'
import ReviewsLoungeSection from './components/ReviewsLoungeSection'
import OrderDeskSection from './components/OrderDeskSection'
import AboutArtistSection from './components/AboutArtistSection'
import ContactSection from './components/ContactSection'
import TrustStrip from './components/TrustStrip'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh bg-ink-950">
        <HouseAtmosphere />
        <Sidebar />
        <main className="relative z-10 pt-16 lg:pl-[264px] lg:pt-0">
          <Hero />
          <StudioSection />
          <FamilyRoomSection />
          <CoupleRoomSection />
          <PetCornerSection />
          <ReviewsLoungeSection />
          <OrderDeskSection />
          <AboutArtistSection />
          <ContactSection />
          <TrustStrip />
        </main>
      </div>
    </MotionConfig>
  )
}

export default App
