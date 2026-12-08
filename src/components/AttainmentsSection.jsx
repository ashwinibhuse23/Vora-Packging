import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const attainments = [
  {
    icon: 'layers',
    image: '/home/certification/poll.png',
    text: (
      <>
        Introduced Expanded{' '}
        <strong className="font-bold text-white">Polyethylene (EPE)</strong> Cap
        seals, replacing PVC Cork Liners with Chemical Foaming Technology
      </>
    ),
  },
  {
    icon: 'trophy',
    image: '/home/certification/trophy.png',
    text: (
      <>
        Recognized with the{' '}
        <strong className="font-bold text-white">
          India Star Merit Award
        </strong>{' '}
        for Innovative Packaging by the Indian Institute of Packaging, Mumbai
      </>
    ),
  },
  {
    icon: 'badge',
    image: '/home/certification/laurel.png',
    textClassName: 'text-[16.5px]',
    text: (
      <>
        Received{' '}
        <strong className="font-bold text-white">ISO 9000-2008</strong> quality
        accreditation for our products
      </>
    ),
  },
  {
    icon: 'tube',
    image: '/home/certification/tubes.png',
    textClassName: 'text-[16.5px]',
    text: (
      <>
        Diversified into manufacturing{' '}
        <strong className="font-bold text-white">Easy Squeeze Tubes</strong> for
        cosmetics, First in India
      </>
    ),
  },
  {
    icon: 'sprout',
    image: '/home/certification/leaf.png',
    text: (
      <>
        Awarded{' '}
        <strong className="font-bold text-white">USD124,000 aid</strong> from{' '}
        <strong className="font-bold text-white">UNESCO</strong> for
        transitioning from Freon gas foaming to CO2 gas foaming technology
      </>
    ),
  },
]

function AttainmentIcon({ type }) {
  switch (type) {
    case 'layers':
      return (
        <svg
          className="h-11 w-11"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3L3 8l9 5 9-5-9-5z" stroke="#ffffff" />
          <path d="M3 12l9 5 9-5" stroke="#ef4444" />
          <path d="M3 16l9 5 9-5" stroke="#ffffff" />
        </svg>
      )
    case 'trophy':
      return (
        <svg
          className="h-11 w-11"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path
            d="M7 4h10v5a5 5 0 01-10 0V4z"
            stroke="#ffffff"
          />
          <path d="M7 6H4v2a3 3 0 003 3" stroke="#ffffff" />
          <path d="M17 6h3v2a3 3 0 01-3 3" stroke="#ffffff" />
          <path d="M12 14v5" stroke="#ffffff" />
          <path d="M8 20h8" stroke="#ffffff" />
          <path
            d="M12 6.6l.65 1.32 1.45.21-1.05 1.02.25 1.45L12 9.91l-1.3.69.25-1.45-1.05-1.02 1.45-.21L12 6.6z"
            fill="#ef4444"
          />
        </svg>
      )
    case 'badge':
      return (
        <svg
          className="h-11 w-11"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path
            d="M12 2.8l1.7 1.1 2-.3.9 1.8 1.8.8-.3 2 1.1 1.7-1.1 1.7.3 2-1.8.8-.9 1.8-2-.3L12 17.2l-1.7-1.1-2 .3-.9-1.8-1.8-.8.3-2L4.8 10l1.1-1.7-.3-2 1.8-.8.9-1.8 2 .3L12 2.8z"
            stroke="#ffffff"
          />
          <path d="M8.5 16.8L7 21.5l3.5-1.4L12 21.5" stroke="#ffffff" />
          <path d="M15.5 16.8L17 21.5l-3.5-1.4L12 21.5" stroke="#ffffff" />
          <path d="M9.6 10.2l1.6 1.6 3.3-3.3" stroke="#ef4444" strokeWidth={2.2} />
        </svg>
      )
    case 'tube':
      return (
        <svg
          className="h-11 w-11"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path
            d="M7.5 3.5h9l-1 12.2a1 1 0 01-1 .9h-5a1 1 0 01-1-.9L7.5 3.5z"
            stroke="#ffffff"
          />
          <path d="M9.5 16.8h5v2.7a.8.8 0 01-.8.8h-3.4a.8.8 0 01-.8-.8v-2.7z" fill="#ef4444" stroke="#ffffff" strokeWidth={1.2} />
        </svg>
      )
    default:
      return (
        <svg
          className="h-11 w-11"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path
            d="M12 13.5C12 9.5 9.2 6.8 5 6.5c.3 4.2 3 7 7 7z"
            fill="#ef4444"
            fillOpacity="0.35"
            stroke="#ffffff"
          />
          <path
            d="M12 13.5c0-4 2.8-6.7 7-7-.3 4.2-3 7-7 7z"
            fill="#ef4444"
            fillOpacity="0.35"
            stroke="#ffffff"
          />
          <path d="M12 13v8" stroke="#ffffff" />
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
      className="relative mt-8 overflow-hidden border-t border-white/10 bg-slate-950 py-10 sm:mt-10 sm:py-12 lg:mt-12 lg:py-14"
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
        {/* Heading */}
        <div ref={headingRef} className="mb-7 sm:mb-9">
          <h2 className="text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
            Attainments
          </h2>
        </div>

        {/* 5 Dark Glass Cards Row */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4"
        >
          {attainments.map((item, index) => (
            <div
              key={index}
              data-attainment-card
              className="group relative flex min-h-[280px] flex-col items-center justify-start overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-slate-800/55 via-slate-900/75 to-slate-950/90 px-4 pt-7 pb-8 text-center shadow-[0_14px_32px_rgba(0,0,0,0.55)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:border-white/25"
            >
              {/* Subtle Background Image */}
              <img
                src={item.image}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-20 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:opacity-30"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-950/70 to-slate-950/90 backdrop-blur-[1.5px]"
              />

              {/* Top White/Silver Glass Rim Highlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/85 to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 left-1/2 h-4 w-28 -translate-x-1/2 rounded-full bg-white/25 blur-md"
              />

              {/* Bottom Red Neon Rim Glow */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-brand-red to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 left-1/2 h-7 w-36 -translate-x-1/2 rounded-full bg-brand-red/55 blur-lg transition-opacity duration-500 group-hover:opacity-100"
              />

              {/* Card Content */}
              <div
                data-attainment-content
                className="relative z-10 flex flex-col items-center"
              >
                <div className="mb-4 transition-transform duration-300 group-hover:scale-110">
                  <AttainmentIcon type={item.icon} />
                </div>
                <p
                  className={`leading-[1.48] font-normal text-slate-200 ${
                    item.textClassName ?? 'text-[15.5px]'
                  }`}
                >
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
