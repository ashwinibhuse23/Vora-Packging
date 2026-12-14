import { useEffect, useRef, useState } from 'react'
import { Helmet } from '@dr.pogodin/react-helmet'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTag from '../components/SectionTag'
import ArrowFillButton from '../components/ArrowFillButton'
import PageHeader from '../components/PageHeader'

gsap.registerPlugin(ScrollTrigger)

const contactChannels = [
  {
    icon: 'mail',
    label: 'Email Us',
    links: [
      { value: 'pankaj@vorapack.com', href: 'mailto:pankaj@vorapack.com' },
      {
        value: 'hetal.shah@vorapack.com',
        href: 'mailto:hetal.shah@vorapack.com',
      },
    ],
    detail: 'For product enquiries, technical sheets & export orders',
  },
  {
    icon: 'phone',
    label: 'Call Us',
    value: '+91- 9377922930',
    href: 'tel:+91- 9377922930',
    detail: 'Mon – Sat, 9:00 AM – 7:00 PM IST',
  },
  {
    icon: 'location',
    label: 'Head Office & Plant',
    value: 'G-27, M.I.D.C., Tarapur, Boisar,Maharashtra - 401506 India',
   
    detail: 'Serving domestic & 25+ international markets',
  },
]

const regionalEmails = [
  {
    region: 'South India',
    subRegion: '(Tamil Nadu / Kerala)',
    email: 'h.tuffy@vorapack.com',
  },
  {
    region: 'South India',
    subRegion: '(Karnataka / Andhra)',
    email: 'rajshekar.p@vorapack.com',
  },
  {
    region: 'South / North India',
    subRegion: 'Domestic Sales',
    email: 'hetal.shah@vorapack.com',
  },
  {
    region: 'Exports',
    subRegion: 'International Markets',
    email: 'v.bhuta@vorapack.com',
  },
]

function ContactIcon({ type }) {
  const cls = 'h-5 w-5'
  switch (type) {
    case 'mail':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 8l9 6 9-6" />
          <rect x="3" y="5" width="18" height="14" rx="2" />
        </svg>
      )
    case 'phone':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.12.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0122 16.92z" />
        </svg>
      )
    default:
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      )
  }
}

