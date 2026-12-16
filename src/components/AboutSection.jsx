import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ArrowFillButton from './ArrowFillButton'

gsap.registerPlugin(ScrollTrigger)

export default function AboutSection() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const line1Ref = useRef(null)
  const line2Ref = useRef(null)
  const rightColRef = useRef(null)
  const ctaRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      })

      // Slow cinematic zoom-out on the facility background
      tl.fromTo(
        bgRef.current,
        { scale: 1.09 },
        { scale: 1, duration: 2.6, ease: 'power2.out' },
        0,
      )

      // Masked line-by-line reveal for the heading
      tl.fromTo(
        [line1Ref.current, line2Ref.current],
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.5,
          stagger: 0.25,
        },
        0.2,
      )

      // Smooth slide-in from the right for description
      tl.fromTo(
        rightColRef.current,
        { x: 40, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.5, ease: 'power2.out' },
        '-=1.0',
      )

      // Gentle scale-up for the About Us button
      tl.fromTo(
        ctaRef.current,
        { y: 24, opacity: 0, scale: 0.94 },
        { y: 0, opacity: 1, scale: 1, duration: 1.3 },
        '-=0.95',
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative isolate mt-6 flex min-h-[430px] w-full items-center overflow-hidden bg-slate-950 sm:mt-8 sm:min-h-[470px] lg:mt-10 lg:min-h-[500px]"
    >
      {/* Full-Width Background Image */}
      <img
        ref={bgRef}
        src="/home/about.png"
        alt="Vora Packaging Pvt. Ltd. manufacturing facility"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-left"
      />

      {/* Gradient Overlay for Crisp White Typography on Right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/5 via-slate-950/75 to-slate-950/95"
      />

      {/* Content Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-16">
        {/* Left Spacer to keep facility visible */}
        <div className="hidden lg:col-span-5 lg:block" />

        {/* Right Unified Content Block */}
        <div className="lg:col-span-7 lg:pl-16 lg:pr-8 xl:pl-24 xl:pr-12">
          {/* Heading */}
          <h2 className="text-xl font-extrabold tracking-tight text-brand-white uppercase sm:text-2xl lg:whitespace-nowrap lg:text-[1.42rem] lg:leading-[1.15] xl:text-[1.68rem]">
            <span className="block overflow-hidden">
              <span ref={line1Ref} className="inline-block pl-4 sm:pl-6 lg:pl-5">
                Your Industry&apos;s Trusted Partner 
              </span>
            </span>
            <span className="mt-1 block overflow-hidden pl-4 sm:pl-6 lg:pl-6">
              <span ref={line2Ref} className="inline-block text-brand-red">
               In Closure Sealing Solutions
              </span>
            </span>
          </h2>

          {/* Description */}
          <div ref={rightColRef} className="mt-5 pl-4 sm:pl-6 lg:pl-6">
            <div className="border-l-2 border-brand-red/80 pl-5">
              <p className="text-sm leading-relaxed text-brand-grey-light/90 sm:text-[15px]">
                Established in 1990, Vora Packaging Pvt. Ltd. is a manufacturer
                of high-performance closure sealing solutions under its brand{' '}
                <span className="font-bold text-brand-white">VISEAL</span>. We
                specialise in induction heat seal liners, EPE cap liners,
                laminated liners and specialised sealing products for the{' '}
                <span className="font-bold text-brand-white">
                  Food &amp; Beverage, Dairy, Pharmaceutical, Cosmetics, Wine and
                  Industrial
                </span>{' '}
                packaging sectors.
              </p>
              <p className="mt-3.5 text-sm leading-relaxed text-brand-grey-light/90 sm:text-[15px]">
                With a focus on product integrity, packaging safety and
                consistent sealing performance, we deliver solutions designed
                for diverse packaging requirements across industries.
              </p>
            </div>
          </div>

          {/* Solid Red CTA */}
          <div ref={ctaRef} className="mt-6 pl-4 sm:pl-6 lg:pl-8">
            <ArrowFillButton href="#about-us" variant="solid">
              About Us
            </ArrowFillButton>
          </div>
        </div>
      </div>
    </section>
  )
}
