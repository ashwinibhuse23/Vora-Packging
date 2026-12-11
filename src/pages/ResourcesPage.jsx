import { useEffect, useRef, useState } from 'react'
import { Helmet } from '@dr.pogodin/react-helmet'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageHeader from '../components/PageHeader'
import SectionTag from '../components/SectionTag'
import ArrowFillButton from '../components/ArrowFillButton'

gsap.registerPlugin(ScrollTrigger)

const blogArticles = [
  {
    id: 'dmf-registration-pharma',
    category: 'Pharma Compliance',
    readTime: '4 min read',
    date: 'Nov 2026',
    title: 'Why DMF Registration Matters for Pharmaceutical Bottle Seals',
    excerpt:
      'Understanding Drug Master File requirements for packaging materials that come in direct contact with pharmaceutical products.',
    image: '/blog1.png',
  },
  {
    id: 'ihs-vs-non-induction',
    category: 'Sealing Technology',
    readTime: '5 min read',
    date: 'Oct 2026',
    title:
      'Induction Heat Seal vs. Non-Induction Liners: Choosing the Right Fit',
    excerpt:
      'A practical guide to selecting tamper-evident induction liners, EPE wads, and pressure-sensitive seals by container material.',
    image: '/blog2.png',
  },
  {
    id: 'co2-gas-foaming-epe',
    category: 'Sustainability',
    readTime: '3 min read',
    date: 'Sep 2026',
    title: 'Transitioning to CO2 Gas Foaming in EPE Cap Liner Production',
    excerpt:
      'How replacing Freon with CO2 gas foaming improves environmental responsibility while maintaining consistent liner compressibility.',
    image: '/blog3.png',
  },
]

const upcomingEvents = [
  {
    title: 'Pharmapack & CPHI Packaging Showcase 2027',
    date: 'February 18 – 20, 2027',
    location: 'Mumbai, India',
    category: 'Pharmaceutical Packaging',
    description:
      'Discover our US FDA DMF registered induction heat seal liners, cleanroom manufacturing standards, and anti-counterfeit printed foil closures.',
  },
  {
    title: 'PackPlus & India Packaging Expo 2027',
    date: 'August 05 – 07, 2027',
    location: 'New Delhi, India',
    category: 'Food, Beverage & FMCG',
    description:
      'Live demonstrations of high-speed 1-piece and 2-piece induction liners, vented agrochemical wads, and ISO 22000:2018 certified food-grade seals.',
  },
]

const pastEvents = [
  {
    title: 'Dairy Industry Expo 2026',
    date: 'October 16 – 18, 2026',
    location: 'The Ramkrishna Lawns, Kolhapur',
    category: 'Dairy Sealing Solutions',
    description:
      'Presented tamper-evident, leak-proof, and freshness-preserving dairy sealing solutions under "Let\'s Seal the Future" for flavored milk, yogurt, and ghee packaging.',
  },
  {
    title: 'CPHI & PMEC India 2026',
    date: 'November 24 – 26, 2026',
    location: 'Greater Noida, India',
    category: 'Pharma & Nutraceuticals',
    description:
      'Showcased clean-peel pharmaceutical induction liners and discussed regulatory export documentation with global QA leaders.',
  },
  {
    title: 'DrinkTech & FoodPack Summit 2025',
    date: 'October 14 – 16, 2025',
    location: 'Mumbai, India',
    category: 'Beverage & Edible Oil',
    description:
      'Presented oil-resistant laminated foil liners and tamper-evident closures engineered for high-speed PET and HDPE bottling lines.',
  },
  {
    title: 'India Star Packaging Excellence Meet',
    date: 'March 2025',
    location: 'Pune, India',
    category: 'Innovation & Sustainability',
    description:
      'Highlighted our CO2 gas foaming EPE technology and recyclable multi-layer barrier liner developments.',
  },
]

