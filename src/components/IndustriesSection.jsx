import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTag from './SectionTag'

gsap.registerPlugin(ScrollTrigger)

const industries = [
  { name: 'Food & Beverages', image: '/home/food.png' },
  { name: 'Agro Chemicals', image: '/home/agro.png' },
  { name: 'Dairy', image: '/home/dairy.png' },
  { name: 'Lubricant Oils', image: '/home/oil.png' },
  { name: 'Edible Oil', image: '/home/edible.png' },
  { name: 'Pharma', image: '/home/pharma.png' },
  { name: 'Cosmetics', image: '/home/cosmatic.png' },
]

export default function IndustriesSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const sectionRef = useRef(null)
  const tagRef = useRef(null)
  const headingRef = useRef(null)
  const descRef = useRef(null)
  const gridRef = useRef(null)
  const waveTweenRef = useRef(null)

  useEffect(() => {
    if (isPaused) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % industries.length)
    }, 4200)
    return () => window.clearInterval(timer)
  }, [isPaused])

  // Slow GSAP ScrollTrigger entrance + continuous slow levitation wave
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      })

      tl.fromTo(
        tagRef.current,
        { x: -32, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2 },
      )
        .fromTo(
          headingRef.current,
          { y: 22, scale: 1.04, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 1.4 },
          '-=0.85',
        )
        .fromTo(
          descRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, ease: 'power2.out' },
          '-=0.9',
        )

      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('[data-industry-card]')
        const pods = gridRef.current.querySelectorAll('[data-industry-pod]')

        tl.fromTo(
          cards,
          { y: 44, scale: 0.86, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 1.35,
            stagger: {
              each: 0.14,
              from: 'center',
              ease: 'power2.out',
            },
          },
          '-=0.8',
        )

        // Slow continuous levitation wave across all pods
        waveTweenRef.current = gsap.to(pods, {
          y: -9,
          duration: 2.6,
          ease: 'sine.inOut',
          stagger: {
            each: 0.35,
            repeat: -1,
            yoyo: true,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Pause/resume wave smoothly on hover
  useEffect(() => {
    if (!waveTweenRef.current) return
    if (isPaused) {
      waveTweenRef.current.pause()
    } else {
      waveTweenRef.current.resume()
    }
  }, [isPaused])

  const handleCardMove = (e) => {
    const pod = e.currentTarget.querySelector('[data-industry-pod]')
    if (!pod) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5

    gsap.to(pod, {
      rotateY: x * 18,
      rotateX: -y * 14,
      duration: 0.6,
      ease: 'power2.out',
      transformPerspective: 800,
    })
  }

  const handleCardLeave = (e) => {
    const pod = e.currentTarget.querySelector('[data-industry-pod]')
    if (!pod) return
    gsap.to(pod, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.8,
      ease: 'power3.out',
    })
  }

  return (
    <section
      ref={sectionRef}
      id="industries"
      className="relative overflow-hidden border-t border-brand-grey-border/70 bg-brand-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div ref={tagRef} className="inline-block">
            <SectionTag>Industries We Serve</SectionTag>
          </div>
          <h2
            ref={headingRef}
            className="mt-3 text-3xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-4xl"
          >
            Closure Solutions
            <span className="text-brand-red"> for Every Sector</span>
          </h2>
          <p
            ref={descRef}
            className="mt-3 text-sm leading-relaxed text-brand-grey sm:text-base"
          >
            Engineered induction seals and tamper-evident closures tailored to
            protect freshness, safety, and brand integrity.
          </p>
        </div>

        {/* Interactive Spotlight Grid */}
        <div
          ref={gridRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="group/grid mt-8 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 lg:gap-x-4"
        >
          {industries.map((item, index) => {
            const isActive = index === activeIndex
            return (
              <a
                key={item.name}
                data-industry-card
                href={`#${item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                onFocus={() => setActiveIndex(index)}
                className={`group relative flex flex-col items-center rounded-2xl p-2 transition-opacity duration-700 ease-out focus:outline-none ${
                  isActive
                    ? 'opacity-100'
                    : 'opacity-80 group-hover/grid:opacity-60 hover:!opacity-100'
                }`}
              >
                {/* Soft Radial Aura behind active pod */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-4 h-28 w-28 rounded-full bg-brand-red/15 blur-xl transition-all duration-700 ${
                    isActive
                      ? 'scale-110 opacity-100'
                      : 'scale-75 opacity-0 group-hover:scale-105 group-hover:opacity-80'
                  }`}
                />

                {/* Industry Image with Slow Levitation & 3D Tilt */}
                <div
                  data-industry-pod
                  className="relative z-10 flex h-36 w-36 transform-gpu items-center justify-center sm:h-40 sm:w-40"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className={`max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-700 ease-out ${
                      isActive
                        ? '-translate-y-2 scale-110'
                        : 'group-hover:-translate-y-1.5 group-hover:scale-105'
                    }`}
                  />
                </div>

                {/* Industry Title + Animated Underline */}
                <h3
                  className={`mt-2 text-center text-sm font-bold leading-snug transition-colors duration-500 sm:text-base ${
                    isActive
                      ? 'text-brand-red'
                      : 'text-brand-grey-dark group-hover:text-brand-red'
                  }`}
                >
                  {item.name}
                </h3>
                <span
                  aria-hidden="true"
                  className={`mt-1.5 h-0.5 rounded-full bg-brand-red transition-all duration-700 ${
                    isActive
                      ? 'w-10 opacity-100'
                      : 'w-0 opacity-0 group-hover:w-8 group-hover:opacity-70'
                  }`}
                />
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
