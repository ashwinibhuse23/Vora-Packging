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
      'Established with a focused vision to manufacture reliable, precision-engineered closure sealing liners for pharmaceutical and food industries across India.',
    image: '/home/about.png',
    alt: 'Early manufacturing facility and precision sealing operations',
  },
  {
    year: '1998',
    title: 'Expansion of Laminated Liners',
    description:
      'Scaled production capabilities with multi-layer laminated and foam wadding lines, serving fast-growing FMCG, agrochemical, and nutraceutical brands.',
    image: '/About/why1.png',
    alt: 'Laminated liner production and quality inspection',
  },
  {
    year: '2009',
    title: 'Indigenous IHS & ISO Accreditation',
    description:
      'Established plant for Aluminium Foil IHS Cap Liners with indigenous technology, leading to international exports. Doubled production with BOEPE technology and achieved ISO quality accreditation.',
    image: '/home/industry.png',
    alt: 'Aluminium foil induction heat seal liner manufacturing plant',
  },
  {
    year: '2016',
    title: 'US FDA DMF & Cleanroom Line',
    description:
      'Commissioned dedicated cleanroom manufacturing and achieved US FDA Drug Master File (DMF) registration to support regulated global pharmaceutical exports.',
    image: '/About/why2.png',
    alt: 'Cleanroom pharmaceutical liner production line',
  },
  {
    year: '2020',
    title: 'ISO 22000:2018 & Global Reach',
    description:
      'Upgraded food-safety and hygiene management systems to ISO 22000:2018, expanding exports to 25+ countries with custom-printed tamper-evident closures.',
    image: '/home/Foil Liners and Sealed Glass Jar.png',
    alt: 'Food-grade foil liners and sealed glass jar packaging',
  },
  {
    year: 'Today',
    title: 'Trusted Global Sealing Partner',
    description:
      'Delivering billions of induction, non-induction, and specialty laminated liners annually with automated inspection, R&D innovation, and 100+ industrial partners.',
    image: '/home/Cobalt Bottle and Silver Heat Seal Liners.png',
    alt: 'Modern induction heat seal liners and cobalt bottle closure',
  },
]

const CX = 210
const CY = 210
const OUTER_R = 192
const INNER_R = 94
const GAP_DEG = 2.6

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  }
}

function createWedgePath(index, total) {
  const step = 360 / total
  const centerAngle = index * step
  const startAngle = centerAngle - step / 2 + GAP_DEG
  const endAngle = centerAngle + step / 2 - GAP_DEG

  const p1 = polarToCartesian(CX, CY, OUTER_R, startAngle)
  const p2 = polarToCartesian(CX, CY, OUTER_R, endAngle)
  const p3 = polarToCartesian(CX, CY, INNER_R, endAngle)
  const p4 = polarToCartesian(CX, CY, INNER_R, startAngle)

  const largeArc = endAngle - startAngle > 180 ? 1 : 0

  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${OUTER_R} ${OUTER_R} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${INNER_R} ${INNER_R} 0 ${largeArc} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    'Z',
  ].join(' ')
}

function getWedgeLabelPos(index, total) {
  const step = 360 / total
  const midR = (OUTER_R + INNER_R) / 2
  return polarToCartesian(CX, CY, midR, index * step)
}

function FactoryIcon({ className = 'h-9 w-9' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 40V22l10 6V22l10 6V16h12v24H6Z" />
      <path d="M30 16V8h6v8" />
      <path d="M33 8c0-2.5 2-4 4.5-4" />
      <path d="M12 34h4v6h-4v-6Z" />
      <path d="M21 34h4v6h-4v-6Z" />
      <path d="M30 28h4v4h-4v-4Z" />
    </svg>
  )
}

