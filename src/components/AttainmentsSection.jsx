import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const attainments = [
  {
    color: 'red',
    icon: 'layers',
    image: '/home/certification/poll.png',
    text: (
      <>
        Introduced Expanded Polyethylene (EPE) Cap seals, replacing PVC Cork
        Liners with Chemical Foaming Technology
      </>
    ),
  },
  {
    color: 'orange',
    icon: 'trophy',
    image: '/home/certification/trophy.png',
    text: (
      <>
        Recognized with the India Star Merit Award for Innovative Packaging by
        the Indian Institute of Packaging, Mumbai
      </>
    ),
  },
  {
    color: 'red',
    icon: 'badge',
    image: '/home/certification/laurel.png',
    text: (
      <>
        Received <strong className="font-bold">ISO 9000-2008</strong> quality
        accreditation for our products
      </>
    ),
  },
  {
    color: 'orange',
    icon: 'tube',
    image: '/home/certification/tubes.png',
    textClassName: 'text-[16.5px]',
    text: (
      <>
        Diversified into manufacturing Easy Squeeze Tubes for cosmetics,{' '}
        <strong className="font-bold">First in India</strong>
      </>
    ),
  },
  {
    color: 'red',
    icon: 'sprout',
    image: '/home/certification/leaf.png',
    text: (
      <>
        Awarded USD124,000 aid from UNESCO for transitioning from Freon gas
        foaming to CO2 gas foaming technology
      </>
    ),
  },
]

