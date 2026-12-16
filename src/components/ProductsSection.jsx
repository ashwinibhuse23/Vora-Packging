import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTag from './SectionTag'
import ArrowFillButton from './ArrowFillButton'

gsap.registerPlugin(ScrollTrigger)

const products = [
  {
    id: 'induction-heat-seal-liners',
    title: 'Induction Heat Seal Liners',
    titleLight: 'Induction Heat',
    titleBold: 'Seal Liners',
    subtitle: 'Hermetic Induction Series',
    description:
      'Precision-engineered induction foil liners delivering airtight, tamper-evident sealing for pharmaceutical, food, beverage, and agrochemical containers.',
    image: '/home/Cobalt Bottle and Silver Heat Seal Liners.png',
    features: [
      'Tamper-evident & hermetic seal against moisture, oxygen, and contamination',
      'Available in 1-piece & 2-piece (foam, pulp, or cardboard backed) constructions',
      'Compatible with HDPE, PET, PP, PVC, and Glass containers',
    ],
  },
  {
    id: 'non-induction-seal-liners',
    title: 'Non-Induction Seal Liners',
    titleLight: 'Non-Induction',
    titleBold: 'Seal Liners',
    subtitle: 'Pressure & Torque Activated',
    description:
      'Reliable pressure-sensitive and torque-activated liners requiring no induction sealing machinery—ideal for dry foods, nutraceuticals, and personal care.',
    image: '/home/Non-Induction Seal Liner Demonstration.png',
    features: [
      'Pressure-sensitive & torque-activated liners requiring no induction equipment',
      'Vented, EPE foam, and peelable variants for clean resealing',
      'Ideal for dry foods, pharmaceuticals, cosmetics, and agrochemical jars',
    ],
  },
  {
    id: 'laminated-liners',
    title: 'Laminated Liners',
    titleLight: 'Laminated',
    titleBold: 'Liners',
    subtitle: 'Multi-Layer Barrier Structures',
    description:
      'Custom multi-layer foil, polymer, and paper laminates engineered for superior chemical resistance, aroma retention, and high-speed capping performance.',
    image: '/home/Foil Liners and Sealed Glass Jar.png',
    features: [
      'Multi-layer aluminium foil, polymer & paper structures for barrier protection',
      'Chemical-resistant & aroma-retaining grades for oils and fragrances',
      'Custom-slit widths, thicknesses & brand-printed finishes for high-speed lines',
    ],
  },
  {
    id: 'specialised-sealing-solutions',
    title: 'Specialised Sealing Solutions',
    titleLight: 'Specialised',
    titleBold: 'Sealing Solutions',
    subtitle: 'Vented & Custom Engineered',
    description:
      'Application-specific vented wads, tear-tab induction seals, and chemical-resistant closures engineered for agrochemicals, lubricants, and volatile formulations.',
    image: '/home/Foil Sealing Solutions Showcase.png',
    features: [
      'Breathable vented liners preventing container paneling and bloating',
      'High-barrier solvent and chemical-resistant foil constructions',
      'Custom-printed tamper-evident & anti-counterfeit sealing grades',
    ],
  },
  {
    id: 'additional-product-applications',
    title: 'Additional Product Applications',
    titleLight: 'Additional Product',
    titleBold: 'Applications',
    subtitle: 'Cross-Industry Closure Systems',
    description:
      'Versatile die-cut wads, glass-jar foil seals, and specialty polymer liners tailored for dairy, nutraceuticals, wine, cosmetics, and industrial packaging.',
    image: '/home/Foil Seal Packaging Showcase.png',
    features: [
      'Precision die-cut wads and custom roll-stock for high-speed lines',
      'Glass, PET, HDPE, PP, and PVC container neck compatibility',
      'ISO 22000:2018 & US FDA DMF compliant food and pharma grades',
    ],
  },
]

