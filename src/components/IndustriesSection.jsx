import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTag from './SectionTag'

gsap.registerPlugin(ScrollTrigger)

const industries = [
  {
    name: 'Food Industry',
    image: '/home/food.png',
    icon: (
      <svg
        className="h-4 w-4 shrink-0 text-brand-red"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
        <path d="M7 2v20" />
        <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
      </svg>
    ),
  },
  {
    name: 'Dairy Industry',
    image: '/home/dairy.png',
    icon: (
      <svg
        className="h-4 w-4 shrink-0 text-brand-red"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M8 2h8" />
        <path d="M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2" />
        <path d="M7 15a6.472 6.472 0 0 1 5 0 6.47 6.47 0 0 0 5 0" />
      </svg>
    ),
  },
  {
    name: 'Lubricant Oil Industry',
    image: '/home/oil.png',
    icon: (
      <svg
        className="h-4 w-4 shrink-0 text-brand-red"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        <path d="M10 14a2 2 0 0 0 2 2" />
      </svg>
    ),
  },
  {
    name: 'Edible Oil Industry',
    image: '/home/edible.png',
    icon: (
      <svg
        className="h-4 w-4 shrink-0 text-brand-red"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
  {
    name: 'Pharma Industry',
    image: '/home/pharma.png',
    icon: (
      <svg
        className="h-4 w-4 shrink-0 text-brand-red"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
        <path d="m8.5 8.5 7 7" />
      </svg>
    ),
  },
  {
    name: 'Cosmetic Industry',
    image: '/home/cosmatic.png',
    icon: (
      <svg
        className="h-4 w-4 shrink-0 text-brand-red"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 10h14v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-9Z" />
        <path d="M7 10V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3" />
        <path d="M5 14h14" />
      </svg>
    ),
  },
]

export default function IndustriesSection() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              once: true,
            },
          },
        )
      }

      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.querySelectorAll('[data-industry-card]'),
          { y: 36, scale: 0.96, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.95,
            stagger: 0.12,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 84%',
              once: true,
            },
          },
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="industries"
      className="relative overflow-hidden border-t border-brand-grey-border/70 bg-gradient-to-b from-brand-grey-light/50 via-brand-white to-brand-grey-light/60 py-10 sm:py-12 lg:py-14"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headerRef} className="mx-auto max-w-3xl text-center">
          <div>
            <SectionTag>Industries We Serve</SectionTag>
          </div>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-4xl">
            Closure Solutions{' '}
            <span className="text-brand-red">For Every Sector</span>
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-brand-grey sm:text-base">
            Engineered induction seals and tamper-evident closures tailored to
            protect freshness, safety, and brand integrity across a wide range
            of industries.
          </p>

         
        </div>

        {/* 3x2 Industry Cards Grid */}
        <div
          ref={gridRef}
          className="mx-auto mt-8 grid max-w-6xl gap-x-5 gap-y-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-6"
        >
          {industries.map((item) => (
            <a
              key={item.name}
              data-industry-card
              href="#industries"
              className="group relative flex flex-col rounded-2xl bg-white p-1.5 pb-3 shadow-[0_12px_32px_rgba(15,23,42,0.08)] ring-1 ring-brand-grey-border/75 transition-all duration-300 hover:-translate-y-1.5 hover:ring-brand-red/40 hover:shadow-[0_20px_42px_rgba(214,40,45,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
            >
              {/* Photo Frame */}
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-brand-grey-light">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Overlapping Label Pill */}
              <div className="relative z-10 mx-auto -mt-5 mb-2 inline-flex w-fit max-w-[84%] items-center justify-center gap-2 overflow-hidden rounded-full border border-brand-grey-border/80 bg-white px-4 py-1.5 shadow-[0_8px_22px_rgba(15,23,42,0.12)] transition-all duration-300 group-hover:border-brand-red group-hover:bg-brand-red group-hover:shadow-[0_10px_24px_rgba(214,40,45,0.28)] [&_svg]:transition-colors [&_svg]:duration-300 group-hover:[&_svg]:text-white">
                {item.icon}
                <h3 className="font-display text-xs font-bold tracking-tight text-brand-grey-dark transition-colors duration-300 group-hover:text-white sm:text-sm">
                  {item.name}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
