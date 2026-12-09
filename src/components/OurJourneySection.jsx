import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTag from './SectionTag'

gsap.registerPlugin(ScrollTrigger)

const milestones = [
  {
    year: '1990',
    title: 'Foundation of Vora Packaging',
    description:
      'Pioneered EPE Cap Seals in India, replacing PVC Cork Liners with CO2 Foaming Technology',
    image: '/About/jounery/1990.png',
    alt: 'Early manufacturing facility and precision sealing operations',
  },
  {
    year: '1992',
    title: 'Expansion of Laminated Liners',
    description:
      'Upgraded to Co-extruded 3-layer EPE Cap Seals with CO₂ Gas Forming Technology.\nCompany was recognized with India Star Merit Award for Innovative Packaging.',
    image: '/About/jounery/1992.png',
    alt: 'Laminated liner production and quality inspection',
  },
  {
    year: '1994',
    title: 'Indigenous IHS & ISO Accreditation',
    description:
      'Successfully transitioned from Freon gas to CO2 gas foaming technology with aid from UNESCO. ',
    image: '/About/jounery/1994.png',
    alt: 'Aluminium foil induction heat seal liner manufacturing plant',
  },
  {
    year: '1995',
    title: 'Indigenous IHS & ISO Accreditation',
    description:
      'Successfully transitioned from Freon gas to CO2 gas foaming technology with aid from UNESCO. ',
    image: '/home/industry.png',
    alt: 'Aluminium foil induction heat seal liner manufacturing plant',
  },
  {
    year: '2003',
    title: 'US FDA DMF & Cleanroom Line',
    description:
      'Commissioned dedicated cleanroom manufacturing and achieved US FDA Drug Master File (DMF) registration to support regulated global pharmaceutical exports.',
    image: '/About/why2.png',
    alt: 'Cleanroom pharmaceutical liner production line',
  },
  {
    year: '2007',
    title: 'ISO 22000:2018 & Global Reach',
    description:
      'Upgraded food-safety and hygiene management systems to ISO 22000:2018, expanding exports to 25+ countries with custom-printed tamper-evident closures.',
    image: '/home/Foil Liners and Sealed Glass Jar.png',
    alt: 'Food-grade foil liners and sealed glass jar packaging',
  },
  {
    year: '2009',
    title: 'Trusted Global Sealing Partner',
    description:
      'Delivering billions of induction, non-induction, and specialty laminated liners annually with automated inspection, R&D innovation, and 100+ industrial partners.',
    image: '/home/Cobalt Bottle and Silver Heat Seal Liners.png',
    alt: 'Modern induction heat seal liners and cobalt bottle closure',
  },
  {
    year: '2010',
    title: 'Indigenous IHS & ISO Accreditation',
    description:
      'Successfully transitioned from Freon gas to CO2 gas foaming technology with aid from UNESCO. ',
    image: '/home/industry.png',
    alt: 'Aluminium foil induction heat seal liner manufacturing plant',
  },
  {
    year: '2011',
    title: 'Indigenous IHS & ISO Accreditation',
    description:
      'Successfully transitioned from Freon gas to CO2 gas foaming technology with aid from UNESCO. ',
    image: '/home/industry.png',
    alt: 'Aluminium foil induction heat seal liner manufacturing plant',
  },
  {
    year: '2012-13',
    title: 'Indigenous IHS & ISO Accreditation',
    description:
      'Successfully transitioned from Freon gas to CO2 gas foaming technology with aid from UNESCO. ',
    image: '/home/industry.png',
    alt: 'Aluminium foil induction heat seal liner manufacturing plant',
  },
  {
    year: '2013-14',
    title: 'Indigenous IHS & ISO Accreditation',
    description:
      'Successfully transitioned from Freon gas to CO2 gas foaming technology with aid from UNESCO. ',
    image: '/home/industry.png',
    alt: 'Aluminium foil induction heat seal liner manufacturing plant',
  },
  {
    year: '2017',
    title: 'Indigenous IHS & ISO Accreditation',
    description:
      'Successfully transitioned from Freon gas to CO2 gas foaming technology with aid from UNESCO. ',
    image: '/home/industry.png',
    alt: 'Aluminium foil induction heat seal liner manufacturing plant',
  },
  {
    year: '2018',
    title: 'Indigenous IHS & ISO Accreditation',
    description:
      'Successfully transitioned from Freon gas to CO2 gas foaming technology with aid from UNESCO. ',
    image: '/home/industry.png',
    alt: 'Aluminium foil induction heat seal liner manufacturing plant',
  },
  {
    year: '2019',
    title: 'Indigenous IHS & ISO Accreditation',
    description:
      'Successfully transitioned from Freon gas to CO2 gas foaming technology with aid from UNESCO. ',
    image: '/home/industry.png',
    alt: 'Aluminium foil induction heat seal liner manufacturing plant',
  },
]

const VISIBLE_WINDOW = 5

