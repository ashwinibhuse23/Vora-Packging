import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTag from './SectionTag'
import ArrowFillButton from './ArrowFillButton'

gsap.registerPlugin(ScrollTrigger)

export default function CTASection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-cta-reveal]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            once: true,
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="cta"
      className="relative overflow-hidden border-t border-white/10 bg-gradient-to-r from-slate-950 via-brand-grey-dark to-slate-950 py-14 sm:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-red/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div data-cta-reveal className="inline-block">
          <SectionTag>Start Your Enquiry</SectionTag>
        </div>

        <h2
          data-cta-reveal
          className="mt-3 text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl"
        >
          Ready to Secure Your{' '}
          <span className="text-brand-red">Packaging Line?</span>
        </h2>

        <p
          data-cta-reveal
          className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base"
        >
          Connect with our engineering team for custom EPE cap seals, induction
          heat seal liners, and DMF-registered pharmaceutical closure solutions.
        </p>

        <div
          data-cta-reveal
          className="mt-7 flex flex-wrap items-center justify-center gap-4"
        >
          <ArrowFillButton href="#contact">Request a Quote</ArrowFillButton>
        </div>
      </div>
    </section>
  )
}
