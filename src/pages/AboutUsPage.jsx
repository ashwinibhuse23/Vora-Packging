import { useEffect, useRef, useState } from 'react'
import { Helmet } from '@dr.pogodin/react-helmet'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTag from '../components/SectionTag'
import ArrowFillButton from '../components/ArrowFillButton'
import OurJourneySection from '../components/OurJourneySection'
import LeadershipSection from '../components/LeadershipSection'

gsap.registerPlugin(ScrollTrigger)

const values = [
  {
    icon: 'quality',
    title: 'Quality Assurance',
    description:
      'Quality is our top priority. We adhere to stringent quality standards and ensure that our products meet the highest industry benchmarks.',
  },
  {
    icon: 'innovation',
    title: 'Innovation',
    description:
      'Since our Inception, Innovation has been a driving force behind our success. We constantly endeavor to serve the market with reliable sealing solutions.',
  },
  {
    icon: 'compliance',
    title: 'Regulatory Compliance',
    description:
      'As seals define safety for many industries, we strictly adhere to all regulatory requirements and industry standards to guarantee product safety and efficacy.',
  },
  {
    icon: 'adaptability',
    title: 'Adaptability',
    description:
      'We prioritize adapting to changing market dynamics and customer needs to provide more relevant solutions to the market.',
  },
]

function ValueIcon({ type }) {
  switch (type) {
    case 'quality':
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="pedestal-q" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="50%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="54" rx="20" ry="5" fill="#dc2626" opacity="0.85" />
          <ellipse cx="32" cy="51.5" rx="19" ry="4.5" fill="url(#pedestal-q)" stroke="#e2e8f0" strokeWidth="1" />
          <path
            d="M32 8L15 15v13c0 11.2 7.2 21 17 24 9.8-3 17-12.8 17-24V15L32 8z"
            fill="#f8fafc"
            stroke="#94a3b8"
            strokeWidth="1.6"
          />
          <path
            d="M32 12L19 17.5v10.2c0 8.8 5.5 16.5 13 19.2 7.5-2.7 13-10.4 13-19.2V17.5L32 12z"
            fill="#dc2626"
          />
          <path
            d="M25.5 29.5l4.5 4.5 9-9.5"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'innovation':
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="pedestal-i" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="50%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
            <radialGradient id="bulb-glow" cx="50%" cy="40%" r="50%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="65%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#dc2626" />
            </radialGradient>
          </defs>
          <ellipse cx="32" cy="54" rx="20" ry="5" fill="#dc2626" opacity="0.85" />
          <ellipse cx="32" cy="51.5" rx="19" ry="4.5" fill="url(#pedestal-i)" stroke="#e2e8f0" strokeWidth="1" />
          <g stroke="#dc2626" strokeWidth="2.4" strokeLinecap="round">
            <line x1="32" y1="6" x2="32" y2="10" />
            <line x1="17" y1="12" x2="20" y2="15" />
            <line x1="47" y1="12" x2="44" y2="15" />
            <line x1="12" y1="25" x2="16" y2="25" />
            <line x1="52" y1="25" x2="48" y2="25" />
          </g>
          <path
            d="M32 13c-7.2 0-13 5.6-13 12.6 0 4.6 2.5 8.6 6.2 10.9 1.2.8 1.8 2 2 3.5h9.6c.2-1.5.8-2.7 2-3.5 3.7-2.3 6.2-6.3 6.2-10.9C45 18.6 39.2 13 32 13z"
            fill="url(#bulb-glow)"
          />
          <rect x="27.5" y="40.5" width="9" height="6.5" rx="2" fill="#94a3b8" />
          <line x1="28.5" y1="43" x2="35.5" y2="43" stroke="#f8fafc" strokeWidth="1.4" />
          <line x1="28.5" y1="45.5" x2="35.5" y2="45.5" stroke="#f8fafc" strokeWidth="1.4" />
        </svg>
      )
    case 'compliance':
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="pedestal-c" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="50%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="54" rx="20" ry="5" fill="#dc2626" opacity="0.85" />
          <ellipse cx="32" cy="51.5" rx="19" ry="4.5" fill="url(#pedestal-c)" stroke="#e2e8f0" strokeWidth="1" />
          <rect x="15" y="12" width="26" height="34" rx="3.5" fill="#ffffff" stroke="#dc2626" strokeWidth="2.2" />
          <rect x="23" y="9" width="10" height="5" rx="2" fill="#94a3b8" />
          <path d="M20 22l2 2 4-4" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="28" y1="22" x2="36" y2="22" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
          <path d="M20 30l2 2 4-4" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="28" y1="30" x2="34" y2="30" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
          <path d="M20 38l2 2 4-4" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="28" y1="38" x2="33" y2="38" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M42 25l-9 3.6v6.8c0 5.8 3.8 11 9 12.6 5.2-1.6 9-6.8 9-12.6v-6.8L42 25z"
            fill="#dc2626"
            stroke="#ffffff"
            strokeWidth="1.6"
          />
          <path
            d="M38.5 36.2l2.5 2.5 5-5"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="pedestal-a" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="50%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="54" rx="20" ry="5" fill="#dc2626" opacity="0.85" />
          <ellipse cx="32" cy="51.5" rx="19" ry="4.5" fill="url(#pedestal-a)" stroke="#e2e8f0" strokeWidth="1" />
          <path
            d="M47 22a16 16 0 00-29-4"
            fill="none"
            stroke="#dc2626"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path d="M16 13l1.5 6.5 6.5-1.5" fill="none" stroke="#dc2626" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="26" cy="31" r="7.5" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="3.5 2.2" />
          <circle cx="26" cy="31" r="3" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
          <circle cx="40" cy="34" r="6" fill="#dc2626" stroke="#b91c1c" strokeWidth="2.2" strokeDasharray="3 2" />
          <circle cx="40" cy="34" r="2.2" fill="#ffffff" />
        </svg>
      )
  }
}

