import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import AboutUsPage from './pages/AboutUsPage'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [hash, setHash] = useState(() => window.location.hash || '#home')

  useEffect(() => {
    const onHashChange = () => {
      const nextHash = window.location.hash || '#home'
      setHash(nextHash)
      if (nextHash === '#about-us' || nextHash === '#home') {
        if (window.__lenis) {
          window.__lenis.scrollTo(0, { immediate: true })
        } else {
          window.scrollTo(0, 0)
        }
      } else {
        window.requestAnimationFrame(() => {
          const target = document.querySelector(nextHash)
          if (target) {
            if (window.__lenis) {
              window.__lenis.scrollTo(target)
            } else {
              target.scrollIntoView({ behavior: 'smooth' })
            }
          }
        })
      }
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const isAboutPage = hash === '#about-us'

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
    return () => window.cancelAnimationFrame(id)
  }, [isAboutPage])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.25,
      smoothWheel: true,
    })
    window.__lenis = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const update = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)
      delete window.__lenis
      lenis.destroy()
    }
  }, [])

  return (
    <div className="min-h-screen overflow-x-clip bg-brand-white text-brand-grey-dark">
      <Navbar />
      {isAboutPage ? <AboutUsPage /> : <HomePage />}
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App
