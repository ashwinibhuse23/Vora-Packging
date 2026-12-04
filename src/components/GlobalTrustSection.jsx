import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectors = [
  { name: 'Pharma', icon: 'pharma' },
  { name: 'Cosmetics', icon: 'cosmetics' },
  { name: 'Food & Beverages', icon: 'food' },
  { name: 'Lubricants', icon: 'lubricants' },
  { name: 'Pesticides', icon: 'pesticides' },
  { name: 'Agro Chemical', icon: 'agro' },
]

function SectorIcon({ type }) {
  switch (type) {
    case 'pharma':
      return (
        <svg
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.5 6.5l7 7a3.536 3.536 0 01-5 5l-7-7a3.536 3.536 0 015-5z"
          />
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 11.5l4-4" />
        </svg>
      )
    case 'cosmetics':
      return (
        <svg
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 12h12v5a3 3 0 01-3 3H9a3 3 0 01-3-3v-5z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 12V9.5c0-1 1.5-2 4-2s4 1 4 2V12"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 7.5c0-1.5 1-2.5 2-3"
          />
        </svg>
      )
    case 'food':
      return (
        <svg
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7 8h10l-1.2 11a1.5 1.5 0 01-1.5 1.3H9.7A1.5 1.5 0 018.2 19L7 8z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 8l1.5-4.5L16 3"
          />
        </svg>
      )
    case 'lubricants':
      return (
        <svg
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3.5C9 7.8 6.5 10.8 6.5 14a5.5 5.5 0 0011 0c0-3.2-2.5-6.2-5.5-10.5z"
          />
        </svg>
      )
    case 'pesticides':
      return (
        <svg
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 19V9m0 5c-4.5 0-7-2.5-7-6 3.5 0 6 1.5 7 4m0 2c4.5 0 7-2.5 7-6-3.5 0-6 1.5-7 4"
          />
        </svg>
      )
    default:
      return (
        <svg
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 3h6m-5 0v5.2l-4.2 7.3A2.5 2.5 0 008 19h8a2.5 2.5 0 002.2-3.5L14 8.2V3"
          />
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.5h9" />
        </svg>
      )
  }
}

export default function GlobalTrustSection() {
  const sectionRef = useRef(null)
  const textColRef = useRef(null)
  const bottomRowRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      })

      tl.fromTo(
        textColRef.current,
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.4 },
      )

      if (bottomRowRef.current) {
        tl.fromTo(
          bottomRowRef.current.querySelectorAll('[data-trust-item]'),
          { y: 24, scale: 0.9, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 1.0,
            stagger: 0.1,
            ease: 'power2.out',
          },
          '-=0.9',
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="global-trust"
      className="relative isolate overflow-hidden border-t border-brand-grey-border/70 bg-brand-white py-12 sm:py-16 lg:py-20"
    >
      {/* Full-Bleed Background Image */}
      <img
        src="/home/industry.png"
        alt="Vora Seal products across global industries"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-right"
      />

      {/* Mobile-only subtle legibility gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-white/95 via-brand-white/80 to-brand-white/40 lg:hidden"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top-Left Text Block */}
        <div ref={textColRef} className="max-w-lg lg:max-w-xl">
          <div className="flex items-stretch gap-4">
            <span
              aria-hidden="true"
              className="w-1.5 shrink-0 rounded-full bg-brand-red"
            />
            <h2 className="text-3xl font-extrabold tracking-tight text-brand-grey-dark sm:text-4xl lg:text-[2.5rem] lg:leading-[1.14]">
              Seals Trusted by
              <br />
              Industries <span className="text-brand-red">Globally</span>
            </h2>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-brand-grey-dark/85 sm:text-[15px]">
            Our seals have been accepted widely by various industries worldwide,
            including Pharma, Cosmetics, Food &amp; Beverages, Lubricants,
            Pesticides and Agro chemical. We export to the Asia, Middle East,
            Russia, and Europe. Indian pharmaceutical firms exporting in many
            parts of the country, require DMF registration for all packaging
            materials that come in direct contact with bottle contents. Thus,
            having the accordance of Drug Manufacturing File Numbers (DMF) for
            our entire product line enabled us to export cap seals to
            pharmaceutical companies.
          </p>
        </div>

        {/* Bottom Row: DMF Registered Badge + 6 Industry Icon Circles */}
        <div
          ref={bottomRowRef}
          className="mt-10 flex flex-wrap items-center gap-6 sm:gap-8"
        >
          {/* DMF Registered Gold & Red Seal Badge */}
          <div
            data-trust-item
            className="relative flex flex-col items-center pr-2"
          >
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-4 border-amber-400 bg-gradient-to-b from-brand-red to-brand-red-dark p-1 text-center shadow-lg ring-2 ring-amber-200">
              <div className="flex flex-col items-center justify-center text-brand-white">
                <span className="text-lg font-extrabold leading-none tracking-wide">
                  DMF
                </span>
                <span className="mt-0.5 text-[10px] font-semibold tracking-wide">
                  Registered
                </span>
                <svg
                  className="mt-1 h-4 w-4 text-brand-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            </div>
            {/* Ribbon Tails */}
            <div className="-mt-2 flex gap-2">
              <span className="h-5 w-4 -skew-x-12 rounded-b-xs bg-brand-red-dark shadow-xs" />
              <span className="h-5 w-4 skew-x-12 rounded-b-xs bg-brand-red shadow-xs" />
            </div>
          </div>

          <span
            aria-hidden="true"
            className="hidden h-16 w-px bg-brand-grey-border sm:block"
          />

          {/* 6 Circular Industry Icons */}
          <div className="flex flex-wrap items-start gap-5 sm:gap-7">
            {sectors.map((sector) => (
              <div
                key={sector.name}
                data-trust-item
                className="group flex w-20 flex-col items-center text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-brand-grey-border bg-brand-white text-brand-red shadow-md transition-all duration-300 group-hover:-translate-y-1 group-hover:border-brand-red group-hover:bg-brand-red group-hover:text-brand-white">
                  <SectorIcon type={sector.icon} />
                </div>
                <span className="mt-2.5 text-xs font-bold leading-tight text-brand-grey-dark">
                  {sector.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