const whyUsCards = [
  {
    icon: 'improvement',
    title: (
      <>
        Continuous
        <br />
        Improvement
      </>
    ),
    description: 'Ongoing Kaizen and TQM initiatives.',
  },
  {
    icon: 'process',
    title: (
      <>
        Process
        <br />
        Excellence
      </>
    ),
    description: 'Controlled manufacturing and improved shop-floor practices.',
  },
  {
    icon: 'assurance',
    title: (
      <>
        Quality
        <br />
        Assurance
      </>
    ),
    description: 'Dimensional control, batch inspection and traceability.',
  },
  {
    icon: 'performance',
    title: (
      <>
        Reliable
        <br />
        Performance
      </>
    ),
    description: 'Consistent liners and dependable sealing solutions.',
  },
  {
    icon: 'experience',
    title: (
      <>
        Industry
        <br />
        Experience
      </>
    ),
    description: 'Food, Cosmetics, Oil, Dairy, Agro and Pharma.',
  },
]

function WhyUsIcon({ type }) {
  switch (type) {
    case 'improvement':
      return (
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
          <circle cx="9" cy="7" r="3" />
          <path d="M22 21v-2a4 4 0 00-3-3.87" />
          <path d="M16 3.13a3 3 0 010 5.74" />
        </svg>
      )
    case 'process':
      return (
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
        </svg>
      )
    case 'assurance':
      return (
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <path d="M9 12l2 2 4-4" />
          <path d="M9 17h6" />
        </svg>
      )
    case 'performance':
      return (
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      )
    default:
      return (
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 12l10 5 10-5" />
          <path d="M2 17l10 5 10-5" />
        </svg>
      )
  }
}

const whySlides = [
  {
    src: '/About/why1.png',
    alt: 'Vora Packaging precision induction seal liners and manufacturing',
  },
  {
    src: '/About/why2.png',
    alt: 'Vora Packaging quality-controlled closure sealing solutions',
  },
]

