import { useEffect, useRef, useState } from 'react'
import { Helmet } from '@dr.pogodin/react-helmet'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageHeader from '../components/PageHeader'
import SectionTag from '../components/SectionTag'
import ArrowFillButton from '../components/ArrowFillButton'

gsap.registerPlugin(ScrollTrigger)

const cultureHighlights = [
  {
    number: '01',
    title: '35+ Years of Engineering Heritage',
    description:
      'Work alongside industry pioneers who introduced CO2-foamed EPE cap seals and indigenous induction heat seal liners in India.',
  },
  {
    number: '02',
    title: 'Global Cleanroom & Quality Standards',
    description:
      'Build expertise inside ISO 22000:2018 certified and US FDA DMF registered manufacturing lines serving clients in 25+ countries.',
  },
  {
    number: '03',
    title: 'Cross-Functional Learning',
    description:
      'Gain hands-on exposure across polymer extrusion, aluminium foil lamination, QA laboratory testing, and B2B technical sales.',
  },
  {
    number: '04',
    title: 'Safety & Long-Term Growth',
    description:
      'Thrive in a structured, safety-first workplace in Tarapur M.I.D.C. and Mumbai with mentorship and clear career progression.',
  },
]

const openPositions = [
  {
    id: 'production-supervisor',
    title: 'Production Supervisor – Extrusion & Lamination',
    department: 'Manufacturing & Engineering',
    location: 'Tarapur M.I.D.C., Boisar',
    type: 'Full-Time',
    experience: '3 – 5 Years',
    summary:
      'Oversee shift operations across co-extrusion, foil lamination, and high-speed punching lines while maintaining OEE and zero-defect targets.',
  },
  {
    id: 'qa-regulatory-executive',
    title: 'Quality Assurance & Regulatory Executive',
    department: 'Quality & Regulatory',
    location: 'Tarapur M.I.D.C., Boisar',
    type: 'Full-Time',
    experience: '2 – 4 Years',
    summary:
      'Manage incoming raw material inspection, seal-strength lab testing, ISO 22000:2018 audits, and US FDA DMF documentation.',
  },
  {
    id: 'rd-polymer-engineer',
    title: 'R&D Engineer – Polymer & Foil Sealing',
    department: 'Manufacturing & Engineering',
    location: 'Tarapur M.I.D.C., Boisar',
    type: 'Full-Time',
    experience: '2 – 5 Years',
    summary:
      'Develop multi-layer induction heat seal structures, conduct container compatibility trials, and support custom customer liner formulations.',
  },
  {
    id: 'b2b-sales-executive',
    title: 'B2B Sales Executive – Pharma & FMCG Packaging',
    department: 'Sales & Business Development',
    location: 'Mumbai / West India',
    type: 'Full-Time',
    experience: '2 – 4 Years',
    summary:
      'Drive technical sales of induction and non-induction cap liners with pharmaceutical, food, dairy, and agrochemical packaging clients.',
  },
  {
    id: 'maintenance-technician',
    title: 'Maintenance Technician – Converting & Slitting',
    department: 'Manufacturing & Engineering',
    location: 'Tarapur M.I.D.C., Boisar',
    type: 'Full-Time',
    experience: '2 – 5 Years',
    summary:
      'Execute preventive and breakdown maintenance on slitting, punching, and extrusion machinery to ensure uninterrupted production.',
  },
]

const departments = [
  'All Departments',
  'Manufacturing & Engineering',
  'Quality & Regulatory',
  'Sales & Business Development',
]

