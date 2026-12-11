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
  title: 'Easy Squeeze Cosmetic Tube Manufacturing',
  description:
    'Expanded into manufacturing Easy Squeeze Tubes for cosmetics, First in India',
  image: '/About/jounery/1995.png',
  alt: 'Easy squeeze cosmetic tube manufacturing and industrial production line',
},
  {
  year: '2003',
  title: 'Strategic Divestment of Tube Division',
  description:
    'Divested Tube division to a European Investment Banking Group',
  image: '/About/jounery/2003.png',
  alt: 'Cosmetic tube manufacturing division and European industrial business transition',
},
  {
    year: '2007',
    title: 'ISO 22000:2018 & Global Reach',
    description:
      'Introduced Aluminium Foil Induction Heat Seal Cap Liners to broaden product range. ',      
    image: '/About/jounery/2007.png',
    alt: 'Food-grade foil liners and sealed glass jar packaging',
  },
  {
  year: '2009',
  title: 'Indigenous Manufacturing & Global Expansion',
  description:
    'Established plant for Aluminium Foil IHS Cap Liners with indigenous technology, leading to international exports. We doubled production with cutting-edge BOEPE technology for EPE Cap Seals and achieved ISO 9000-2008 quality accreditation.',
  image: '/About/jounery/2009.png',
  alt: 'Aluminium foil induction heat seal cap liners and EPE cap seal manufacturing with advanced indigenous technology',
},
  {
  year: '2010',
  title: 'Advanced EPE Manufacturing & Global Recognition',
  description:
    'Installed state-of-the-art EPE Cap Seal extrusion line, aligning with global quality standards. We Proudly exhibited our products at Rosupack Moscow, getting a huge response.',
  image: '/About/jounery/2010.png',
  alt: 'Advanced EPE cap seal extrusion manufacturing line and packaging products showcased at Rosupack Moscow',
},
  {
    year: '2011',
    title: 'Global Product Showcase & US Export Readiness',
    description:
      'We showcased new products at the Interpack Exhibition 2011, generating significant interst, and initiated a process to obtain Drug Manufacturing File Nos. (DMF) for export to the USA. ',
    image: '/About/jounery/2011.png',
    alt: 'Packaging products showcased at Interpack Exhibition 2011, highlighting innovation and preparation for US pharmaceutical exports through Drug Master File (DMF) registration.',
  },
  {
    year: '2012-13',
    title: 'European Technology Investment & Global Expansion',
    description:
      'Planned import of equipment from Europe to enhance capacity and product quality, aiming for Global expansion ',
    image: '/About/jounery/2012-13.png',
    alt: 'Advanced European manufacturing equipment planned for installation to increase production capacity, improve product quality, and support global expansion.',
  },
  {
    year: '2013-14',
    title: 'ISO 22000 Certification & Global Market Recognition',
    description:'The Company received ISO 22000:2005 accreditation & also got all its products namely expanded polyethylene cap liners registered with DMF / US FDA. The company also exhibited its products at the Interpack 2014 Dusseldorf & received an overwhelming response & many new customers. The company is now a member of SEDEX.',
    image: '/About/jounery/2013-14.png',
    alt: 'Expanded polyethylene cap liners registered with DMF and US FDA, showcased at Interpack 2014 in Düsseldorf, following ISO 22000:2005 accreditation and SEDEX membership.',
  },
  {
    year: '2017',
    title: 'Membrane Separation Induction Seal Innovation',
    description:
      'Successful Development of Membrane Separation Induction Seals for Coffee Jars & Pharmaceutical & Food Containers.',
    image: '/About/jounery/2017.png',
    alt: 'Membrane separation induction seals developed for coffee jars, pharmaceutical containers, and food packaging applications.',
  },
  {
    year: '2018',
    title: 'FSSC 22000 Accreditation & Advanced Induction Seal Development',
    description:
      'Successful Development of Lift Off seal Under Development of Vented Induction Seals for Agro Products. Accredited FSSC22000 & products registered with DMF since 2013. ',
    image: '/About/jounery/2018.png',
    alt: 'Lift-off seals developed alongside vented induction seals for agricultural products, supported by FSSC 22000 accreditation and DMF product registrations.',
  },
  {
    year: '2019',
    title: 'Advanced Tandem Extrusion & Lift-Off Seal Innovation',
    description:
      'The Company added another extrusion line to manufacture Coextruded Exapnded Polyethylene Foam with a complete internally designed Tandem Extrusion Line to produce a 1200mm width sheet with a 50% increased machine capacity. The company has also added a new induction seal product line called Lift Off Seals used Specially in dairy and food products, similar to the patented Lift & Peel manufactured by Selig Inc., USA. This product is under testing at Sligan Closures UK.',
    image: '/About/jounery/2019.png',
    alt: 'High-capacity tandem extrusion line producing 1200mm-wide co-extruded expanded polyethylene foam sheets, alongside the development of Lift-Off induction seals for dairy and food packaging.',
  },
]

const VISIBLE_WINDOW = 5

