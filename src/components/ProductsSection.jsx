import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTag from './SectionTag'

gsap.registerPlugin(ScrollTrigger)

const products = [
  {
    id: 'induction-heat-seal-liners',
    title: 'Induction Heat Seal Liners',
    titleDark: 'Induction Heat',
    titleRed: 'Seal Liners',
    subtitle: 'Hermetic Induction Series',
    image: '/home/Cobalt Bottle and Silver Heat Seal Liners.png',
    features: [
      {
        text: 'Easy peelable and weldable seals.',
        icon: 'layers',
      },
      {
        text: 'Two-piece and one-piece configured seals with EPE.',
        icon: 'shield',
      },
      {
        text: 'Two-piece and one-piece configured seals with paperboard backing.',
        icon: 'capsule',
      },
    ],
  },
  {
    id: 'non-induction-seal-liners',
    title: 'Non-Induction Seal Liners',
    titleDark: 'Non-Induction',
    titleRed: 'Seal Liners',
    subtitle: 'Pressure & Torque Series',
    image: '/home/Non-Induction Seal Liner Demonstration.png',
    features: [
      {
        text: 'Pressure-sensitive and torque-activated seals requiring no induction equipment.',
        icon: 'layers',
      },
      {
        text: 'Clean tamper-evident adhesion for glass, PET, and HDPE containers.',
        icon: 'shield',
      },
      {
        text: 'Ideal for dry powders, granules, capsules, and nutraceuticals.',
        icon: 'capsule',
      },
    ],
  },
  {
    id: 'laminated-liners',
    title: 'Laminated Liners',
    titleDark: 'Laminated',
    titleRed: 'Liners',
    subtitle: 'Multi-Layer Barrier Series',
    image: '/home/Foil Liners and Sealed Glass Jar.png',
    features: [
      {
        text: 'Multi-layer barrier foils engineered for moisture, oxygen, and aroma protection.',
        icon: 'layers',
      },
      {
        text: 'Custom-printed brand seals with high-clarity metallic finishes.',
        icon: 'shield',
      },
      {
        text: 'Compatible with food, edible oils, agrochemicals, and personal care jars.',
        icon: 'capsule',
      },
    ],
  },
]

function FeatureIcon({ type }) {
  if (type === 'shield') {
    return (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.9}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3l7 3v5c0 5-3.5 9.2-7 10.5C8.5 20.2 5 16 5 11V6l7-3z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.5 12.2l1.8 1.8 3.4-3.6"
        />
      </svg>
    )
  }

  if (type === 'capsule') {
    return (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.9}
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
  }

  return (
    <svg
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.9}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3l8 4.5-8 4.5-8-4.5L12 3z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 12l8 4.5 8-4.5"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 16.5l8 4.5 8-4.5"
      />
    </svg>
  )
}

const AUTO_INTERVAL_MS = 4000