export default function CareersPage() {
  const pageRef = useRef(null)
  const [selectedDept, setSelectedDept] = useState('All Departments')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: openPositions[0].title,
    experience: '',
    portfolio: '',
    message: '',
  })
  const [consent, setConsent] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const filteredJobs =
    selectedDept === 'All Departments'
      ? openPositions
      : openPositions.filter((job) => job.department === selectedDept)

  const handleApplyClick = (jobTitle) => {
    setSubmitted(false)
    setFormData((prev) => ({ ...prev, position: jobTitle }))
    const target = document.querySelector('#apply-form')
    if (target) {
      if (window.__lenis) {
        window.__lenis.scrollTo(target)
      } else {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!pageRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-career-perk]',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.12,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#career-culture',
            start: 'top 82%',
            once: true,
          },
        },
      )

      gsap.fromTo(
        '[data-career-job]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#open-positions',
            start: 'top 82%',
            once: true,
          },
        },
      )
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <main ref={pageRef} id="careers" className="bg-brand-white">
      <Helmet>
        <title>Careers | Vora Seal Packaging</title>
        <meta
          name="description"
          content="Explore career opportunities at Vora Packaging Pvt. Ltd. (Vora Seal Packaging). Join our manufacturing, quality assurance, R&D, and B2B packaging sales teams in Tarapur & Mumbai."
        />
        <meta
          name="keywords"
          content="Vora Seal Packaging Careers, Vora Packaging jobs, Tarapur MIDC packaging jobs, induction liner manufacturing careers"
        />
        <meta property="og:site_name" content="Vora Seal Packaging" />
        <meta property="og:title" content="Careers | Vora Seal Packaging" />
        <meta
          property="og:description"
          content="Join Vora Seal Packaging and build your career in precision induction heat seal liners and closure solutions."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Hero Banner */}
      <PageHeader
        id="careers-hero"
        backgroundImage="/About/heroback.png"
        backgroundAlt="Careers at Vora Seal Packaging"
        titleLine1="Build Your Career"
        titleLine2="With Vora Seal"
        subtitle="Join an ISO 22000:2018 & US FDA DMF registered leader shaping precision induction heat seal liners and closure technology."
        ctaLabel="Explore Openings"
        ctaHref="#open-positions"
      />

      {/* Culture & Benefits Section */}
      <section
        id="career-culture"
        className="relative overflow-hidden py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <SectionTag>Life At Vora Seal</SectionTag>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-3xl lg:text-4xl">
              Why Grow <span className="text-brand-red">With Us</span>
            </h2>
            <p className="mt-3 font-sans text-sm leading-relaxed text-brand-grey sm:text-base">
              For over three decades, our people have powered India&apos;s most
              trusted closure sealing innovations. We combine precision
              manufacturing with a collaborative, growth-oriented culture.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cultureHighlights.map((item) => (
              <article
                key={item.number}
                data-career-perk
                className="group relative overflow-hidden rounded-2xl border border-brand-grey-border/85 bg-white p-6 shadow-[0_12px_30px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/40 hover:shadow-[0_18px_38px_rgba(214,40,45,0.09)]"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-red-light font-display text-xs font-extrabold text-brand-red transition-colors duration-300 group-hover:bg-brand-red group-hover:text-white">
                  {item.number}
                </span>
                <h3 className="mt-4 font-display text-lg font-extrabold text-brand-grey-dark">
                  {item.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-brand-grey">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section
        id="open-positions"
        className="relative overflow-hidden border-t border-brand-grey-border/70 bg-gradient-to-b from-brand-grey-light/60 via-brand-white to-brand-grey-light/40 py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <SectionTag>Current Opportunities</SectionTag>
              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-3xl lg:text-4xl">
                Open <span className="text-brand-red">Positions</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => {
                const isActive = selectedDept === dept
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setSelectedDept(dept)}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                      isActive
                        ? 'border-brand-red bg-brand-red text-white shadow-sm'
                        : 'border-brand-grey-border bg-white text-brand-grey-dark hover:border-brand-red/50 hover:text-brand-red'
                    }`}
                  >
                    {dept}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-10 space-y-4">
            {filteredJobs.map((job) => (
              <article
                key={job.id}
                data-career-job
                className="flex flex-col justify-between gap-6 rounded-2xl border border-brand-grey-border/90 bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-brand-red/40 hover:shadow-[0_16px_36px_rgba(15,23,42,0.08)] sm:p-7 lg:flex-row lg:items-center"
              >
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                    <span className="rounded-full bg-brand-red-light px-3 py-1 text-brand-red">
                      {job.department}
                    </span>
                    <span className="rounded-full border border-brand-grey-border bg-brand-grey-light/60 px-3 py-1 text-brand-grey-dark">
                      {job.location}
                    </span>
                    <span className="rounded-full border border-brand-grey-border bg-brand-grey-light/60 px-3 py-1 text-brand-grey">
                      {job.type} · {job.experience}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-extrabold text-brand-grey-dark sm:text-xl">
                    {job.title}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-brand-grey">
                    {job.summary}
                  </p>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => handleApplyClick(job.title)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-red px-5 py-2.5 text-xs font-bold tracking-wide text-white uppercase shadow-sm transition-all duration-200 hover:bg-brand-red-dark"
                  >
                    Apply Now
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section
        id="apply-form"
        className="relative overflow-hidden border-t border-brand-grey-border/70 bg-brand-white py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionTag className="justify-center">Join Our Team</SectionTag>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-3xl lg:text-4xl">
              Submit Your <span className="text-brand-red">Application</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl font-sans text-sm leading-relaxed text-brand-grey sm:text-base">
              Apply for an open role above or share your profile for future
              opportunities at Vora Packaging Pvt. Ltd.
            </p>
          </div>

          <div className="mt-10 rounded-3xl border border-brand-grey-border/90 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)] sm:p-9">
            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-red-light text-brand-red">
                  <svg
                    className="h-7 w-7"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <h3 className="mt-4 font-display text-xl font-extrabold text-brand-grey-dark">
                  Application Received, {formData.name || 'Candidate'}!
                </h3>
                <p className="mx-auto mt-2 max-w-md font-sans text-sm text-brand-grey">
                  Thank you for applying for{' '}
                  <strong className="text-brand-grey-dark">
                    {formData.position}
                  </strong>
                  . Our HR team will review your profile and reach out if your
                  background matches our requirements.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setConsent(false)
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      position: openPositions[0].title,
                      experience: '',
                      portfolio: '',
                      message: '',
                    })
                  }}
                  className="mt-6 cursor-pointer rounded-full border border-brand-red px-5 py-2 text-xs font-bold tracking-wide text-brand-red uppercase transition hover:bg-brand-red hover:text-white"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="career-name"
                      className="block text-xs font-bold tracking-wider text-brand-grey-dark uppercase"
                    >
                      Full Name <span className="text-brand-red">*</span>
                    </label>
                    <input
                      id="career-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Aarav Kulkarni"
                      className="mt-1.5 w-full rounded-xl border border-brand-grey-border bg-brand-grey-light/40 px-4 py-3 text-sm text-brand-grey-dark transition focus:border-brand-red focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="career-email"
                      className="block text-xs font-bold tracking-wider text-brand-grey-dark uppercase"
                    >
                      Email Address <span className="text-brand-red">*</span>
                    </label>
                    <input
                      id="career-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-brand-grey-border bg-brand-grey-light/40 px-4 py-3 text-sm text-brand-grey-dark transition focus:border-brand-red focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="career-phone"
                      className="block text-xs font-bold tracking-wider text-brand-grey-dark uppercase"
                    >
                      Phone Number <span className="text-brand-red">*</span>
                    </label>
                    <input
                      id="career-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98000 00000"
                      className="mt-1.5 w-full rounded-xl border border-brand-grey-border bg-brand-grey-light/40 px-4 py-3 text-sm text-brand-grey-dark transition focus:border-brand-red focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="career-position"
                      className="block text-xs font-bold tracking-wider text-brand-grey-dark uppercase"
                    >
                      Position Applying For{' '}
                      <span className="text-brand-red">*</span>
                    </label>
                    <select
                      id="career-position"
                      name="position"
                      value={formData.position}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-xl border border-brand-grey-border bg-brand-grey-light/40 px-4 py-3 text-sm text-brand-grey-dark transition focus:border-brand-red focus:bg-white focus:outline-none"
                    >
                      {openPositions.map((job) => (
                        <option key={job.id} value={job.title}>
                          {job.title}
                        </option>
                      ))}
                      <option value="General Application / Talent Pool">
                        General Application / Talent Pool
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="career-experience"
                      className="block text-xs font-bold tracking-wider text-brand-grey-dark uppercase"
                    >
                      Years of Experience
                    </label>
                    <input
                      id="career-experience"
                      name="experience"
                      type="text"
                      value={formData.experience}
                      onChange={handleChange}
                      placeholder="e.g. 3 Years"
                      className="mt-1.5 w-full rounded-xl border border-brand-grey-border bg-brand-grey-light/40 px-4 py-3 text-sm text-brand-grey-dark transition focus:border-brand-red focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="career-portfolio"
                      className="block text-xs font-bold tracking-wider text-brand-grey-dark uppercase"
                    >
                      LinkedIn / Resume Link
                    </label>
                    <input
                      id="career-portfolio"
                      name="portfolio"
                      type="url"
                      value={formData.portfolio}
                      onChange={handleChange}
                      placeholder="https://linkedin.com/in/your-profile"
                      className="mt-1.5 w-full rounded-xl border border-brand-grey-border bg-brand-grey-light/40 px-4 py-3 text-sm text-brand-grey-dark transition focus:border-brand-red focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="career-message"
                    className="block text-xs font-bold tracking-wider text-brand-grey-dark uppercase"
                  >
                    Cover Note / Key Skills
                  </label>
                  <textarea
                    id="career-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your experience in packaging, extrusion, QA, or B2B industrial sales..."
                    className="mt-1.5 w-full rounded-xl border border-brand-grey-border bg-brand-grey-light/40 px-4 py-3 text-sm text-brand-grey-dark transition focus:border-brand-red focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex items-start gap-2.5">
                  <input
                    id="career-consent"
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-brand-grey-border accent-brand-red focus:ring-2 focus:ring-brand-red"
                  />
                  <label
                    htmlFor="career-consent"
                    className="cursor-pointer font-sans text-xs leading-relaxed text-brand-grey-dark sm:text-sm"
                  >
                    I consent to the processing of my personal data for
                    recruitment and hiring evaluation purposes.
                  </label>
                </div>

                <div className="pt-1">
                  <ArrowFillButton type="submit" variant="solid">
                    Submit Application
                  </ArrowFillButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