export default function OurJourneySection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRef = useRef(null)
  const contentRef = useRef(null)
  const isFirstRender = useRef(true)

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

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total)
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, 4000)
    return () => window.clearTimeout(timer)
  }, [activeIndex, total])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })

      // 1. Background image appears first with a slow, smooth zoom-in
      tl.fromTo(
        '[data-journey-bg]',
        { opacity: 0, scale: 0.96 },
        {
          opacity: 1,
          duration: 1.1,
          ease: 'power2.out',
          force3D: true,
        },
        0,
      )
        .to(
          '[data-journey-bg]',
          {
            scale: 1.05,
            duration: 3.0,
            ease: 'power1.out',
            force3D: true,
          },
          0,
        )
        // 2. After background image appears, text enters slowly and smoothly (GPU-only)
        .fromTo(
          '[data-journey-tag]',
          { x: -24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.2,
            force3D: true,
            clearProps: 'transform',
          },
          0.85,
        )
        .fromTo(
          '[data-journey-rail-item]',
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            stagger: 0.12,
            force3D: true,
            clearProps: 'transform',
          },
          1.0,
        )
        .fromTo(
          '[data-journey-year]',
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.35,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform',
          },
          1.1,
        )
        .fromTo(
          ['[data-journey-title]', '[data-journey-desc]', '[data-journey-next]'],
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.25,
            stagger: 0.2,
            ease: 'power2.out',
            force3D: true,
            clearProps: 'transform',
          },
          1.3,
        )
        .fromTo(
          '[data-journey-dot]',
          { scale: 0.4, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            stagger: 0.05,
            ease: 'back.out(1.7)',
            force3D: true,
            clearProps: 'transform',
          },
          1.6,
        )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-journey-bg-img="active"]',
        { scale: 0.98 },
        {
          scale: 1.07,
          duration: 3.0,
          ease: 'power1.out',
          force3D: true,
          overwrite: 'auto',
        },
      )

      gsap.fromTo(
        [
          '[data-journey-year]',
          '[data-journey-title]',
          '[data-journey-desc]',
          '[data-journey-next]',
        ],
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.16,
          delay: 0.35,
          ease: 'power2.out',
          force3D: true,
          clearProps: 'transform',
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [activeIndex])

  return (
    <section
      id="our-journey"
      ref={sectionRef}
      className="relative isolate flex min-h-[500px] items-center overflow-hidden bg-slate-950 py-10 sm:min-h-[540px] sm:py-12 lg:min-h-[560px] lg:py-14"
    >
      {/* Full-Bleed Cross-Fading Milestone Background Photography */}
      <div
        data-journey-bg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
      >
        {milestones.map((item, idx) => (
          <img
            key={item.year}
            data-journey-bg-img={activeIndex === idx ? 'active' : 'inactive'}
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
          data-journey-tag
          className="flex items-center justify-between gap-4 pl-2 sm:pl-4 lg:pl-7"
        >
          <SectionTag textClassName="text-base font-bold sm:text-lg lg:text-xl">
            Our Journey
          </SectionTag>
        </div>

        {/* Center Stage: Left Vertical Year Rail + Active Milestone Content */}
        <div className="grid items-center gap-8 lg:grid-cols-[120px_1fr] lg:gap-14">
          {/* Left Vertical Year Rail (Desktop) */}
          <div className="hidden lg:flex lg:flex-col lg:items-center">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous milestone"
              className="mb-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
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
                  <div
                    key={item.year}
                    data-journey-rail-item
                    className="flex flex-col items-center"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveIndex(item.idx)}
                      aria-pressed={isActive}
                      className={`relative cursor-pointer px-2 py-1 text-center font-display transition-all duration-300 focus:outline-none ${
                        isActive
                          ? 'text-xl font-extrabold tracking-tight text-brand-red'
                          : 'text-base font-semibold text-white/75 hover:text-white'
                      }`}
                    >
                      {item.year}
                    </button>

                    {pos < visibleMilestones.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="my-2 h-6 w-px bg-white/30"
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
              className="mt-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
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
          <div ref={contentRef} className="max-w-2xl">
            {/* Giant Hollow Outlined Year */}
            <div className="overflow-hidden">
              <div
                data-journey-year
                className="font-display text-6xl leading-none font-extrabold tracking-tight text-transparent [-webkit-text-stroke:1.9px_#ef4444] sm:text-7xl lg:text-[5rem]"
              >
                {activeMilestone.year}
              </div>
            </div>

            {/* Milestone Title */}
            <h2
              data-journey-title
              className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-[1.65rem]"
            >
              {activeMilestone.title}
            </h2>

            {/* Milestone Description */}
            <p
              data-journey-desc
              className="mt-2.5 whitespace-pre-line font-sans text-base leading-relaxed text-slate-200 sm:text-[1.0625rem]"
            >
              {activeMilestone.description}
            </p>

            {/* Next Milestone Action Link */}
            <button
              type="button"
              data-journey-next
              onClick={goNext}
              className="group mt-5 inline-flex cursor-pointer items-center gap-2.5 text-[15px] font-semibold text-brand-red transition-colors hover:text-white"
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

        {/* Bottom Quick Jump Dots */}
        <div className="hidden flex-wrap items-center justify-end gap-1.5 pt-2 lg:flex">
          {milestones.map((item, idx) => (
            <button
              key={item.year}
              type="button"
              data-journey-dot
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
    </section>
  )
}
