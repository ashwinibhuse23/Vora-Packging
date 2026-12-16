import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTag from './SectionTag'

gsap.registerPlugin(ScrollTrigger)

const qualityPillars = [
  {
    title: 'Process Control',
    description: 'Systematic monitoring of manufacturing processes.',
    icon: (
      <svg
        className="h-5 w-5 text-white"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: 'Continuous Improvement',
    description: 'Kaizen-driven improvements across operations.',
    icon: (
      <svg
        className="h-5 w-5 text-white"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
        <path d="M15 9h4v4" />
      </svg>
    ),
  },
  {
    title: 'Product Consistency',
    description: 'Maintaining consistent product standards and specifications.',
    icon: (
      <svg
        className="h-5 w-5 text-white"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m12 2 9 4.5-9 4.5-9-4.5L12 2Z" />
        <path d="m3 12 9 4.5 9-4.5" />
        <path d="m3 17.5 9 4.5 9-4.5" />
      </svg>
    ),
  },
  {
    title: 'Sealing Performance',
    description:
      'Solutions designed to meet application-specific packaging requirements.',
    icon: (
      <svg
        className="h-5 w-5 text-white"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
]

function HexagonIconBadge({ children }) {
  return (
    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
      <svg
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full text-brand-red"
      >
        <polygon
          points="24,2 43,13 43,35 24,46 5,35 5,13"
          stroke="currentColor"
          strokeWidth="1.75"
          className="fill-brand-red"
        />
      </svg>
      <div className="relative z-10">{children}</div>
    </div>
  )
}

export default function CertificationSection() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const leftRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', force3D: true },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      })

      if (bgRef.current) {
        tl.fromTo(
          bgRef.current,
          { scale: 1.08, opacity: 0.7 },
          { scale: 1, opacity: 1, duration: 2.2, ease: 'power2.out' },
          0,
        )
      }

      if (leftRef.current) {
        tl.fromTo(
          leftRef.current.querySelectorAll('[data-quality-animate]'),
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.25,
            stagger: 0.18,
            clearProps: 'transform',
          },
          0.15,
        )

        tl.fromTo(
          leftRef.current.querySelectorAll('[data-quality-card]'),
          { y: 28, scale: 0.96, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 1.15,
            stagger: 0.14,
            clearProps: 'transform',
          },
          0.55,
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="certifications"
      className="relative isolate flex min-h-[380px] items-center overflow-hidden border-t border-brand-grey-border/70 bg-brand-white py-9 sm:min-h-[410px] sm:py-10 lg:min-h-[440px] lg:py-12"
    >
      {/* Full-Bleed Background Image */}
      <img
        ref={bgRef}
        src="/home/certification/certificationback.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      {/* Mobile/Tablet Legibility Overlay (Desktop shows crisp full-clarity background) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-brand-white/85 lg:hidden"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center lg:grid-cols-12">
          {/* Left Content Block */}
          <div ref={leftRef} className="lg:col-span-6 lg:pl-3 lg:pr-4">
            <div data-quality-animate>
              <SectionTag>Quality Excellence</SectionTag>
            </div>

            <h2
              data-quality-animate
              className="mt-3 text-2xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-3xl lg:whitespace-nowrap lg:text-[1.75rem] lg:leading-[1.15] xl:text-[2.05rem]"
            >
              Quality Built Into{' '}
              <span className="text-brand-red">Every Seal</span>
            </h2>

         
            <p
              data-quality-animate
              className="mt-4 max-w-xl text-sm leading-relaxed text-brand-grey sm:text-base"
            >
              At Vora Packaging, quality is embedded in every stage of
              manufacturing. Through systematic process control, continuous
              improvement and Total Quality Management (TQM), we focus on
              delivering consistent products and dependable sealing performance.
            </p>

            {/* 2x2 Quality Pillars Grid */}
            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              {qualityPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  data-quality-card
                  className="group flex items-start gap-3 rounded-2xl border border-brand-grey-border/80 bg-white/95 p-3.5 shadow-[0_8px_22px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-red/35 hover:shadow-[0_14px_30px_rgba(214,40,45,0.08)]"
                >
                  <HexagonIconBadge>{pillar.icon}</HexagonIconBadge>
                  <div>
                    <h3 className="text-xs font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-[13px]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-brand-grey sm:text-[13px]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Spacer for Product Visuals in Background Image */}
          <div className="hidden lg:col-span-6 lg:block" />
        </div>
      </div>
    </section>
  )
}