export default function ContactUsPage() {
  const pageRef = useRef(null)

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    product: 'Induction Heat Seal Liners',
    industry: 'Pharmaceuticals',
    message: '',
  })
  const [agreed, setAgreed] = useState(false)
  const [newsletterAgreed, setNewsletterAgreed] = useState(false)
  const [submitted, setSubmitted] = useState(false)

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

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-contact-animate]',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.15,
          stagger: 0.16,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#contact-form',
            start: 'top 82%',
            once: true,
          },
        },
      )

      gsap.fromTo(
        '[data-region-card]',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.12,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#regional-contacts',
            start: 'top 84%',
            once: true,
          },
        },
      )
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <main ref={pageRef} id="contact" className="bg-brand-white">
      <Helmet>
        <title>Contact Us | Vora Seal Packaging</title>
        <meta
          name="description"
          content="Contact Vora Seal Packaging for induction heat seal liners, non-induction seal liners, laminated liners, custom samples, and technical consultations."
        />
        <meta
          name="keywords"
          content="Contact Vora Seal Packaging, induction liner enquiry, sample request, closure sealing Mumbai, Vora Packaging Pvt Ltd"
        />
        <meta property="og:site_name" content="Vora Seal Packaging" />
        <meta property="og:title" content="Contact Us | Vora Seal Packaging" />
        <meta
          property="og:description"
          content="Reach out to Vora Seal Packaging for custom sealing liner samples, technical specifications, and global export enquiries."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Hero Banner */}
      <PageHeader
        id="contact-hero"
        backgroundImage="/About/voraoffice.png"
        backgroundAlt="Vora Seal Packaging office"
        titleLine1="Contact Vora Seal"
        titleLine2="Let's Seal Your Success"
        subtitle="Request custom liner samples, technical specifications, or partner with our engineering team for your packaging line."
        ctaLabel=""
      />

      {/* Contact Info & Enquiry Form Section */}
      <section
        id="contact-form"
        className="relative overflow-hidden border-t border-brand-grey-border/70 bg-gradient-to-b from-brand-grey-light/50 via-brand-white to-brand-grey-light/40 pt-14 pb-8 sm:pt-16 sm:pb-10 lg:pt-16 lg:pb-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Contact Channels */}
            <div data-contact-animate className="lg:col-span-5">
              <SectionTag>Get In Touch</SectionTag>
              <p className="mt-4 font-sans text-sm leading-relaxed text-brand-grey sm:text-base">
                Whether you need high-barrier pharmaceutical induction liners or
                custom-printed food closures, our team responds promptly with
                tailored guidance and sample kits.
              </p>

              {/* Contact Cards */}
              <div className="mt-7 space-y-4">
                {contactChannels.map((item) => {
                  const cardClasses =
                    'group flex items-start gap-4 rounded-2xl border border-brand-grey-border/80 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-red/40 hover:shadow-[0_14px_30px_rgba(220,38,38,0.1)]'

                  const inner = (
                    <>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-red-light text-brand-red transition-colors duration-300 group-hover:bg-brand-red group-hover:text-white">
                        <ContactIcon type={item.icon} />
                      </span>
                      <div>
                        <span className="text-xs font-bold tracking-wider text-brand-grey uppercase">
                          {item.label}
                        </span>
                        {item.links ? (
                          <div className="mt-0.5 flex flex-col gap-0.5">
                            {item.links.map((link) => (
                              <a
                                key={link.value}
                                href={link.href}
                                className="text-base font-bold text-brand-grey-dark transition-colors hover:text-brand-red"
                              >
                                {link.value}
                              </a>
                            ))}
                          </div>
                        ) : (
                          <p className="mt-0.5 text-base font-bold text-brand-grey-dark transition-colors group-hover:text-brand-red">
                            {item.value}
                          </p>
                        )}
                        <p className="mt-0.5 text-xs text-brand-grey">
                          {item.detail}
                        </p>
                      </div>
                    </>
                  )

                  return item.links ? (
                    <div key={item.label} className={cardClasses}>
                      {inner}
                    </div>
                  ) : (
                    <a key={item.label} href={item.href} className={cardClasses}>
                      {inner}
                    </a>
                  )
                })}
              </div>

              {/* Compliance Pill */}
              <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-brand-red/25 bg-brand-red-light/70 px-4 py-2 text-xs font-semibold text-brand-grey-dark">
                <span className="h-2 w-2 rounded-full bg-brand-red" />
                ISO 22000:2018 Certified &middot; US FDA DMF Registered
              </div>
            </div>

            {/* Right Column: Interactive Enquiry Form */}
            <div data-contact-animate className="lg:col-span-7 lg:mt-8">
              <div className="rounded-3xl border border-brand-grey-border/90 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)] sm:p-8 lg:p-10">
                <h3 className="font-display text-2xl font-extrabold tracking-tight text-brand-grey-dark uppercase">
                  Request Samples or a Quote
                </h3>
                <p className="mt-1.5 font-sans text-sm text-brand-grey">
                  Share your container material, neck diameter, or application
                  requirements below.
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
                      <svg
                        className="h-6 w-6"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.4}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <h4 className="mt-3 text-lg font-bold text-brand-grey-dark">
                      Thank You, {formData.name || 'Partner'}!
                    </h4>
                    <p className="mt-1.5 text-sm text-brand-grey">
                      Your enquiry for{' '}
                      <strong className="text-brand-grey-dark">
                        {formData.product}
                      </strong>{' '}
                      has been recorded. Our sealing specialists will contact you
                      shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setAgreed(false)
                        setNewsletterAgreed(false)
                        setFormData({
                          name: '',
                          company: '',
                          email: '',
                          phone: '',
                          product: 'Induction Heat Seal Liners',
                          industry: 'Pharmaceuticals',
                          message: '',
                        })
                      }}
                      className="mt-5 inline-flex cursor-pointer items-center rounded-full bg-brand-red px-5 py-2 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-brand-red-dark"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-bold tracking-wider text-brand-grey-dark uppercase"
                        >
                          Full Name <span className="text-brand-red">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. Rajesh Mehta"
                          className="mt-1.5 w-full rounded-xl border border-brand-grey-border bg-brand-grey-light/40 px-4 py-2.5 text-sm text-brand-grey-dark transition focus:border-brand-red focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-company"
                          className="block text-xs font-bold tracking-wider text-brand-grey-dark uppercase"
                        >
                          Company Name
                        </label>
                        <input
                          id="contact-company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="e.g. Acme Pharma Pvt. Ltd."
                          className="mt-1.5 w-full rounded-xl border border-brand-grey-border bg-brand-grey-light/40 px-4 py-2.5 text-sm text-brand-grey-dark transition focus:border-brand-red focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-bold tracking-wider text-brand-grey-dark uppercase"
                        >
                          Email Address <span className="text-brand-red">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@company.com"
                          className="mt-1.5 w-full rounded-xl border border-brand-grey-border bg-brand-grey-light/40 px-4 py-2.5 text-sm text-brand-grey-dark transition focus:border-brand-red focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-bold tracking-wider text-brand-grey-dark uppercase"
                        >
                          Phone Number
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98000 00000"
                          className="mt-1.5 w-full rounded-xl border border-brand-grey-border bg-brand-grey-light/40 px-4 py-2.5 text-sm text-brand-grey-dark transition focus:border-brand-red focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-product"
                          className="block text-xs font-bold tracking-wider text-brand-grey-dark uppercase"
                        >
                          Product Interest
                        </label>
                        <select
                          id="contact-product"
                          name="product"
                          value={formData.product}
                          onChange={handleChange}
                          className="mt-1.5 w-full rounded-xl border border-brand-grey-border bg-brand-grey-light/40 px-4 py-2.5 text-sm text-brand-grey-dark transition focus:border-brand-red focus:bg-white focus:outline-none"
                        >
                          <option>Induction Heat Seal Liners</option>
                          <option>Non-Induction Seal Liners</option>
                          <option>Laminated Liners</option>
                          <option>Custom / Sample Request</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-industry"
                          className="block text-xs font-bold tracking-wider text-brand-grey-dark uppercase"
                        >
                          Industry
                        </label>
                        <select
                          id="contact-industry"
                          name="industry"
                          value={formData.industry}
                          onChange={handleChange}
                          className="mt-1.5 w-full rounded-xl border border-brand-grey-border bg-brand-grey-light/40 px-4 py-2.5 text-sm text-brand-grey-dark transition focus:border-brand-red focus:bg-white focus:outline-none"
                        >
                          <option>Pharmaceuticals</option>
                          <option>Food &amp; Beverages</option>
                          <option>Cosmetics &amp; Personal Care</option>
                          <option>Edible Oil &amp; Dairy</option>
                          <option>Agrochemicals &amp; Lubricants</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-bold tracking-wider text-brand-grey-dark uppercase"
                      >
                        Message / Liner Specifications{' '}
                        <span className="text-brand-red">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your container material (HDPE, PET, PP, Glass), cap size, and estimated volume..."
                        className="mt-1.5 w-full rounded-xl border border-brand-grey-border bg-brand-grey-light/40 px-4 py-3 text-sm text-brand-grey-dark transition focus:border-brand-red focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex items-start gap-2.5">
                        <input
                          id="contact-agree"
                          type="checkbox"
                          required
                          checked={agreed}
                          onChange={(e) => setAgreed(e.target.checked)}
                          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-brand-grey-border accent-brand-red focus:ring-2 focus:ring-brand-red"
                        />
                        <label
                          htmlFor="contact-agree"
                          className="cursor-pointer font-sans text-xs leading-relaxed text-brand-grey-dark sm:text-sm"
                        >
                          I consent to the processing of my personal data for the purpose of responding to my enquiry.
                        </label>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <input
                          id="contact-newsletter"
                          type="checkbox"
                          checked={newsletterAgreed}
                          onChange={(e) => setNewsletterAgreed(e.target.checked)}
                          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-brand-grey-border accent-brand-red focus:ring-2 focus:ring-brand-red"
                        />
                        <label
                          htmlFor="contact-newsletter"
                          className="cursor-pointer font-sans text-xs leading-relaxed text-brand-grey-dark sm:text-sm"
                        >
                          I agree to receive newsletters, promotional communications and company updates. (Optional)
                        </label>
                      </div>
                    </div>

                    <div className="pt-1">
                      <ArrowFillButton type="submit" variant="solid">
                        Submit Enquiry
                      </ArrowFillButton>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional & Export Sales Email Cards */}
      <section
        id="regional-contacts"
        className="relative overflow-hidden border-t border-white/10 bg-slate-950 py-10 sm:py-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/3 h-64 w-64 rounded-full bg-brand-red/10 blur-3xl"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {regionalEmails.map((item) => (
              <a
                key={item.email}
                data-region-card
                href={`mailto:${item.email}`}
                className="group flex flex-col items-center rounded-2xl border border-white/15 bg-gradient-to-b from-slate-900/95 via-slate-900/85 to-slate-950/95 px-5 py-7 text-center shadow-[0_18px_40px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/50 hover:shadow-[0_20px_45px_rgba(220,38,38,0.2)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-red text-white shadow-[0_8px_22px_rgba(220,38,38,0.4)] transition-transform duration-300 group-hover:scale-110">
                  <ContactIcon type="mail" />
                </span>

                <span className="mt-4 text-[11px] font-bold tracking-[0.16em] text-slate-400 uppercase">
                  Email
                </span>
                <h3 className="mt-1 font-display text-base font-extrabold text-white">
                  {item.region}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-400">
                  {item.subRegion}
                </p>
                <span className="mt-3 text-sm font-bold text-brand-red transition-colors group-hover:text-white">
                  {item.email}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
