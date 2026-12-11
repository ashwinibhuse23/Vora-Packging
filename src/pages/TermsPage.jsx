import { useEffect, useRef } from 'react'
import { Helmet } from '@dr.pogodin/react-helmet'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTag from '../components/SectionTag'
import ArrowFillButton from '../components/ArrowFillButton'

gsap.registerPlugin(ScrollTrigger)

const termsSections = [
  {
    number: '01',
    title: 'Acceptance of Terms',
    paragraphs: [
      'By accessing or using this website operated by Vora Packaging Pvt. Ltd. (Vora Seal Packaging), you agree to comply with and be bound by these Terms & Conditions and our Privacy Policy.',
      'If you do not agree with any part of these terms, please refrain from using this website or submitting enquiries through it.',
    ],
  },
  {
    number: '02',
    title: 'Product Information & Technical Suitability',
    paragraphs: [
      'Descriptions, liner constructions, and compatibility details presented on this website are provided for general technical guidance. Final suitability depends on container resin, neck finish, capping torque, induction equipment calibration, and product formulation.',
      'Customers are advised to conduct line trials and stability tests using representative sample wads before commencing full-scale commercial production.',
    ],
  },
  {
    number: '03',
    title: 'Enquiries, Samples & Quotations',
    paragraphs: [
      'Submitting a contact form or sample request does not constitute a binding supply contract. All commercial orders, pricing, minimum order quantities (MOQs), and delivery schedules are subject to formal written quotation and order confirmation by Vora Packaging Pvt. Ltd.',
    ],
  },
  {
    number: '04',
    title: 'Intellectual Property',
    paragraphs: [
      'All trademarks, brand marks (including Vora Seal), product photography, technical copy, and website design elements are the property of Vora Packaging Pvt. Ltd. and may not be reproduced, distributed, or used for commercial purposes without prior written consent.',
    ],
  },
  {
    number: '05',
    title: 'Limitation of Liability',
    paragraphs: [
      'While we strive to keep all website information accurate and up to date, Vora Packaging Pvt. Ltd. makes no warranties regarding uninterrupted availability or completeness and shall not be liable for indirect or consequential damages arising from reliance on general website content.',
    ],
  },
  {
    number: '06',
    title: 'Governing Law & Jurisdiction',
    paragraphs: [
      'These Terms & Conditions shall be governed by and construed in accordance with the laws of India, and any disputes arising hereunder shall be subject to the exclusive jurisdiction of the competent courts in Maharashtra, India.',
    ],
  },
  {
    number: '07',
    title: 'Contact Information',
    paragraphs: [
      'For any clarifications regarding these Terms & Conditions, please contact Vora Packaging Pvt. Ltd. at pankaj@vorapack.com or hetal.shah@vorapack.com, call +91- 9377922930, or write to G-27, M.I.D.C., Tarapur, Boisar, Maharashtra - 401506 India.',
    ],
  },
]

export default function TermsPage() {
  const pageRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!pageRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-terms-card]',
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
            trigger: '#terms-content',
            start: 'top 84%',
            once: true,
          },
        },
      )
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <main ref={pageRef} id="terms" className="bg-brand-white">
      <Helmet>
        <title>Terms &amp; Conditions | Vora Seal Packaging</title>
        <meta
          name="description"
          content="Review the Terms & Conditions governing website use, product enquiries, custom liner sampling, intellectual property, and commercial supply with Vora Packaging Pvt. Ltd. (Vora Seal Packaging)."
        />
        <meta
          name="keywords"
          content="Vora Seal Packaging Terms and Conditions, Vora Packaging Pvt Ltd terms of use, closure sealing supply terms"
        />
        <meta property="og:site_name" content="Vora Seal Packaging" />
        <meta
          property="og:title"
          content="Terms & Conditions | Vora Seal Packaging"
        />
        <meta
          property="og:description"
          content="Terms and guidelines for using the Vora Seal Packaging website, requesting samples, and commercial enquiries."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Terms Content Section */}
      <section
        id="terms-content"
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
              <SectionTag>Legal &amp; Governance</SectionTag>
              <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-3xl lg:text-4xl">
                Terms &amp; <span className="text-brand-red">Conditions</span>
              </h1>
            </div>
            <span className="rounded-full border border-brand-grey-border bg-white px-4 py-1.5 text-xs font-semibold text-brand-grey">
              Effective Date: December 2026
            </span>
          </div>

          <div className="space-y-5">
            {termsSections.map((section) => (
              <article
                key={section.number}
                data-terms-card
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
              Have questions about commercial terms or sample testing?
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