export default function OurJourneySection() {
  const [activeIndex, setActiveIndex] = useState(2)
  const sectionRef = useRef(null)

  const activeMilestone = milestones[activeIndex]
  const leftMilestones = milestones.slice(0, 3)
  const rightMilestones = milestones.slice(3, 6)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReducedMotion || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('[data-journey-animate]', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="our-journey"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-brand-grey-border/70 bg-gradient-to-b from-brand-white via-brand-white to-brand-red-light/40 py-14 sm:py-16 lg:py-20"
    >
      {/* Subtle Top-Right Soft Red Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-red/5 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div data-journey-animate className="mx-auto max-w-3xl text-center">
          <div className="inline-block">
            <SectionTag>Our Journey</SectionTag>
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-4xl">
            A Legacy of{' '}
            <span className="text-brand-red">Trust, Quality</span> and{' '}
            <span className="text-brand-red">Innovation</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-grey sm:text-base">
            Select any milestone year or ring segment to explore how Vora
            Packaging evolved into a globally trusted closure sealing partner.
          </p>
        </div>

        {/* Main Circular Ring Timeline Grid */}
        <div
          data-journey-animate
          className="mt-10 grid items-center gap-8 lg:mt-12 lg:grid-cols-[120px_minmax(320px,420px)_1fr_120px] lg:gap-6"
        >
          {/* Left Vertical Year Timeline */}
          <div className="order-2 flex justify-center lg:order-1">
            <div className="relative flex flex-row items-center gap-5 sm:gap-8 lg:flex-col lg:items-end lg:gap-10">
              {/* Vertical Connecting Line (Desktop) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-[11px] bottom-3 hidden w-0.5 bg-slate-300 lg:block"
              />
              {/* Horizontal Connecting Line (Mobile/Tablet) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-[11px] right-4 left-4 h-0.5 bg-slate-300 lg:hidden"
              />

              {leftMilestones.map((item, idx) => {
                const isActive = activeIndex === idx
                return (
                  <button
                    key={item.year}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className="group relative z-10 flex cursor-pointer flex-col-reverse items-center gap-2 focus:outline-none lg:flex-row lg:gap-4"
                  >
                    <span
                      className={`text-base font-extrabold tracking-tight transition-colors duration-200 sm:text-lg ${
                        isActive
                          ? 'text-brand-red'
                          : 'text-brand-grey-dark group-hover:text-brand-red'
                      }`}
                    >
                      {item.year}
                    </span>
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full bg-white transition-all duration-200 ${
                        isActive
                          ? 'border-[5px] border-brand-red shadow-[0_0_0_4px_rgba(220,38,38,0.16)]'
                          : 'border-2 border-slate-400 group-hover:border-brand-red'
                      }`}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          {/* Center-Left Circular Segmented Photo Ring */}
          <div className="order-1 mx-auto w-full max-w-[360px] sm:max-w-[400px] lg:order-2 lg:max-w-[420px]">
            <div className="relative aspect-square w-full rounded-full bg-white p-2 shadow-[0_20px_50px_rgba(15,23,42,0.12)] ring-1 ring-slate-200/80">
              <svg
                viewBox="0 0 420 420"
                className="h-full w-full overflow-visible"
                role="img"
                aria-label="Our Journey interactive milestone ring"
              >
                <defs>
                  {milestones.map((item, idx) => (
                    <clipPath key={item.year} id={`journey-wedge-${idx}`}>
                      <path d={createWedgePath(idx, milestones.length)} />
                    </clipPath>
                  ))}
                  <linearGradient
                    id="journey-active-grad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="55%" stopColor="#dc2626" />
                    <stop offset="100%" stopColor="#991b1b" />
                  </linearGradient>
                  <filter
                    id="journey-grayscale"
                    x="0%"
                    y="0%"
                    width="100%"
                    height="100%"
                  >
                    <feColorMatrix type="saturate" values="0.15" />
                  </filter>
                </defs>

                {milestones.map((item, idx) => {
                  const isActive = activeIndex === idx
                  const wedgePath = createWedgePath(idx, milestones.length)
                  const labelPos = getWedgeLabelPos(idx, milestones.length)

                  return (
                    <g
                      key={item.year}
                      onClick={() => setActiveIndex(idx)}
                      className="cursor-pointer transition-opacity duration-300"
                    >
                      {isActive ? (
                        <path
                          d={wedgePath}
                          fill="url(#journey-active-grad)"
                          className="transition-all duration-300"
                        />
                      ) : (
                        <g clipPath={`url(#journey-wedge-${idx})`}>
                          <image
                            href={item.image}
                            x="10"
                            y="10"
                            width="400"
                            height="400"
                            preserveAspectRatio="xMidYMid slice"
                            filter="url(#journey-grayscale)"
                          />
                          <path
                            d={wedgePath}
                            fill="rgba(15, 23, 42, 0.22)"
                            className="transition-colors duration-200 hover:fill-brand-red/30"
                          />
                        </g>
                      )}

                      {/* Active Year Label Inside Highlighted Wedge */}
                      {isActive && (
                        <text
                          x={labelPos.x}
                          y={labelPos.y}
                          textAnchor="middle"
                          dominantBaseline="central"
                          className="pointer-events-none fill-white text-[22px] font-extrabold tracking-tight"
                        >
                          {item.year}
                        </text>
                      )}
                    </g>
                  )
                })}
              </svg>

              {/* Center Hub */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="flex h-[42%] w-[42%] flex-col items-center justify-center rounded-full bg-white text-center shadow-[0_10px_30px_rgba(15,23,42,0.14)] ring-4 ring-white">
                  <FactoryIcon className="h-8 w-8 text-brand-red sm:h-10 sm:w-10" />
                  <span className="mt-1.5 text-lg leading-tight font-extrabold text-brand-grey-dark sm:text-xl">
                    Our
                    <br />
                    Journey
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right-Side Active Milestone Detail Panel */}
          <div className="order-4 lg:order-3">
            <div className="border-l-2 border-brand-grey-border/80 pl-5 sm:pl-7">
              <div className="flex items-center gap-3.5">
                <FactoryIcon className="h-10 w-10 shrink-0 text-brand-red sm:h-12 sm:w-12" />
                <span className="text-4xl font-extrabold tracking-tight text-brand-red sm:text-5xl">
                  {activeMilestone.year}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-brand-grey-dark sm:text-2xl">
                {activeMilestone.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-brand-grey sm:text-base">
                {activeMilestone.description}
              </p>

              {/* Quick Step Indicator / Navigation */}
              <div className="mt-5 flex items-center gap-2">
                {milestones.map((item, idx) => (
                  <button
                    key={item.year}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View milestone ${item.year}`}
                    className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                      activeIndex === idx
                        ? 'w-8 bg-brand-red'
                        : 'w-2.5 bg-slate-300 hover:bg-brand-red/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Vertical Year Timeline */}
          <div className="order-3 flex justify-center lg:order-4">
            <div className="relative flex flex-row items-center gap-5 sm:gap-8 lg:flex-col lg:items-start lg:gap-10">
              {/* Vertical Connecting Line (Desktop) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 bottom-3 left-[11px] hidden w-0.5 bg-slate-300 lg:block"
              />
              {/* Horizontal Connecting Line (Mobile/Tablet) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-[11px] right-4 left-4 h-0.5 bg-slate-300 lg:hidden"
              />

              {rightMilestones.map((item, offsetIdx) => {
                const idx = offsetIdx + 3
                const isActive = activeIndex === idx
                return (
                  <button
                    key={item.year}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className="group relative z-10 flex cursor-pointer flex-col items-center gap-2 focus:outline-none lg:flex-row lg:gap-4"
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full bg-white transition-all duration-200 ${
                        isActive
                          ? 'border-[5px] border-brand-red shadow-[0_0_0_4px_rgba(220,38,38,0.16)]'
                          : 'border-2 border-slate-400 group-hover:border-brand-red'
                      }`}
                    />
                    <span
                      className={`text-base font-extrabold tracking-tight transition-colors duration-200 sm:text-lg ${
                        isActive
                          ? 'text-brand-red'
                          : 'text-brand-grey-dark group-hover:text-brand-red'
                      }`}
                    >
                      {item.year}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Curved Red Wave Ribbon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="h-12 w-full sm:h-16 lg:h-20"
        >
          <path
            d="M0,40 C320,100 620,115 960,82 C1200,58 1340,24 1440,8 L1440,110 L0,110 Z"
            fill="#fecaca"
            fillOpacity="0.45"
          />
          <path
            d="M0,62 C360,115 760,112 1120,76 C1280,60 1380,40 1440,28 L1440,110 L0,110 Z"
            fill="#dc2626"
            fillOpacity="0.88"
          />
        </svg>
      </div>
    </section>
  )
}