const pillars = [
  {
    label: '01',
    heading: 'Precision Manufacturing',
    copy: 'Advanced machinery and tight process tolerances deliver consistent induction seal bonding and leak-proof performance across high-speed packaging lines.',
  },
  {
    label: '02',
    heading: 'Multi-Industry Versatility',
    copy: 'Engineered closures and liners tailored for Pharmaceuticals, Food & Beverages, Cosmetics, Dairy, Agrochemicals, Wine, and Lubricant Oils.',
  },
  {
    label: '03',
    heading: 'Sustainable Technology',
    copy: 'Recognized with UNESCO aid to transition from Freon gas foaming to eco-friendly CO2 gas foaming technology for Expanded Polyethylene (EPE) seals.',
  },
]

export default function AboutUsPage() {
  const [activeWhySlide, setActiveWhySlide] = useState(0)
  const pageRef = useRef(null)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveWhySlide((prev) => (prev + 1) % whySlides.length)
    }, 3000)
    return () => window.clearInterval(timer)
  }, [])
  const heroRef = useRef(null)
  const heroBgRef = useRef(null)
  const line1Ref = useRef(null)
  const line2Ref = useRef(null)
  const subtitleRef = useRef(null)
  const ctaRef = useRef(null)
  const valuesRef = useRef(null)
  const whyUsRef = useRef(null)
  const pillarsRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      if (heroRef.current) {
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } })

        if (heroBgRef.current) {
          heroTl.fromTo(
            heroBgRef.current,
            { scale: 1.08 },
            { scale: 1, duration: 2.6, ease: 'power2.out' },
            0,
          )
        }

        heroTl.fromTo(
          [line1Ref.current, line2Ref.current],
          { yPercent: 115, opacity: 0, skewY: 2 },
          {
            yPercent: 0,
            opacity: 1,
            skewY: 0,
            duration: 1.5,
            stagger: 0.25,
          },
          0.2,
        )

        heroTl.fromTo(
          subtitleRef.current,
          { x: -36, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.4, ease: 'power2.out' },
          '-=1.0',
        )

        heroTl.fromTo(
          ctaRef.current,
          { y: 28, opacity: 0, scale: 0.92 },
          { y: 0, opacity: 1, scale: 1, duration: 1.3 },
          '-=0.95',
        )
      }

      if (valuesRef.current) {
        const valuesTl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: valuesRef.current,
            start: 'top 80%',
            once: true,
          },
        })

        const valueCards = valuesRef.current.querySelectorAll('[data-value-card]')

        valuesTl
          .fromTo(
            valuesRef.current.querySelector('[data-values-tag]'),
            { y: -16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.1,
              force3D: true,
              clearProps: 'transform',
            },
            0.1,
          )
          .fromTo(
            valuesRef.current.querySelector('[data-values-heading]'),
            { y: 28, scale: 1.03, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 1.35,
              force3D: true,
              clearProps: 'transform',
            },
            '-=0.8',
          )

        valueCards.forEach((card, idx) => {
          const fromX = idx % 2 === 0 ? -28 : 28
          const cardStart = 0.4 + idx * 0.18

          valuesTl
            .fromTo(
              card,
              { x: fromX, y: 26, scale: 0.96, opacity: 0 },
              {
                x: 0,
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 1.35,
                force3D: true,
                clearProps: 'transform',
              },
              cardStart,
            )
            .fromTo(
              card.querySelector('[data-value-icon]'),
              { scale: 0.72, opacity: 0 },
              {
                scale: 1,
                opacity: 1,
                duration: 0.95,
                ease: 'back.out(1.6)',
                force3D: true,
                clearProps: 'transform',
              },
              cardStart + 0.2,
            )
            .fromTo(
              card.querySelectorAll('[data-value-copy]'),
              { y: 16, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.0,
                stagger: 0.12,
                force3D: true,
                clearProps: 'transform',
              },
              cardStart + 0.28,
            )
            .fromTo(
              card.querySelector('[data-value-corner]'),
              { x: 24, y: 24, opacity: 0 },
              {
                x: 0,
                y: 0,
                opacity: 1,
                duration: 0.9,
                force3D: true,
                clearProps: 'transform',
              },
              cardStart + 0.35,
            )
        })
      }

      if (whyUsRef.current) {
        const whyTl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: whyUsRef.current,
            start: 'top 82%',
            once: true,
          },
        })

        whyTl
          .fromTo(
            whyUsRef.current.querySelector('[data-why-tag]'),
            { x: -24, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 1.2,
              force3D: true,
              clearProps: 'transform',
            },
            0.1,
          )
          .fromTo(
            whyUsRef.current.querySelector('[data-why-heading]'),
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.4,
              force3D: true,
              clearProps: 'transform',
            },
            '-=0.85',
          )
          .fromTo(
            whyUsRef.current.querySelectorAll('[data-why-para]'),
            { y: 22, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.25,
              stagger: 0.22,
              force3D: true,
              clearProps: 'transform',
            },
            '-=0.95',
          )
          .fromTo(
            whyUsRef.current.querySelector('[data-why-cta]'),
            { y: 18, scale: 0.94, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 1.15,
              force3D: true,
              clearProps: 'transform',
            },
            '-=0.85',
          )
          .fromTo(
            whyUsRef.current.querySelector('[data-why-media]'),
            { x: 36, scale: 0.96, opacity: 0 },
            {
              x: 0,
              scale: 1,
              opacity: 1,
              duration: 1.55,
              force3D: true,
              clearProps: 'transform',
            },
            0.25,
          )
      }

      if (pillarsRef.current) {
        gsap.fromTo(
          pillarsRef.current.querySelectorAll('[data-pillar-card]'),
          { y: 28, scale: 0.96, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 1.0,
            stagger: 0.14,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: pillarsRef.current,
              start: 'top 92%',
              once: true,
            },
          },
        )
      }
    }, pageRef)

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 80)

    return () => {
      window.clearTimeout(refreshTimer)
      ctx.revert()
    }
  }, [])

  return (
    <main ref={pageRef} id="about-us" className="bg-brand-white">
      <Helmet>
        <title>About Us | Vora Seal Packaging</title>
        <meta
          name="description"
          content="Discover Vora Seal Packaging — pioneering EPE cap seals and induction sealing liners since 1990. Explore our core values, quality assurance, journey milestones, and leadership."
        />
        <meta
          name="keywords"
          content="About Vora Seal Packaging, Mr. Pankaj Vora, closure sealing legacy, ISO 22000:2018, Kaizen, TQM, India Star Merit Award"
        />
        <meta property="og:site_name" content="Vora Seal Packaging" />
        <meta property="og:title" content="About Us | Vora Seal Packaging" />
        <meta
          property="og:description"
          content="Pioneering closure sealing solutions since 1990 with ISO 22000:2018 quality compliance, US FDA DMF registration, and continuous innovation."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      {/* Hero Banner (PageHeader Design) */}
      <section
        ref={heroRef}
        className="relative isolate flex min-h-[480px] w-full items-center overflow-hidden bg-brand-white pt-16 sm:min-h-[540px] lg:min-h-[600px]"
      >
        {/* Full-bleed Background Image */}
        <img
          ref={heroBgRef}
          src="/About/heroback.png"
          alt="Vora Packaging Pvt. Ltd. About Us"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />

        {/* Subtle Blackish Overlay for Text Readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-black/65 via-black/40 to-black/20"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="max-w-2xl lg:max-w-3xl">
            <h1 className="text-3xl font-extrabold tracking-tight text-brand-white uppercase sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              <span className="block overflow-hidden">
                <span ref={line1Ref} className="inline-block">
                  About Vora Packaging
                </span>
              </span>
              <span className="block overflow-hidden">
                <span ref={line2Ref} className="inline-block">
                  Your Industry Seal of Trust
                </span>
              </span>
            </h1>

            <p
              ref={subtitleRef}
              className="mt-4 max-w-md text-base leading-relaxed text-brand-grey-light/90 sm:text-lg"
            >
              Delivering ISO 22000:2018 accredited induction seals and
              tamper-evident closure solutions worldwide.
            </p>

            <div ref={ctaRef} className="mt-7">
              <ArrowFillButton href="#our-values">
                Explore Our Story
              </ArrowFillButton>
            </div>
          </div>
        </div>
      </section>



      {/* Why Choose Vora Packaging Section */}
      <section
        id="why-us"
        ref={whyUsRef}
        className="relative overflow-hidden border-t border-brand-grey-border/70 bg-gradient-to-b from-brand-grey-light/50 via-brand-white to-brand-grey-light/40 py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Split Row: Content Left + Product Image Right */}
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div data-why-tag className="inline-block">
                <SectionTag>Why Choose Vora Packaging?</SectionTag>
              </div>
              <h2
                data-why-heading
                className="mt-3 font-display text-2xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-3xl lg:whitespace-nowrap lg:text-[1.72rem] xl:text-[2.05rem]"
              >
                Quality Built Into{' '}
                <span className="text-brand-red">Every Process.</span>
              </h2>

              <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-brand-grey-dark/85 sm:text-base">
                <p data-why-para>
                  At Vora Packaging, we believe consistent sealing starts with
                  consistent processes. Through continuous improvement, Kaizen
                  and TQM, we strengthen manufacturing practices, maintain
                  quality standards and deliver reliable closure sealing
                  solutions.
                </p>
                <p data-why-para>
                  With extensive experience across diverse industries  Food,
                  Cosmetics, Oil, Dairy, Agro and Pharma we focus on
                  precision, consistency and dependable sealing performance
                  across every application.
                </p>
              </div>

              <div data-why-cta className="mt-7 inline-block">
                <ArrowFillButton href="#why-us-pillars" variant="solid">
                  Our Approach
                </ArrowFillButton>
              </div>
            </div>

            <div data-why-media className="lg:col-span-6">
              <div className="group relative overflow-hidden rounded-tl-[48px] rounded-tr-2xl rounded-br-[36px] rounded-bl-2xl border border-slate-200/90 bg-white p-2 shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
                <div className="relative h-[295px] overflow-hidden rounded-tl-[40px] rounded-tr-xl rounded-br-[28px] rounded-bl-xl sm:h-[350px]">
                  {whySlides.map((slide, idx) => {
                    const isCurrent = idx === activeWhySlide
                    return (
                      <img
                        key={slide.src}
                        src={slide.src}
                        alt={slide.alt}
                        className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                          isCurrent
                            ? 'scale-100 opacity-100'
                            : 'pointer-events-none scale-105 opacity-0'
                        }`}
                      />
                    )
                  })}

                  {/* Slide Indicator Dots */}
                  <div className="absolute bottom-3 left-4 z-10 flex items-center gap-2 rounded-full bg-black/40 px-2.5 py-1.5 backdrop-blur-sm">
                    {whySlides.map((slide, idx) => (
                      <button
                        key={slide.src}
                        type="button"
                        onClick={() => setActiveWhySlide(idx)}
                        aria-label={`Show slide ${idx + 1}`}
                        className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                          idx === activeWhySlide
                            ? 'w-5 bg-brand-red'
                            : 'w-2 bg-white/70 hover:bg-white'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 bottom-0 h-14 w-14 rounded-tl-[40px] bg-brand-red/90"
                />
              </div>
            </div>
          </div>

          {/* 5 Modern Feature Cards Row */}
          <div
            id="why-us-pillars"
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5"
          >
            {whyUsCards.map((card, index) => (
              <div
                key={index}
                data-why-item
                className="group relative flex flex-col items-center justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-b from-white via-white to-slate-50/95 px-4 pt-4 pb-3.5 text-center shadow-[0_12px_32px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-2 hover:border-brand-red/35 hover:shadow-[0_22px_45px_rgba(220,38,38,0.12)]"
              >
                {/* Subtle Hover Ambient Glow */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-brand-red/12 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative z-10 flex flex-col items-center">
                  {/* Elevated Icon Pill */}
                  <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-2xl border border-red-100 bg-brand-red-light/70 text-brand-red shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:border-black/15 group-hover:bg-slate-100 group-hover:text-black group-hover:shadow-[0_8px_20px_rgba(15,23,42,0.12)]">
                    <WhyUsIcon type={card.icon} />
                  </div>

                  <h3 className="text-base font-extrabold leading-snug text-brand-grey-dark transition-colors duration-300 group-hover:text-brand-red">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-brand-grey">
                    {card.description}
                  </p>
                </div>

                {/* Bottom Animated Accent Pill */}
                <span
                  aria-hidden="true"
                  className="mt-2.5 block h-1 w-10 rounded-full bg-brand-red/30 transition-all duration-300 group-hover:w-20 group-hover:bg-brand-red"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

    
     

      <OurJourneySection />


        {/* Our Values Section (Light Theme) */}
      <section
        id="our-values"
        ref={valuesRef}
        className="relative isolate overflow-hidden border-t border-brand-grey-border/70 bg-gradient-to-b from-slate-50 via-white to-slate-100/80 py-10 sm:py-12 lg:min-h-[560px] lg:py-12"
      >
        {/* Background Image (valueback.png) + Light Theme Overlay */}
        <img
          src="/About/valueback.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-left-bottom opacity-[0.07]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white/90 via-white/75 to-white/95"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/3 -z-10 h-64 w-64 rounded-full bg-brand-red/5 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Centered Section Header */}
          <div className="mx-auto max-w-2xl text-center">
            <div data-values-tag className="inline-block">
              <SectionTag>Our Values</SectionTag>
            </div>
            <h2
              data-values-heading
              className="mt-3 text-3xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]"
            >
              Building A Legacy Of{' '}
              <span className="text-brand-red">Reliability</span>
            </h2>
          </div>

          {/* Centered 2x2 Light Value Cards */}
          <div className="mx-auto mt-8 grid max-w-[920px] gap-5 sm:grid-cols-2 lg:gap-6">
            {values.map((val, idx) => (
              <div
                key={idx}
                data-value-card
                className="group relative overflow-hidden rounded-tl-3xl rounded-tr-xl rounded-br-3xl rounded-bl-xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_14px_34px_rgba(15,23,42,0.07)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/40 hover:shadow-[0_18px_40px_rgba(220,38,38,0.12)]"
              >
                {/* Bottom-Right Red Curved Corner Accent */}
                <svg
                  data-value-corner
                  viewBox="0 0 64 64"
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 bottom-0 h-14 w-14"
                >
                  <path
                    d="M64 16C64 42.5 42.5 64 16 64H64V16Z"
                    fill="#dc2626"
                  />
                </svg>

                {/* Icon + Divider + Title */}
                <div className="flex items-center gap-4">
                  <div
                    data-value-icon
                    className="transition-transform duration-300 group-hover:scale-105"
                  >
                    <ValueIcon type={val.icon} />
                  </div>
                  <span
                    aria-hidden="true"
                    className="h-11 w-px shrink-0 bg-slate-200"
                  />
                  <h3
                    data-value-copy
                    className="text-lg font-extrabold leading-tight text-brand-grey-dark sm:text-[1.18rem]"
                  >
                    {val.title}
                  </h3>
                </div>

                {/* Description */}
                <p
                  data-value-copy
                  className="relative z-10 mt-4 pr-3 text-sm leading-relaxed text-brand-grey"
                >
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <LeadershipSection />

      

    </main>
  )
}
