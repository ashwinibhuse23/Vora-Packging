import { useEffect, useRef, useState } from 'react'
import { Helmet } from '@dr.pogodin/react-helmet'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageHeader from '../components/PageHeader'
import SectionTag from '../components/SectionTag'
import ArrowFillButton from '../components/ArrowFillButton'

gsap.registerPlugin(ScrollTrigger)

const sectors = [
  {
    id: 'food-beverages',
    name: 'Food & Beverages',
    image: '/home/food.png',
    linerType: 'Induction Heat Seal & Peelable Liners',
    containers: 'PET, Glass, HDPE & PP Jars',
    summary:
      'Preserves crispness, aroma, and shelf life for coffee, sauces, condiments, spreads, and dry food packs with tamper-evident protection.',
    highlights: [
      'ISO 22000:2018 food-safe certified structures',
      'Clean-peel & hermetic moisture barrier options',
      'High-speed induction sealing compatibility',
    ],
  },
  {
    id: 'pharma',
    name: 'Pharmaceuticals',
    image: '/home/pharma.png',
    linerType: 'US FDA DMF Registered IHS Liners',
    containers: 'HDPE, PET & Amber Glass Bottles',
    summary:
      'Engineered in cleanroom conditions for tablets, capsules, syrups, and nutraceuticals requiring strict tamper evidence and regulatory compliance.',
    highlights: [
      'US FDA Drug Master File (DMF) registered grades',
      'Zero-leakage oxygen and moisture protection',
      'Custom-printed tamper-evident foil branding',
    ],
  },
  {
    id: 'cosmetics',
    name: 'Cosmetics & Personal Care',
    image: '/home/cosmatic.png',
    linerType: 'Non-Induction & Laminated Liners',
    containers: 'PP, PET, Acrylic & Glass Jars',
    summary:
      'Clean, residue-free sealing for creams, lotions, serums, and personal care formulations that elevates unboxing aesthetics while preventing leakage.',
    highlights: [
      'Torque-activated & pressure-sensitive options',
      'Fragrance and essential-oil resistant laminates',
      'Smooth clean-peel finish without foil residue',
    ],
  },
  {
    id: 'edible-oil',
    name: 'Edible Oil',
    image: '/home/edible.png',
    linerType: 'Heavy-Duty Induction Foil Liners',
    containers: 'HDPE & PET Jerry Cans & Bottles',
    summary:
      'Leak-proof, oil-resistant hermetic seals engineered to withstand long-haul transport, stacking pressure, and temperature variations.',
    highlights: [
      'Superior resistance to vegetable & cooking oils',
      'High bond strength on oily bottle neck rims',
      'Anti-counterfeit & tamper-evident security',
    ],
  },
  {
    id: 'dairy',
    name: 'Dairy',
    image: '/home/dairy.png',
    linerType: 'Hygienic Food-Grade Seal Liners',
    containers: 'HDPE, PP & Glass Containers',
    summary:
      'Maintains freshness and prevents spoilage for ghee, milk powders, flavored dairy drinks, and probiotic products across cold and ambient chains.',
    highlights: [
      'Moisture-lock barrier for dairy powders & ghee',
      'Odorless, food-contact compliant polymers',
      'Consistent seal integrity under refrigeration',
    ],
  },
  {
    id: 'agro-chemicals',
    name: 'Agro Chemicals',
    image: '/home/agro.png',
    linerType: 'Chemical-Resistant & Vented Liners',
    containers: 'HDPE, Co-Ex & Fluorinated Containers',
    summary:
      'High-barrier, chemical-resistant and breathable vented closures designed for pesticides, herbicides, fertilizers, and crop protection liquids.',
    highlights: [
      'Vented liners to prevent container paneling/bulging',
      'Resistant to aggressive solvents & formulations',
      'Heavy-duty transport leak prevention',
    ],
  },
  {
    id: 'lubricant-oils',
    name: 'Lubricant Oils',
    image: '/home/oil.png',
    linerType: '2-Piece & 1-Piece Industrial IHS Liners',
    containers: 'HDPE Bottles, Cans & Drums',
    summary:
      'Rugged induction seals built for automotive oils, greases, and industrial lubricants to guarantee brand authenticity and zero transit spillage.',
    highlights: [
      'Custom-embossed & printed anti-counterfeit foil',
      'Foam-backed 2-piece resealable constructions',
      'High-torque tolerance for industrial capping lines',
    ],
  },
]

