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
  const [activeIndex, setActiveIndex] = useState(1)
  const sectionRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('[data-products-animate]', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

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
      <div
        data-products-animate
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <SectionTag>Our Products</SectionTag>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-4xl">
              Engineered <span className="text-brand-red">Sealing Liners</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-brand-grey">
            Hover or select any product category to preview its sealing
            performance, construction, and applications.
          </p>
        </div>
      </div>

      {/* Full-Width Split-Panel Showcase (Matches Reference Design) */}
      <div data-products-animate className="mt-7 w-full sm:mt-9">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col border-y border-brand-grey-border/70 lg:h-[430px] lg:flex-row">
          {products.map((product, idx) => {
            const isActive = activeIndex === idx
            return (
              <div
                key={product.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                tabIndex={0}
                role="button"
                aria-expanded={isActive}
                aria-label={`${product.title} — ${product.subtitle}`}
                className={`group/panel relative flex cursor-pointer flex-col justify-end overflow-hidden border-b border-brand-grey-border/70 transition-[flex-grow,min-height,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-red lg:border-r lg:border-b-0 lg:last:border-r-0 ${
                  isActive
                    ? 'min-h-[340px] bg-slate-50 lg:min-h-0 lg:flex-[1.55]'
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

                {/* Active Panel: Clean White Editorial Content (Always Mounted for Zero-Lag Fade + Glide) */}
                <div
                  aria-hidden={!isActive}
                  className={`relative z-10 flex h-full flex-col justify-center px-6 py-8 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-10 lg:absolute lg:inset-0 lg:px-12 ${
                    isActive
                      ? 'translate-y-0 opacity-100 delay-100'
                      : 'pointer-events-none hidden translate-y-3 opacity-0 lg:flex'
                  }`}
                >
                  <div className="w-full max-w-full lg:w-[440px] xl:w-[500px]">
                    {/* Brand Mark + Two-Tone Heading */}
                    <div className="flex items-center gap-3">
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

                    {/* Description */}
                    <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-brand-grey sm:text-base">
                      {product.description}
                    </p>

                    {/* Concise Feature Points */}
                    <ul className="mt-4 space-y-2">
                      {product.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 font-sans text-xs leading-snug font-medium text-brand-grey-dark sm:text-sm"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Read More Button */}
                    <div className="mt-5">
                      <ArrowFillButton href="#contact" size="sm">
                        Read More
                      </ArrowFillButton>
                    </div>
                  </div>
                </div>

                {/* Inactive Panel: Bottom Horizontal White Title (Always Mounted for Smooth Cross-Fade) */}
                <div
                  aria-hidden={isActive}
                  className={`relative z-10 flex items-end justify-between px-6 pb-6 pt-16 transition-[opacity,transform] duration-300 ease-out sm:px-8 lg:absolute lg:inset-x-0 lg:bottom-0 ${
                    isActive
                      ? 'pointer-events-none hidden translate-y-2 opacity-0 lg:flex'
                      : 'translate-y-0 opacity-100'
                  }`}
                >
                  <h3 className="text-sm font-bold tracking-wide text-white drop-shadow-sm sm:text-base">
                    {product.title}
                  </h3>
                  <span className="text-xs font-semibold tracking-wider text-white/80 uppercase opacity-0 transition-opacity duration-300 group-hover/panel:opacity-100">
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
