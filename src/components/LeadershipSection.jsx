import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTag from './SectionTag'

gsap.registerPlugin(ScrollTrigger)

function PackagingSealIcon({
  size = 64,
  color = '#D6282D',
  strokeWidth = 2.5,
  className = '',
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Aluminium foil seal stack */}
      <ellipse
        cx="32"
        cy="17"
        rx="22"
        ry="8"
        stroke={color}
        strokeWidth={strokeWidth}
      />

      <path
        d="M10 17V25C10 29.4 19.8 33 32 33S54 29.4 54 25V17"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />

      <path
        d="M10 25V33C10 37.4 19.8 41 32 41S54 37.4 54 33V25"
        stroke={color}
        strokeWidth={strokeWidth}
      />

      <path
        d="M10 33V41C10 45.4 19.8 49 32 49S54 45.4 54 41V33"
        stroke={color}
        strokeWidth={strokeWidth}
      />

      {/* Top foil detail */}
      <path
        d="M32 9V25M26 19L32 25L38 19"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Seal edge */}
      <path
        d="M10 41V47C10 51.4 19.8 55 32 55S54 51.4 54 47V41"
        stroke={color}
        strokeWidth={strokeWidth}
      />
    </svg>
  )
}

export default function LeadershipSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!sectionRef.current) return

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
        '[data-leader-header]',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, clearProps: 'transform' },
        0.1,
      )
        .fromTo(
          '[data-leader-portrait]',
          { x: -32, opacity: 0, scale: 0.96 },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 1.25,
            clearProps: 'transform',
          },
          '-=0.7',
        )
        .fromTo(
          '[data-leader-card]',
          { x: 32, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.25, clearProps: 'transform' },
          '-=0.95',
        )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="leadership"
      className="relative isolate overflow-hidden border-t border-white/10 bg-slate-950 pt-8 pb-10 sm:pt-10 sm:pb-12 lg:pt-12 lg:pb-14"
    >
      {/* Full-Bleed Industrial Background Image */}
      <img
        src="/About/leadership/back.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-right opacity-25"
      />

      {/* Dark Atmospheric Readability Gradient & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 -z-10 h-72 w-72 rounded-full bg-brand-red/12 blur-3xl"
      />

      {/* Bottom Curved Red Wave Ribbon */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 -z-10 h-10 w-full sm:h-14"
      >
        <path
          d="M0,24 C260,104 640,115 980,84 C1210,63 1350,26 1440,6 L1440,120 L0,120 Z"
          fill="#ef4444"
          fillOpacity="0.12"
        />
        <path
          d="M0,52 C320,118 720,115 1100,78 C1270,62 1370,38 1440,22 L1440,120 L0,120 Z"
          fill="#dc2626"
          fillOpacity="0.58"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <div data-leader-header className="mx-auto max-w-3xl text-center">
          <div className="inline-block">
            <SectionTag>Our Leadership</SectionTag>
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl lg:leading-[1.15]">
            The Vision Behind{' '}
            <span className="text-brand-red">Vora Seal Packaging</span>
          </h2>
          
        </div>

        {/* Leader Portrait + Bio Card Showcase */}
        <div className="mx-auto mt-5 grid max-w-6xl items-center gap-6 lg:mt-7 lg:grid-cols-12 lg:gap-0">
          {/* Left Column: Portrait over Layered Red + Silver-White Skewed Backdrop */}
          <div
            data-leader-portrait
            className="relative z-20 mx-auto flex w-full max-w-[340px] items-end justify-center sm:max-w-[380px] lg:col-span-5 lg:max-w-none"
          >
            {/* Outer Red Offset Skewed Frame */}
            <div
              aria-hidden="true"
              className="absolute bottom-1 left-3 right-5 h-[74%] -skew-x-6 -translate-y-1.5 rounded-3xl bg-gradient-to-br from-brand-red via-brand-red to-brand-red-dark shadow-[0_20px_45px_rgba(220,38,38,0.35)] sm:left-5 sm:right-7"
            />
            {/* Inner Silver-White Textured Skewed Card */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-5 right-3 h-[73%] -skew-x-6 overflow-hidden rounded-3xl border border-white/80 bg-gradient-to-br from-white via-slate-100 to-slate-200 shadow-[0_14px_34px_rgba(15,23,42,0.22)] sm:left-7 sm:right-5"
            >
              <svg
                viewBox="0 0 400 260"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="h-full w-full opacity-75"
              >
                <path
                  d="M0,180 C110,120 230,210 400,60 L400,260 L0,260 Z"
                  fill="#e2e8f0"
                  fillOpacity="0.55"
                />
                <path
                  d="M0,130 C140,70 250,170 400,20 L400,95 C260,210 140,125 0,190 Z"
                  fill="#ffffff"
                  fillOpacity="0.85"
                />
              </svg>
            </div>
            <img
              src="/About/leadership/vora.png"
              alt="Mr. Pankaj Vora — Founder & Chairman of Vora Seal Packaging"
              className="relative z-10 h-[270px] w-auto -translate-y-3 object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.55)] sm:h-[310px] sm:-translate-y-2 lg:h-[340px]"
            />
          </div>

          {/* Right Column: Editorial Bio Card */}
          <div
            data-leader-card
            className="relative z-10 lg:col-span-7 lg:-ml-10"
          >
            <div className="rounded-3xl border border-white/20 bg-gradient-to-b from-slate-800/70 via-slate-900/80 to-slate-950/90 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-md sm:p-7 lg:max-w-[580px] lg:py-8 lg:pr-9 lg:pl-16">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
                {/* Left Packaging Seal Icon + Vertical Divider */}
                <div className="flex items-center gap-4 sm:flex-col sm:items-center sm:border-r sm:border-white/15 sm:pr-6 sm:pt-1">
                  <PackagingSealIcon
                    size={48}
                    className="h-11 w-11 shrink-0 sm:h-12 sm:w-12"
                  />
                </div>

                {/* Name, Role & Bio */}
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-[2.1rem]">
                        Mr. Pankaj Vora
                      </h3>
                      <p className="mt-1 text-base font-bold text-brand-red sm:text-lg">
                        Founder &amp; Chairman
                      </p>
                    </div>

                    <a
                      href="https://www.linkedin.com/in/pankaj-vora-544625177/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Mr. Pankaj Vora on LinkedIn"
                      title="Connect on LinkedIn"
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#0A66C2]/80 bg-[#0A66C2] text-white shadow-[0_8px_22px_rgba(10,102,194,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#004182] hover:shadow-[0_12px_28px_rgba(10,102,194,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A66C2]"
                    >
                      <svg
                        className="h-6 w-6"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                      </svg>
                    </a>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mt-3 block h-1 w-14 rounded-full bg-brand-red"
                  />
                  <p className="mt-4 font-sans text-sm leading-relaxed text-slate-300 sm:text-base">
                    The visionary behind Vora Seal Packaging, Mr. Pankaj Vora has
                    been instrumental in shaping the company’s growth, with a
                    strong focus on innovation, quality and long-term customer
                    relationships.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
