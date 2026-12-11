import { useEffect, useRef, useState } from 'react'
import { Helmet } from '@dr.pogodin/react-helmet'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageHeader from '../components/PageHeader'
import SectionTag from '../components/SectionTag'
import ArrowFillButton from '../components/ArrowFillButton'

gsap.registerPlugin(ScrollTrigger)

const productRanges = [
  {
    id: 'induction-heat-seal-liners',
    index: '01',
    category: 'Hermetic Induction Series',
    titleDark: 'Induction Heat',
    titleRed: 'Seal Liners',
    image: '/home/Cobalt Bottle and Silver Heat Seal Liners.png',
    constructions: '1-Piece & 2-Piece (EPE Foam, Pulp & Cardboard Backed)',
    compatibility: 'HDPE, PET, PP, PVC & Glass',
    summary:
      'Precision-engineered induction foil liners delivering airtight, tamper-evident sealing for pharmaceutical, food, beverage, edible oil, and agrochemical containers.',
    features: [
      'Tamper-evident & hermetic seal against moisture, oxygen, and contamination',
      'Available in clean-peel, weld-seal, and custom-printed foil finishes',
      'US FDA DMF registered grades for regulated pharmaceutical exports',
    ],
  },
  {
    id: 'non-induction-seal-liners',
    index: '02',
    category: 'Pressure & Torque Activated',
    titleDark: 'Non-Induction',
    titleRed: 'Seal Liners',
    image: '/home/Non-Induction Seal Liner Demonstration.png',
    constructions: 'Pressure-Sensitive (PS), EPE Foam & Vented Cap Seals',
    compatibility: 'PP, PET, HDPE, Acrylic & Glass Jars',
    summary:
      'Reliable pressure-sensitive and torque-activated liners requiring no induction sealing machinery—ideal for dry foods, nutraceuticals, cosmetics, and personal care.',
    features: [
      'Instant seal activation under standard capping torque with zero heat equipment',
      'Breathable vented and EPE foam variants to prevent container paneling',
      'Clean, residue-free peel for effortless consumer unboxing',
    ],
  },
  {
    id: 'laminated-liners',
    index: '03',
    category: 'Multi-Layer Barrier Structures',
    titleDark: 'Laminated',
    titleRed: 'Liners',
    image: '/home/Foil Liners and Sealed Glass Jar.png',
    constructions: 'Multi-Layer Aluminium Foil, Polymer & Paper Laminates',
    compatibility: 'Oils, Solvents, Fragrances, Food & Pharma',
    summary:
      'Custom multi-layer foil, polymer, and paper laminates engineered for superior chemical resistance, aroma retention, and high-speed capping performance.',
    features: [
      'High-barrier multi-layer structures tailored for aggressive formulations',
      'Aroma-retaining & oil-resistant grades for lubricants, ghee, and cosmetics',
      'Custom-slit roll widths, thicknesses, and die-cut wad sizes',
    ],
  },
]

const capabilities = [
  {
    title: 'Custom Die-Cutting & Slitting',
    detail:
      'Precision-cut wads and continuous reels sized to your exact cap diameter and capping line speed.',
  },
  {
    title: 'Brand-Printed Foil',
    detail:
      'Anti-counterfeit custom logos, tamper-evident text, and batch-ready foil printing.',
  },
  {
    title: 'ISO 22000:2018 & Cleanroom',
    detail:
      'Hygienic food-safe and pharmaceutical cleanroom manufacturing with US FDA DMF registration.',
  },
]