function VoraMark({ className = 'h-7 w-7' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="18"
        cy="18"
        r="15.5"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <path
        d="M11.5 13.5L18 24.5L24.5 13.5"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function ProductsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRef = useRef(null)
  const panelsRef = useRef(null)

  useEffect(() => {
    const panelsEl = panelsRef.current
    if (!panelsEl) return

    const resetToFirstProduct = () => setActiveIndex(0)
    const handleOutsidePointer = (event) => {
      if (!panelsEl.contains(event.target)) {
        setActiveIndex(0)
      }
    }

    panelsEl.addEventListener('mouseleave', resetToFirstProduct)
    document.addEventListener('pointerdown', handleOutsidePointer)

    return () => {
      panelsEl.removeEventListener('mouseleave', resetToFirstProduct)
      document.removeEventListener('pointerdown', handleOutsidePointer)
    }
  }, [])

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
        '[data-products-tag]',
        { y: -16, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, clearProps: 'transform' },
        0.1,
      )
        .fromTo(
          '[data-products-heading]',
          { y: 26, scale: 1.03, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 1.45, clearProps: 'transform' },
          '-=0.85',
        )
        .fromTo(
          '[data-products-intro]',
          { x: 24, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.3, clearProps: 'transform' },
          '-=1.05',
        )
        .fromTo(
          '[data-products-panel]',
          { y: 42, scale: 0.97, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 1.45,
            stagger: 0.22,
            clearProps: 'transform',
          },
          '-=1.0',
        )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!panelsRef.current) return
  }, [activeIndex])

  return (
    <section
      ref={sectionRef}
      id="products"
      className="relative isolate overflow-hidden border-t border-brand-grey-border/70 bg-brand-grey-light/70 pt-6 pb-6 sm:pt-8 sm:pb-7 lg:pt-8 lg:pb-8"
    >
      {/* Dynamic Subtle Background Image That Changes on Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
      >
        {products.map((product, idx) => (
          <img
            key={product.id}
            src={product.image}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-out ${
              activeIndex === idx ? 'opacity-[0.07]' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-grey-light/95 via-brand-grey-light/80 to-brand-grey-light/95" />
      </div>

      {/* Section Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div data-products-tag className="inline-block">
              <SectionTag>Our Products</SectionTag>
            </div>
            <h2
              data-products-heading
              className="mt-2.5 text-3xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-4xl"
            >
              Engineered <span className="text-brand-red">Sealing Liners</span>
            </h2>
          </div>
          <p
            data-products-intro
            className="max-w-md text-sm leading-relaxed text-brand-grey"
          >
            Hover or select any product category to preview its sealing
            performance, construction, and applications.
          </p>
        </div>
      </div>

      {/* Full-Width Split-Panel Showcase (Matches Reference Design) */}
      <div className="mt-7 w-full sm:mt-9">
        <div
          ref={panelsRef}
          className="mx-auto flex w-full max-w-[1600px] flex-col border-y border-brand-grey-border/70 lg:h-[430px] lg:flex-row"
        >
          {products.map((product, idx) => {
            const isActive = activeIndex === idx
            return (
              <div
                key={product.id}
                data-products-panel
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                tabIndex={0}
                role="button"
                aria-expanded={isActive}
                aria-label={`${product.title} — ${product.subtitle}`}
                className={`group/panel relative flex cursor-pointer flex-col justify-end overflow-hidden border-b border-brand-grey-border/70 transition-[flex-grow,min-height,background-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-red lg:border-r lg:border-b-0 lg:last:border-r-0 ${
                  isActive
                    ? 'min-h-[340px] bg-slate-50 lg:min-h-0 lg:flex-[2.3]'
                    : 'min-h-[210px] bg-gradient-to-b from-neutral-200 via-neutral-100 to-neutral-300 lg:min-h-0 lg:flex-1'
                }`}
              >
                {/* Product Background Image */}
                <img
                  src={product.image}
                  alt={product.title}
                  className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-[opacity,transform] duration-500 ease-out ${
                    isActive
                      ? 'scale-105 opacity-[0.14]'
                      : 'scale-100 opacity-95 group-hover/panel:scale-105'
                  }`}
                />

                {/* Soft Studio Scrim for Inactive Panels */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent transition-opacity duration-400 group-hover/panel:from-black/65 ${
                    isActive ? 'opacity-0' : 'opacity-100'
                  }`}
                />

                {/* Active Panel: Clean White Editorial Content (Always Mounted for Slow, Staggered Glide) */}
                <div
                  aria-hidden={!isActive}
                  className={`relative z-10 flex h-full flex-col justify-center pl-8 pr-6 py-8 transition-opacity sm:pl-14 sm:pr-10 lg:absolute lg:inset-0 lg:pl-12 lg:pr-8 ${
                    isActive
                      ? 'opacity-100 duration-500'
                      : 'pointer-events-none hidden opacity-0 duration-200 lg:flex'
                  }`}
                >
                  <div className="w-full max-w-full lg:w-[380px] xl:w-[450px]">
                    {/* Brand Mark + Two-Tone Heading */}
                    <div
                      className={`flex items-center gap-3 transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? 'translate-y-0 opacity-100 delay-150 duration-1000'
                          : 'translate-y-4 opacity-0 delay-0 duration-200'
                      }`}
                    >
                      <VoraMark className="h-7 w-7 shrink-0 text-brand-red sm:h-8 sm:w-8" />
                      <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl lg:text-[26px]">
                        <span className="text-brand-grey-dark">
                          {product.titleLight}{' '}
                        </span>
                        <span className="text-brand-red">
                          {product.titleBold}
                        </span>
                      </h3>
                    </div>

                    {/* Indented Content Below Heading */}
                    <div className="pl-3 sm:pl-3">
                      {/* Description */}
                      <p
                        className={`mt-4 max-w-xl font-sans text-sm leading-relaxed text-brand-grey transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-base ${
                          isActive
                            ? 'translate-y-0 opacity-100 delay-300 duration-1000'
                            : 'translate-y-5 opacity-0 delay-0 duration-200'
                        }`}
                      >
                        {product.description}
                      </p>

                      {/* Read More Button */}
                      <div
                        className={`mt-7 transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive
                            ? 'translate-y-0 opacity-100 delay-[700ms] duration-1000'
                            : 'translate-y-4 opacity-0 delay-0 duration-200'
                        }`}
                      >
                        <ArrowFillButton href="#contact" size="sm">
                          Read More
                        </ArrowFillButton>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Inactive Panel: Bottom Horizontal White Title (Always Mounted for Smooth Cross-Fade) */}
                <div
                  aria-hidden={isActive}
                  className={`relative z-10 flex flex-col justify-end px-4 pb-5 pt-16 transition-[opacity,transform] duration-300 ease-out sm:px-5 lg:absolute lg:inset-x-0 lg:bottom-0 ${
                    isActive
                      ? 'pointer-events-none hidden translate-y-2 opacity-0 lg:flex'
                      : 'translate-y-0 opacity-100'
                  }`}
                >
                  <h3 className="text-sm font-bold leading-snug tracking-tight text-white drop-shadow-sm lg:text-[13px] xl:text-[15px]">
                    <span className="block whitespace-nowrap">
                      {product.titleLight}
                    </span>
                    <span className="block whitespace-nowrap">
                      {product.titleBold}
                    </span>
                  </h3>
                  <span className="mt-1 text-[11px] font-semibold tracking-wider text-white/80 uppercase opacity-0 transition-opacity duration-300 group-hover/panel:opacity-100">
                    View &rarr;
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
