import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import PageHeader from './components/PageHeader'
import IndustriesSection from './components/IndustriesSection'
import AboutSection from './components/AboutSection'
import ProductsSection from './components/ProductsSection'
import BottleScrollSection from './components/BottleScrollSection'
import GlobalTrustSection from './components/GlobalTrustSection'
import CertificationSection from './components/CertificationSection'
import AttainmentsSection from './components/AttainmentsSection'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.25,
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const update = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="min-h-screen bg-brand-white text-brand-grey-dark">
      <Navbar />
      <main>
        <PageHeader />
        <IndustriesSection />
        <AboutSection />
        <ProductsSection />
        <BottleScrollSection />
        <GlobalTrustSection />
        <CertificationSection />
        <AttainmentsSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