export default function ResourcesPage() {
  const pageRef = useRef(null)
  const [eventFilter, setEventFilter] = useState('all')

  const showUpcoming = eventFilter === 'all' || eventFilter === 'upcoming'
  const showPast = eventFilter === 'all' || eventFilter === 'past'

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!pageRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-resource-blog]',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.16,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#insights',
            start: 'top 82%',
            once: true,
          },
        },
      )

      gsap.fromTo(
        '[data-resource-event]',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.14,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#events',
            start: 'top 82%',
            once: true,
          },
        },
      )
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <main ref={pageRef} id="resources" className="bg-brand-white">
      <Helmet>
        <title>Resources | Insights &amp; Events | Vora Seal Packaging</title>
        <meta
          name="description"
          content="Explore technical blogs, industry insights, upcoming trade exhibitions, and past events from Vora Seal Packaging."
        />
        <meta
          name="keywords"
          content="Vora Seal Packaging resources, packaging blogs, induction sealing insights, pharma packaging events, Vora Packaging exhibitions"
        />
        <meta property="og:site_name" content="Vora Seal Packaging" />
        <meta
          property="og:title"
          content="Resources | Insights & Events | Vora Seal Packaging"
        />
        <meta
          property="og:description"
          content="Technical insights on induction sealing liners, DMF compliance, sustainability, plus upcoming and past industry events."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Hero Banner */}
      <PageHeader
        id="resources-hero"
        backgroundImage="/home/Foil Liners and Sealed Glass Jar.png"
        backgroundAlt="Vora Seal Packaging resources, insights, and events"
        titleLine1="Resources & Insights"
        titleLine2="Blogs & Industry Events"
        subtitle="Technical guides on induction sealing, regulatory compliance, sustainability, and where to meet Vora Seal Packaging at global exhibitions."
        ctaLabel="Explore Insights"
        ctaHref="#insights"
      />

      {/* Insights & Blogs Section */}
      <section
        id="insights"
        className="relative overflow-hidden border-t border-brand-grey-border/70 bg-brand-white py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionTag>Insights &amp; Blogs</SectionTag>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-4xl">
                Packaging{' '}
                <span className="text-brand-red">Insights &amp; Guides</span>
              </h2>
            </div>
            <p className="max-w-md font-sans text-sm leading-relaxed text-brand-grey">
              Expert perspectives on closure sealing technology, pharma
              regulatory standards, and eco-conscious manufacturing.
            </p>
          </div>

          {/* Blog Cards Grid */}
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {blogArticles.map((article) => (
              <article
                key={article.id}
                data-resource-blog
                className="group flex flex-col overflow-hidden rounded-3xl border border-brand-grey-border/85 bg-white shadow-[0_14px_34px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/40 hover:shadow-[0_20px_45px_rgba(220,38,38,0.12)]"
              >
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-brand-red px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
                    {article.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold text-brand-grey">
                    <span>{article.date}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-lg font-extrabold leading-snug text-brand-grey-dark transition-colors group-hover:text-brand-red">
                    {article.title}
                  </h3>

                  <p className="mt-2.5 flex-1 font-sans text-sm leading-relaxed text-brand-grey">
                    {article.excerpt}
                  </p>

                  <div className="mt-5 border-t border-brand-grey-border/70 pt-4">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 font-display text-xs font-extrabold tracking-wider text-brand-grey-dark uppercase transition-colors hover:text-brand-red"
                    >
                      <span>Request Technical Brief</span>
                      <span aria-hidden="true" className="text-brand-red">
                        &rarr;
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section (Future & Past Events) */}
      <section
        id="events"
        className="relative overflow-hidden border-t border-white/10 bg-slate-950 py-14 sm:py-16 lg:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-brand-red/12 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header + Filter Pills */}
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <SectionTag>Exhibitions &amp; Summits</SectionTag>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
                Upcoming &amp;{' '}
                <span className="text-brand-red">Past Events</span>
              </h2>
              <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-slate-300 sm:text-base">
                Connect with our technical and export specialists at leading
                packaging, pharmaceutical, and food processing trade shows.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', label: 'All Events' },
                { id: 'upcoming', label: 'Future Events' },
                { id: 'past', label: 'Past Events' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setEventFilter(tab.id)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold tracking-wide transition ${
                    eventFilter === tab.id
                      ? 'border-brand-red bg-brand-red text-white'
                      : 'border-white/20 bg-white/5 text-slate-200 hover:border-brand-red/60 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Future / Upcoming Events */}
          {showUpcoming && (
            <div className="mt-10">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <h3 className="font-display text-lg font-extrabold tracking-wide text-white uppercase">
                  Future &amp; Upcoming Events
                </h3>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {upcomingEvents.map((event) => (
                  <article
                    key={event.title}
                    data-resource-event
                    className="flex flex-col justify-between rounded-3xl border border-white/15 bg-gradient-to-b from-slate-900/95 via-slate-900/85 to-slate-950/95 p-6 shadow-[0_18px_45px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/50 sm:p-8"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3 py-1 text-[11px] font-bold tracking-wider text-emerald-300 uppercase">
                          Upcoming
                        </span>
                        <span className="text-xs font-semibold text-brand-red">
                          {event.category}
                        </span>
                      </div>

                      <h4 className="mt-4 font-display text-xl font-extrabold text-white">
                        {event.title}
                      </h4>

                      <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300">
                        <span>{event.date}</span>
                        <span aria-hidden="true">&bull;</span>
                        <span>{event.location}</span>
                      </div>

                      <p className="mt-3 font-sans text-sm leading-relaxed text-slate-300">
                        {event.description}
                      </p>
                    </div>

                    <div className="mt-6">
                      <ArrowFillButton href="#contact" size="sm">
                        Book A Meeting
                      </ArrowFillButton>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Past Events */}
          {showPast && (
            <div className={showUpcoming ? 'mt-12' : 'mt-10'}>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
                <h3 className="font-display text-lg font-extrabold tracking-wide text-white uppercase">
                  Past Events
                </h3>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {pastEvents.map((event) => (
                  <article
                    key={event.title}
                    data-resource-event
                    className="flex flex-col rounded-2xl border border-white/10 bg-slate-900/60 p-6 transition-all duration-300 hover:border-white/25"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-white/15 bg-white/5 px-3 py-0.5 text-[11px] font-bold tracking-wider text-slate-300 uppercase">
                        Completed
                      </span>
                      <span className="text-xs font-medium text-brand-red">
                        {event.date}
                      </span>
                    </div>

                    <h4 className="mt-3.5 font-display text-lg font-extrabold text-white">
                      {event.title}
                    </h4>
                    <p className="mt-1 text-xs font-semibold text-slate-400">
                      {event.location} &middot; {event.category}
                    </p>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-slate-300">
                      {event.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