export default function OurJourneySection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRef = useRef(null)
  const contentRef = useRef(null)

  const total = milestones.length
  const activeMilestone = milestones[activeIndex]
  const nextIndex = (activeIndex + 1) % total
  const nextMilestone = milestones[nextIndex]

  // Compute a 5-year sliding window centered on activeIndex
  const half = Math.floor(VISIBLE_WINDOW / 2)
  let windowStart = Math.max(0, activeIndex - half)
  if (windowStart + VISIBLE_WINDOW > total) {
    windowStart = Math.max(0, total - VISIBLE_WINDOW)
  }
  const visibleMilestones = milestones
    .slice(windowStart, windowStart + VISIBLE_WINDOW)
    .map((item, offset) => ({ ...item, idx: windowStart + offset }))

  const progressPct = ((activeIndex + 1) / total) * 100

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total)
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('[data-journey-enter]', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!contentRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform',
        },
      )
    }, contentRef)

    return () => ctx.revert()
  }, [activeIndex])

  return (
    <section
      id="our-journey"
      ref={sectionRef}
      className="relative isolate flex min-h-[500px] items-center overflow-hidden bg-slate-950 py-10 sm:min-h-[540px] sm:py-12 lg:min-h-[560px] lg:py-14"
    >
      {/* Full-Bleed Cross-Fading Milestone Background Photography */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
        {milestones.map((item, idx) => (
          <img
            key={item.year}
            src={item.image}
            alt={item.alt}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-out ${
              activeIndex === idx ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      {/* Cinematic Dark Vignette & Left-to-Right Readability Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/92 via-slate-950/75 to-slate-950/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/50"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Top Row: Section Tag */}
        <div
          data-journey-enter
          className="flex items-center justify-between gap-4"
        >
          <SectionTag>Our Journey</SectionTag>
        </div>

        {/* Center Stage: Left Vertical Year Rail + Active Milestone Content */}
        <div
          data-journey-enter
          className="grid items-center gap-8 lg:grid-cols-[120px_1fr] lg:gap-14"
        >
          {/* Left Vertical Year Rail (Desktop) */}
          <div className="hidden lg:flex lg:flex-col lg:items-center">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous milestone"
              className="mb-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 15l7-7 7 7"
                />
              </svg>
            </button>

            <div className="flex flex-col items-center">
              {visibleMilestones.map((item, pos) => {
                const isActive = item.idx === activeIndex
                return (
                  <div key={item.year} className="flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(item.idx)}
                      aria-pressed={isActive}
                      className={`relative cursor-pointer px-2 py-1 text-center font-display transition-all duration-300 focus:outline-none ${
                        isActive
                          ? 'text-lg font-extrabold tracking-tight text-brand-red'
                          : 'text-sm font-semibold text-white/75 hover:text-white'
                      }`}
                    >
                      {item.year}
                    </button>

                    {pos < visibleMilestones.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="my-1.5 h-5 w-px bg-white/30"
                      />
                    )}
                  </div>
                )
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next milestone"
              className="mt-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>

          {/* Mobile / Tablet Year Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:hidden">
            {milestones.map((item, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={item.year}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                    isActive
                      ? 'border-brand-red bg-brand-red text-white'
                      : 'border-white/25 bg-white/5 text-white/80 hover:border-white/50 hover:text-white'
                  }`}
                >
                  {item.year}
                </button>
              )
            })}
          </div>

          {/* Active Milestone Content */}
          <div ref={contentRef} className="max-w-xl">
            {/* Giant Hollow Outlined Year */}
            <div className="font-display text-5xl leading-none font-extrabold tracking-tight text-transparent [-webkit-text-stroke:1.8px_#ef4444] sm:text-6xl lg:text-[4.5rem]">
              {activeMilestone.year}
            </div>

            {/* Milestone Title */}
            <h2 className="mt-3 text-xl font-bold tracking-tight text-white sm:text-2xl">
              {activeMilestone.title}
            </h2>

            {/* Milestone Description */}
            <p className="mt-2.5 whitespace-pre-line font-sans text-sm leading-relaxed text-slate-200 sm:text-base">
              {activeMilestone.description}
            </p>

            {/* Next Milestone Action Link */}
            <button
              type="button"
              onClick={goNext}
              className="group mt-5 inline-flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-brand-red transition-colors hover:text-white"
            >
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 12h14M13 6l6 6-6 6"
                />
              </svg>
              <span>
                {nextMilestone.year} &mdash; {nextMilestone.title}
              </span>
            </button>
          </div>
        </div>

        {/* Bottom Progress Indicator + Counter */}
        <div
          data-journey-enter
          className="flex flex-wrap items-center justify-between gap-4 pt-2"
        >
          <div className="flex flex-col gap-2">
            <span className="font-sans text-xs font-semibold tracking-wider text-white/80">
              {activeIndex + 1} / {total}
            </span>
            <svg
              viewBox="0 0 100 2"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="h-[3px] w-56 sm:w-64"
            >
              <rect
                x="0"
                y="0"
                width="100"
                height="2"
                fill="rgba(255,255,255,0.28)"
              />
              <rect
                x="0"
                y="0"
                width={progressPct}
                height="2"
                fill="#ef4444"
              />
            </svg>
          </div>

          {/* All Years Quick Jump Pills (Desktop) */}
          <div className="hidden flex-wrap items-center gap-1.5 lg:flex">
            {milestones.map((item, idx) => (
              <button
                key={item.year}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Jump to ${item.year}`}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                  activeIndex === idx
                    ? 'w-6 bg-brand-red'
                    : 'w-1.5 bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