function AttainmentIcon({ type, colorClass }) {
  switch (type) {
    case 'layers':
      return (
        <svg
          className={`h-10 w-10 ${colorClass}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.9}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3L3 8l9 5 9-5-9-5z" />
          <path d="M3 12l9 5 9-5" />
          <path d="M3 16l9 5 9-5" />
        </svg>
      )
    case 'trophy':
      return (
        <svg
          className={`h-10 w-10 ${colorClass}`}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M7 4h10v2h3a1 1 0 011 1v2c0 2.6-1.8 4.7-4.3 5.2A5.5 5.5 0 0113 16.9V19h3a1 1 0 010 2H8a1 1 0 010-2h3v-2.1a5.5 5.5 0 01-3.7-2.7C4.8 13.7 3 11.6 3 9V7a1 1 0 011-1h3V4zm-2 4v1c0 1.4.8 2.6 2 3.1V8H5zm14 0h-2v4.1c1.2-.5 2-1.7 2-3.1V8zm-7-1.2l.8 1.6 1.7.2-1.2 1.2.3 1.7L12 10.7l-1.6.8.3-1.7-1.2-1.2 1.7-.2.8-1.6z" />
        </svg>
      )
    case 'badge':
      return (
        <svg
          className={`h-10 w-10 ${colorClass}`}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2.5l1.9 1.2 2.2-.3 1 2 2 .9-.3 2.2 1.2 1.9-1.2 1.9.3 2.2-2 .9-1 2-2.2-.3L12 18.3l-1.9-1.2-2.2.3-1-2-2-.9.3-2.2L4 10.4l1.2-1.9-.3-2.2 2-.9 1-2 2.2.3L12 2.5zm-1.1 10.6l4.4-4.4-1.2-1.2-3.2 3.2-1.5-1.5-1.2 1.2 2.7 2.7z" />
          <path d="M8.5 17.5L7 22l3.5-1.6L12 22v-3.5l-3.5-1zm7 0L12 18.5V22l1.5-1.6L17 22l-1.5-4.5z" />
        </svg>
      )
    case 'tube':
      return (
        <svg
          className={`h-10 w-10 ${colorClass}`}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M7.5 3h9l-1 12.5a1 1 0 01-1 1h-5a1 1 0 01-1-1L7.5 3zm2.3 2l.7 9.5h3L14.2 5H9.8zM9 17.5h6v1.5H9v-1.5zm1 2.2h4v1.3a.8.8 0 01-.8.8h-2.4a.8.8 0 01-.8-.8v-1.3z" />
        </svg>
      )
    default:
      return (
        <svg
          className={`h-10 w-10 ${colorClass}`}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 20v-7.5c0-3.5-2.6-6.3-6.5-6.5 0 3.9 2.6 6.5 6.5 6.5zm0 0v-6.5c0-3.5 2.6-6.3 6.5-6.5 0 3.9-2.6 6.5-6.5 6.5z" />
          <path
            d="M12 12v9"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </svg>
      )
  }
}

export default function AttainmentsSection() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const cardsRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'expo.out' },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      })

      tl.fromTo(
        headingRef.current,
        { y: 24, opacity: 0, filter: 'blur(6px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.4 },
      )

      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('[data-attainment-card]')
        const contents = cardsRef.current.querySelectorAll(
          '[data-attainment-content]',
        )
        const connectors = cardsRef.current.querySelectorAll(
          '[data-attainment-connector]',
        )

        tl.fromTo(
          cards,
          { y: 48, scale: 0.9, opacity: 0, filter: 'blur(6px)' },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1.5,
            stagger: 0.18,
            ease: 'expo.out',
          },
          '-=0.9',
        )

        tl.fromTo(
          contents,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.15,
            stagger: 0.18,
            ease: 'power3.out',
          },
          '<+0.25',
        )

        if (connectors.length) {
          tl.fromTo(
            connectors,
            { scaleX: 0, opacity: 0, transformOrigin: 'left center' },
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.9,
              stagger: 0.18,
              ease: 'power3.out',
            },
            '<+0.15',
          )
        }
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="attainments"
      className="relative overflow-hidden border-t border-white/10 bg-slate-950 py-10 sm:py-12 lg:py-14"
    >
      {/* Subtle Dark Theme Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-brand-red/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Shared SVG ClipPath matching the rounded hexagon frame */}
        <svg
          width="0"
          height="0"
          aria-hidden="true"
          className="pointer-events-none absolute"
        >
          <defs>
            <clipPath
              id="attainment-hex-clip"
              clipPathUnits="objectBoundingBox"
            >
              <path d="M0.45 0.03966 Q0.5 0.02069 0.55 0.03966 L0.92273 0.18103 Q0.97273 0.2 0.97273 0.24138 L0.97273 0.75862 Q0.97273 0.8 0.92273 0.81897 L0.55 0.96034 Q0.5 0.97931 0.45 0.96034 L0.07727 0.81897 Q0.02727 0.8 0.02727 0.75862 L0.02727 0.24138 Q0.02727 0.2 0.07727 0.18103 Z" />
            </clipPath>
          </defs>
        </svg>

        {/* Heading */}
        <div ref={headingRef} className="mb-7 sm:mb-9">
          <h2 className="text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
            Attainments
          </h2>
        </div>

        {/* 5 Hexagon Cards Row */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3"
        >
          {attainments.map((item, index) => {
            const isRed = item.color === 'red'
            const strokeHex = isRed ? '#ef4444' : '#fb923c'
            const iconColorClass = isRed ? 'text-red-400' : 'text-orange-400'
            const shadowClass = isRed
              ? 'drop-shadow-[0_10px_22px_rgba(239,68,68,0.22)]'
              : 'drop-shadow-[0_10px_22px_rgba(251,146,60,0.22)]'
            const connectorColor = isRed ? 'bg-red-500' : 'bg-orange-400'

            return (
              <div
                key={index}
                data-attainment-card
                className="relative flex items-center justify-center"
              >
                {/* Hexagon Card */}
                <div
                  className={`group relative flex min-h-[286px] w-full max-w-[252px] flex-col items-center justify-start px-5 pt-8 pb-8 text-center transition-transform duration-300 hover:-translate-y-1.5 ${shadowClass}`}
                >
                  {/* Clipped Background Image + Dark Smoked Glass Effect */}
                  <div className="pointer-events-none absolute inset-0 overflow-hidden [clip-path:url(#attainment-hex-clip)]">
                    <img
                      src={item.image}
                      alt=""
                      aria-hidden="true"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    {/* Dark Translucent Glass Tint with Very Slight Blur */}
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-900/55 to-slate-950/80 backdrop-blur-[1.5px] transition-opacity duration-500 group-hover:opacity-85" />
                    {/* Glossy Dark Glass Specular Reflection */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/30" />
                    <div className="absolute -top-1/2 -left-1/4 h-[140%] w-3/4 rotate-25 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                  </div>

                  {/* Rounded Hexagon SVG Border & Inner Glass Highlight */}
                  <svg
                    viewBox="0 0 220 290"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <path
                      d="M99 11.5 Q110 6 121 11.5 L203 52.5 Q214 58 214 70 L214 220 Q214 232 203 237.5 L121 278.5 Q110 284 99 278.5 L17 237.5 Q6 232 6 220 L6 70 Q6 58 17 52.5 Z"
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.2)"
                      strokeWidth="4.5"
                    />
                    <path
                      d="M99 11.5 Q110 6 121 11.5 L203 52.5 Q214 58 214 70 L214 220 Q214 232 203 237.5 L121 278.5 Q110 284 99 278.5 L17 237.5 Q6 232 6 220 L6 70 Q6 58 17 52.5 Z"
                      fill="none"
                      stroke={strokeHex}
                      strokeWidth="2.2"
                    />
                  </svg>

                  {/* Card Content */}
                  <div
                    data-attainment-content
                    className="relative z-10 flex flex-col items-center"
                  >
                    <div className="mb-3 rounded-2xl border border-white/20 bg-slate-900/70 p-2 shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <AttainmentIcon
                        type={item.icon}
                        colorClass={iconColorClass}
                      />
                    </div>
                    <p
                      className={`mt-1.5 leading-[1.45] font-semibold text-slate-100 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] ${
                        item.textClassName ?? 'text-[15.5px]'
                      }`}
                    >
                      {item.text}
                    </p>
                  </div>
                </div>

                {/* Horizontal Connector Between Hexagons (Desktop) */}
                {index < attainments.length - 1 && (
                  <div
                    data-attainment-connector
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 -right-4.5 z-20 hidden -translate-y-1/2 items-center lg:flex"
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${connectorColor}`}
                    />
                    <span className={`h-0.5 w-4 ${connectorColor}`} />
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${connectorColor}`}
                    />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