export default function ProductsPage() {
  const pageRef = useRef(null)
  const [selectedId, setSelectedId] = useState('all')

  const visibleProducts =
    selectedId === 'all'
      ? productRanges
      : productRanges.filter((item) => item.id === selectedId)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!pageRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-products-page-header]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.15,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#products-catalog',
            start: 'top 82%',
            once: true,
          },
        },
      )

      gsap.fromTo(
        '[data-product-range-card]',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.15,
          stagger: 0.16,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#products-list',
            start: 'top 84%',
            once: true,
          },
        },
      )
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <main ref={pageRef} id="products" className="bg-brand-white">
      <Helmet>
        <title>Products | Vora Seal Packaging</title>
        <meta
          name="description"
          content="Explore Vora Seal Packaging's precision-engineered Induction Heat Seal Liners, Non-Induction Seal Liners, and Multi-Layer Laminated Liners for pharma, food, beverage, cosmetics, agrochemical, and lubricant containers."
        />
        <meta
          name="keywords"
          content="Vora Seal Packaging products, induction heat seal liners, non-induction seal liners, laminated liners, EPE cap seals, tamper-evident liners"
        />
        <meta property="og:site_name" content="Vora Seal Packaging" />
        <meta property="og:title" content="Products | Vora Seal Packaging" />
        <meta
          property="og:description"
          content="ISO 22000:2018 certified and US FDA DMF registered induction, non-induction, and laminated closure liners."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Hero Banner */}
      <PageHeader
        id="products-hero"
        backgroundImage="/home/Cobalt Bottle and Silver Heat Seal Liners.png"
        backgroundAlt="Vora Seal Packaging closure sealing liners"
        titleLine1="Our Products"
        titleLine2="Engineered Sealing Liners"
        subtitle="Precision-manufactured induction, non-induction, and multi-layer laminated closure liners for tamper-evident security and extended shelf life."
        ctaLabel="Explore Product Ranges"
        ctaHref="#products-catalog"
      />

      {/* Product Ranges Catalog */}
      <section
        id="products-catalog"
        className="relative overflow-hidden border-t border-brand-grey-border/70 bg-gradient-to-b from-brand-grey-light/50 via-brand-white to-brand-grey-light/40 py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header + Category Filter Pills */}
          <div
            data-products-page-header
            className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div>
              <SectionTag>Product Portfolio</SectionTag>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-4xl">
                Closure Sealing{' '}
                <span className="text-brand-red">Solutions</span>
              </h2>
              <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-brand-grey sm:text-base">
                Every liner is engineered for consistent seal integrity,
                regulatory compliance, and smooth compatibility with high-speed
                packaging lines.
              </p>
            </div>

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
                All Products
              </button>
              {productRanges.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold tracking-wide transition ${
                    selectedId === item.id
                      ? 'border-brand-red bg-brand-red text-white shadow-sm'
                      : 'border-brand-grey-border bg-white text-brand-grey-dark hover:border-brand-red/50 hover:text-brand-red'
                  }`}
                >
                  {item.titleDark} {item.titleRed}
                </button>
              ))}
            </div>
          </div>

          {/* Product Range Cards */}
          <div id="products-list" className="mt-10 space-y-8">
            {visibleProducts.map((product, idx) => {
              const isReversed = idx % 2 === 1
              return (
                <article
                  key={product.id}
                  data-product-range-card
                  className="group overflow-hidden rounded-3xl border border-brand-grey-border/90 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.07)] transition-all duration-300 hover:border-brand-red/35 hover:shadow-[0_22px_55px_rgba(220,38,38,0.12)]"
                >
                  <div className="grid items-stretch lg:grid-cols-12">
                    {/* Product Image Column */}
                    <div
                      className={`relative flex min-h-[260px] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-100 via-white to-slate-200/70 p-6 sm:p-8 lg:col-span-5 ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <span className="absolute top-4 left-4 rounded-full bg-brand-red px-3 py-1 text-[11px] font-extrabold tracking-widest text-white uppercase">
                        {product.index} &middot; {product.category}
                      </span>
                      <img
                        src={product.image}
                        alt={`${product.titleDark} ${product.titleRed}`}
                        className="h-56 w-full max-w-[340px] object-contain transition-transform duration-500 ease-out group-hover:scale-105 sm:h-64"
                      />
                    </div>

                    {/* Product Details Column */}
                    <div
                      className={`flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                        <span className="text-brand-grey-dark">
                          {product.titleDark}{' '}
                        </span>
                        <span className="text-brand-red">
                          {product.titleRed}
                        </span>
                      </h3>

                      <p className="mt-3 font-sans text-sm leading-relaxed text-brand-grey sm:text-base">
                        {product.summary}
                      </p>

                      {/* Specs Grid */}
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-brand-grey-border/70 bg-brand-grey-light/50 px-4 py-3">
                          <span className="text-[11px] font-bold tracking-wider text-brand-grey uppercase">
                            Constructions
                          </span>
                          <p className="mt-0.5 text-xs font-semibold text-brand-grey-dark sm:text-sm">
                            {product.constructions}
                          </p>
                        </div>
                        <div className="rounded-xl border border-brand-grey-border/70 bg-brand-grey-light/50 px-4 py-3">
                          <span className="text-[11px] font-bold tracking-wider text-brand-grey uppercase">
                            Container Compatibility
                          </span>
                          <p className="mt-0.5 text-xs font-semibold text-brand-grey-dark sm:text-sm">
                            {product.compatibility}
                          </p>
                        </div>
                      </div>

                      {/* Key Features */}
                      <ul className="mt-5 space-y-2">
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

                      <div className="mt-7">
                        <ArrowFillButton href="#contact" size="sm">
                          Request Samples
                        </ArrowFillButton>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Capabilities & Quality Strip (Dark Theme) */}
      <section className="relative overflow-hidden border-t border-white/10 bg-slate-950 py-12 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-64 w-64 rounded-full bg-brand-red/12 blur-3xl"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {capabilities.map((cap) => (
              <div
                key={cap.title}
                className="rounded-2xl border border-white/15 bg-slate-900/80 p-6 backdrop-blur-md"
              >
                <span className="block h-1 w-10 rounded-full bg-brand-red" />
                <h3 className="mt-4 font-display text-lg font-extrabold text-white">
                  {cap.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-slate-300">
                  {cap.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
            <p className="font-sans text-sm text-slate-300 sm:text-base">
              Looking for custom liner thicknesses, diameters, or sample rolls
              for line trials?
            </p>
            <ArrowFillButton href="#contact" variant="solid">
              Consult Our Team
            </ArrowFillButton>
          </div>
        </div>
      </section>
    </main>
  )
}