export default function ProductsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const tagRef = useRef(null)
  const headingRef = useRef(null)
  const deckWrapperRef = useRef(null)
  const prevBtnRef = useRef(null)
  const nextBtnRef = useRef(null)
  const stageRef = useRef(null)
  const cardRef = useRef(null)
  const dirRef = useRef(1)
  const swipeStartRef = useRef(null)

  const n = products.length
  const activeProduct = products[activeIndex]

  const go = useCallback(
    (nextIndex) => {
      const normalized = ((nextIndex % n) + n) % n
      if (normalized === activeIndex) return

      let dir = normalized > activeIndex ? 1 : -1
      if (activeIndex === n - 1 && normalized === 0 && n > 2) dir = 1
      if (activeIndex === 0 && normalized === n - 1 && n > 2) dir = -1
      dirRef.current = dir
      setActiveIndex(normalized)
    },
    [activeIndex, n],
  )

  // Slow aesthetic GSAP ScrollTrigger entrance for the section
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

      if (bgRef.current) {
        tl.fromTo(
          bgRef.current,
          { scale: 1.07 },
          { scale: 1, duration: 2.6, ease: 'power2.out' },
          0,
        )
      }

      tl.fromTo(
        tagRef.current,
        { y: -18, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2 },
        0.15,
      ).fromTo(
        headingRef.current,
        { y: 26, scale: 1.04, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 1.5 },
        '-=0.85',
      )

      if (deckWrapperRef.current) {
        tl.fromTo(
          deckWrapperRef.current,
          { y: 50, scale: 0.94, rotateX: 8, opacity: 0 },
          {
            y: 0,
            scale: 1,
            rotateX: 0,
            opacity: 1,
            duration: 1.6,
            transformPerspective: 1100,
          },
          '-=1.0',
        )

        tl.fromTo(
          deckWrapperRef.current.querySelectorAll('[data-feature-row]'),
          { x: 24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.0,
            stagger: 0.16,
            ease: 'power2.out',
          },
          '-=1.1',
        )
      }

      tl.fromTo(
        prevBtnRef.current,
        { x: -24, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2, ease: 'power2.out' },
        '-=1.1',
      ).fromTo(
        nextBtnRef.current,
        { x: 24, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2, ease: 'power2.out' },
        '<',
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Auto-cycling timer
  useEffect(() => {
    if (isPaused) return
    const timer = window.setInterval(() => {
      go(activeIndex + 1)
    }, AUTO_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [activeIndex, isPaused, go])

  // Horizontal slide + subtle 3D entrance whenever active card changes
  useEffect(() => {
    if (!cardRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const dir = dirRef.current
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        {
          x: dir > 0 ? 110 : -110,
          opacity: 0,
          scale: 0.96,
          rotateY: dir > 0 ? 10 : -10,
        },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          rotateY: 0,
          duration: 0.72,
          ease: 'power3.out',
          transformPerspective: 1000,
        },
      )
    }, stageRef)

    return () => ctx.revert()
  }, [activeIndex])

  // 3D pointer tilt on the active card
  const handlePointerMove = (e) => {
    if (!cardRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const py = ((e.clientY - rect.top) / rect.height) * 2 - 1

    gsap.to(cardRef.current, {
      rotateY: px * 7,
      rotateX: -py * 5,
      duration: 0.5,
      ease: 'power2.out',
      transformPerspective: 1000,
    })
  }

  const handlePointerLeave = () => {
    if (!cardRef.current) return
    gsap.to(cardRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.7,
      ease: 'power3.out',
    })
  }

  const handlePointerDown = (e) => {
    swipeStartRef.current = { x: e.clientX, y: e.clientY }
  }

  const handlePointerUp = (e) => {
    const start = swipeStartRef.current
    swipeStartRef.current = null
    if (!start) return
    const dx = e.clientX - start.x
    const dy = e.clientY - start.y
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      go(activeIndex + (dx < 0 ? 1 : -1))
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      go(activeIndex + 1)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      go(activeIndex - 1)
    }
  }

  return (
    <section
      ref={sectionRef}
      id="products"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative isolate overflow-hidden bg-brand-white py-10 sm:py-14"
    >
      {/* Section Background Image */}
      <img
        ref={bgRef}
        src="/home/productback.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div ref={tagRef} className="inline-block">
            <SectionTag>Our Products</SectionTag>
          </div>
          <h2
            ref={headingRef}
            className="mt-3 text-3xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-4xl"
          >
            Engineered <span className="text-brand-red">Sealing Liners</span>
          </h2>
        </div>

        {/* Main Deck Stage with Side Navigation */}
        <div
          ref={stageRef}
          className="relative mt-8 flex items-center justify-center gap-4 sm:mt-10"
        >
          {/* Previous Button */}
          <button
            ref={prevBtnRef}
            type="button"
            onClick={() => go(activeIndex - 1)}
            aria-label="Previous product"
            className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand-grey-border bg-brand-white text-brand-grey-dark shadow-md transition hover:border-brand-red hover:text-brand-red focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red sm:inline-flex cursor-pointer"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* 3D Tilt Product Card */}
          <div ref={deckWrapperRef} className="w-full max-w-5xl">
            <div
              ref={cardRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              role="group"
              aria-roledescription="slide"
              aria-label={`${activeProduct.title}, ${activeIndex + 1} of ${n}`}
              className="relative isolate grid transform-gpu cursor-grab items-stretch overflow-hidden rounded-3xl border border-brand-grey-border/80 bg-brand-white shadow-xl select-none active:cursor-grabbing lg:grid-cols-12"
            >
              {/* Card Background Image */}
              <img
                src="/home/cardback.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-center"
              />

              {/* Left Column: Product Image */}
              <div className="relative flex items-center justify-center overflow-hidden p-6 lg:col-span-5 lg:p-8">
                <img
                  src={activeProduct.image}
                  alt={activeProduct.title}
                  draggable={false}
                  className="h-56 w-full max-w-[300px] object-contain mix-blend-multiply sm:h-64 lg:h-72 lg:max-w-[340px]"
                />
              </div>

              {/* Right Column: Header, Two-Tone Title & Feature Rows */}
              <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:py-8 lg:pr-10 lg:pl-8">
                {/* Top Meta Row */}
                <div>
                  <span className="text-xs font-bold tracking-[0.16em] text-brand-grey uppercase">
                    VORA SEAL &middot; {activeProduct.subtitle}
                  </span>
                </div>

                {/* Two-Tone Product Title */}
                <h3 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-[2rem]">
                  <span className="text-brand-grey-dark">
                    {activeProduct.titleDark}{' '}
                  </span>
                  <span className="text-brand-red">
                    {activeProduct.titleRed}
                  </span>
                </h3>

                {/* Feature Pill Cards */}
                <ul className="mt-6 space-y-3">
                  {activeProduct.features.map((feature) => (
                    <li
                      key={feature.text}
                      data-feature-row
                      className="flex items-center gap-3.5 rounded-xl bg-brand-grey-light/85 p-2.5 pr-4 shadow-2xs backdrop-blur-xs"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-red-light text-brand-red">
                        <FeatureIcon type={feature.icon} />
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-7 w-[2px] shrink-0 rounded-full bg-brand-red"
                      />
                      <span className="text-xs leading-snug font-medium text-brand-grey-dark sm:text-sm">
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Next Button */}
          <button
            ref={nextBtnRef}
            type="button"
            onClick={() => go(activeIndex + 1)}
            aria-label="Next product"
            className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-red text-brand-white shadow-md transition hover:bg-brand-red-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red sm:inline-flex cursor-pointer"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
