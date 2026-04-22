import Header from './components/Header'
import Sponsors from './components/Sponsors'
import SocialMedia from './components/SocialMedia'
import Reviews from './components/Reviews'
import PersonalBio from './components/PersonalBio'
import PerformanceClub from './components/PerformanceClub'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      {/* Grain overlay — fixed, sits above everything */}
      <div className="grain-overlay fixed inset-0 z-50 pointer-events-none" />

      <main>
        <Header />
        <Sponsors />
        <SocialMedia />
        <Reviews />
        <PersonalBio />
        <PerformanceClub />
        <Pricing />
      </main>

      <Footer />
    </>
  )
}