export default function IndustriesPage() {
  const pageRef = useRef(null)
  const [selectedId, setSelectedId] = useState('all')

  const visibleSectors =
    selectedId === 'all'
      ? sectors
      : sectors.filter((sector) => sector.id === selectedId)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!pageRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-industries-header]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.15,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#industries-grid',
            start: 'top 82%',
            once: true,
          },
        },
      )

      gsap.fromTo(
        '[data-sector-card]',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.12,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#industries-cards',
            start: 'top 84%',
            once: true,
          },
        },
      )
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <main ref={pageRef} id="industries" className="bg-brand-white">
      <Helmet>
        <title>Industries We Serve | Vora Seal Packaging</title>
        <meta
          name="description"
          content="Explore Vora Seal Packaging's precision closure and induction sealing liner solutions for Food & Beverages, Pharmaceuticals, Cosmetics, Dairy, Edible Oil, Agrochemicals, and Lubricants."
        />
        <meta
          name="keywords"
          content="Vora Seal Packaging industries, pharma induction liners, food sealing liners, cosmetic cap liners, agrochemical vented liners, lubricant oil seals"
        />
        <meta property="og:site_name" content="Vora Seal Packaging" />
        <meta
          property="og:title"
          content="Industries We Serve | Vora Seal Packaging"
        />
        <meta
          property="og:description"
          content="ISO 22000:2018 certified and US FDA DMF compliant sealing liners tailored for 7 core global industries."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Hero Banner */}
      <PageHeader
        id="industries-hero"
        backgroundImage="/Industries/industryback.png"
        backgroundAlt="Industries served by Vora Seal Packaging"
        titleLine1="Industries We Serve"
        titleLine2="Tailored Sealing Solutions"
        subtitle="Delivering ISO 22000:2018 certified and US FDA DMF compliant closure liners engineered for diverse global packaging lines."
        ctaLabel="Explore Sectors"
        ctaHref="#industries-grid"
      />

      {/* Filterable Industry Sectors Grid */}
      <section
        id="industries-grid"
        className="relative overflow-hidden border-t border-brand-grey-border/70 bg-gradient-to-b from-brand-grey-light/50 via-brand-white to-brand-grey-light/40 py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header + Sector Filter Pills */}
          <div
            data-industries-header
            className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div>
              <SectionTag>Sector Expertise</SectionTag>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-4xl">
                Engineered For{' '}
                <span className="text-brand-red">Every Industry</span>
              </h2>
              <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-brand-grey sm:text-base">
                Select an industry below to explore our recommended liner
                constructions, container compatibilities, and barrier protection
                benefits.
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedId('all')}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold tracking-wide transition ${
                  selectedId === 'all'
                    ? 'border-brand-red bg-brand-red text-white shadow-sm'
                    : 'border-brand-grey-border bg-white text-brand-grey-dark hover:border-brand-red/50 hover:text-brand-red'
                }`}
              >
                All Sectors
              </button>
              {sectors.map((sector) => (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => setSelectedId(sector.id)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold tracking-wide transition ${
                    selectedId === sector.id
                      ? 'border-brand-red bg-brand-red text-white shadow-sm'
                      : 'border-brand-grey-border bg-white text-brand-grey-dark hover:border-brand-red/50 hover:text-brand-red'
                  }`}
                >
                  {sector.name}
                </button>
              ))}
            </div>
          </div>

          {/* Sector Cards Grid */}
          <div
            id="industries-cards"
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleSectors.map((sector) => (
              <article
                key={sector.id}
                data-sector-card
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-brand-grey-border/85 bg-white p-6 shadow-[0_14px_34px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/40 hover:shadow-[0_20px_45px_rgba(220,38,38,0.12)]"
              >
                {/* Top Pod Image + Title */}
                <div className="flex items-center gap-4">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-brand-grey-light/70 p-2 transition-transform duration-300 group-hover:scale-105">
                    <img
                      src={sector.image}
                      alt={sector.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold tracking-[0.14em] text-brand-red uppercase">
                      {sector.containers}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-extrabold text-brand-grey-dark">
                      {sector.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-brand-grey">
                      {sector.linerType}
                    </p>
                  </div>
                </div>

                {/* Summary */}
                <p className="mt-4 font-sans text-sm leading-relaxed text-brand-grey-dark/85">
                  {sector.summary}
                </p>

                {/* Key Highlights */}
                <ul className="mt-4 space-y-2 border-t border-brand-grey-border/70 pt-4">
                  {sector.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-sans text-xs leading-snug font-medium text-brand-grey-dark"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Card Footer CTA */}
                <div className="mt-auto pt-6">
                  <ArrowFillButton href="#contact" size="sm">
                    Request Samples
                  </ArrowFillButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Technical Consultation Banner */}
      <section className="relative overflow-hidden border-t border-white/10 bg-slate-950 py-12 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-1/4 h-64 w-64 rounded-full bg-brand-red/15 blur-3xl"
        />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <SectionTag>Custom Engineering</SectionTag>
            <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-white uppercase sm:text-3xl">
              Need A Custom Liner For Your{' '}
              <span className="text-brand-red">Container?</span>
            </h2>
            <p className="mt-2 max-w-2xl font-sans text-sm text-slate-300 sm:text-base">
              Share your cap diameter, bottle resin, and product formulation —
              our R&amp;D team will recommend and sample the ideal seal
              structure.
            </p>
          </div>
          <ArrowFillButton href="#contact" variant="solid">
            Consult Our Team
          </ArrowFillButton>
        </div>
      </section>
    </main>
  )
}
