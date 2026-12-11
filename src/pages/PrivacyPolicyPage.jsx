import { useEffect, useRef } from 'react'
import { Helmet } from '@dr.pogodin/react-helmet'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTag from '../components/SectionTag'
import ArrowFillButton from '../components/ArrowFillButton'

gsap.registerPlugin(ScrollTrigger)

const policySections = [
  {
    number: '01',
    title: 'Information We Collect',
    paragraphs: [
      'When you submit an enquiry, request product samples, or communicate with Vora Packaging Pvt. Ltd. (Vora Seal Packaging), we may collect business contact details including your name, company name, email address, phone number, industry sector, and container or liner specifications.',
      'We may also collect standard technical information such as browser type, device viewport, and referring pages to ensure smooth website performance and security.',
    ],
  },
  {
    number: '02',
    title: 'How We Use Your Information',
    paragraphs: [
      'We use the information you provide strictly to respond to your product enquiries, prepare sample kits, share technical data sheets, provide custom sealing recommendations, and manage commercial or export orders.',
      'Your details help our regional and international sales teams connect you with the appropriate technical specialist.',
    ],
  },
  {
    number: '03',
    title: 'Information Sharing & Confidentiality',
    paragraphs: [
      'Vora Packaging Pvt. Ltd. does not sell, rent, or trade your personal or corporate contact information to third parties.',
      'Information is accessed only by authorized personnel, logistics partners, or regulatory authorities where strictly necessary to fulfill your request, ship samples, or comply with applicable Indian and international trade laws.',
    ],
  },
  {
    number: '04',
    title: 'Data Security & Retention',
    paragraphs: [
      'We implement appropriate administrative, technical, and organizational safeguards to protect your submitted enquiry data against unauthorized access, loss, or misuse.',
      'We retain contact and technical specification records only for as long as needed to support ongoing customer relationships, quality documentation, or legal obligations.',
    ],
  },
  {
    number: '05',
    title: 'Cookies & Essential Storage',
    paragraphs: [
      'Our website uses minimal essential browser storage and performance scripts solely to deliver smooth navigation, page transitions, and responsive layouts. We do not run intrusive third-party advertising trackers.',
    ],
  },
  {
    number: '06',
    title: 'Your Rights & Choices',
    paragraphs: [
      'You may request access to, correction of, or deletion of the contact information you have shared with us at any time by writing to our team. We will process verified requests promptly in accordance with applicable data protection regulations.',
    ],
  },
  {
    number: '07',
    title: 'Privacy Contact Details',
    paragraphs: [
      'If you have any questions about this Privacy Policy or how your information is handled, please reach out to Vora Packaging Pvt. Ltd. at pankaj@vorapack.com or hetal.shah@vorapack.com, call +91- 9377922930, or write to G-27, M.I.D.C., Tarapur, Boisar, Maharashtra - 401506 India.',
    ],
  },
]

export default function PrivacyPolicyPage() {
  const pageRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!pageRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-policy-card]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#privacy-content',
            start: 'top 84%',
            once: true,
          },
        },
      )
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <main ref={pageRef} id="privacy" className="bg-brand-white">
      <Helmet>
        <title>Privacy Policy | Vora Seal Packaging</title>
        <meta
          name="description"
          content="Read Vora Packaging Pvt. Ltd. (Vora Seal Packaging) Privacy Policy explaining how we collect, use, protect, and manage your enquiry and business contact information."
        />
        <meta
          name="keywords"
          content="Vora Seal Packaging Privacy Policy, Vora Packaging Pvt Ltd data protection, closure sealing enquiry privacy"
        />
        <meta property="og:site_name" content="Vora Seal Packaging" />
        <meta
          property="og:title"
          content="Privacy Policy | Vora Seal Packaging"
        />
        <meta
          property="og:description"
          content="Learn how Vora Seal Packaging protects your business contact and technical enquiry information."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Policy Content Section */}
      <section
        id="privacy-content"
        className="relative overflow-hidden bg-gradient-to-b from-brand-grey-light/50 via-brand-white to-brand-grey-light/40 py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <a
              href="#home"
              className="group inline-flex items-center gap-2 rounded-full border border-brand-grey-border bg-white px-4 py-2 text-xs font-semibold tracking-wide text-brand-grey-dark uppercase shadow-xs transition-all duration-300 hover:border-brand-red hover:bg-brand-red hover:text-white"
            >
              <svg
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
              Back to Home
            </a>
          </div>

          <div className="mb-8 flex flex-col items-start justify-between gap-4 border-b border-brand-grey-border/80 pb-6 sm:flex-row sm:items-end">
            <div>
              <SectionTag>Legal &amp; Compliance</SectionTag>
              <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-3xl lg:text-4xl">
                Privacy <span className="text-brand-red">Policy</span>
              </h1>
            </div>
            <span className="rounded-full border border-brand-grey-border bg-white px-4 py-1.5 text-xs font-semibold text-brand-grey">
              Effective Date: December 2026
            </span>
          </div>

          <div className="space-y-5">
            {policySections.map((section) => (
              <article
                key={section.number}
                data-policy-card
                className="rounded-2xl border border-brand-grey-border/85 bg-white p-6 shadow-[0_12px_30px_rgba(15,23,42,0.05)] sm:p-7"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-red text-xs font-extrabold text-white">
                    {section.number}
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-brand-grey-dark sm:text-xl">
                    {section.title}
                  </h3>
                </div>

                <div className="mt-3.5 space-y-2.5 pl-0 sm:pl-11">
                  {section.paragraphs.map((text) => (
                    <p
                      key={text}
                      className="font-sans text-sm leading-relaxed text-brand-grey sm:text-[15px]"
                    >
                      {text}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-brand-red/25 bg-brand-red-light/50 p-6 sm:flex-row sm:items-center">
            <p className="font-sans text-sm font-medium text-brand-grey-dark">
              Need to update your enquiry details or have a privacy question?
            </p>
            <ArrowFillButton href="#contact" size="sm">
              Contact Us
            </ArrowFillButton>
          </div>
        </div>
      </section>
    </main>
  )
}
