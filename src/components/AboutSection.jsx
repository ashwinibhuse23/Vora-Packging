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
      className="relative isolate mt-6 flex min-h-[400px] w-full items-center overflow-hidden sm:mt-8 sm:min-h-[450px] lg:mt-10 lg:min-h-[500px]"
    >
      {/* Full-Width Background Image */}
      <img
        ref={bgRef}
        src="/home/about.png"
        alt="Vora Packaging Pvt. Ltd. manufacturing facility"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-left"
      />

      {/* Gradient Overlay for Crisp White Typography */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/10 via-slate-900/55 to-slate-950/75"
      />

      {/* Content Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-16">
        {/* Left Spacer to keep facility visible */}
        <div className="hidden lg:col-span-2 lg:block" />

        {/* Center Heading */}
        <div className="lg:col-span-5 lg:-translate-y-30 lg:pl-41">
          <h2 className="text-4xl font-extrabold tracking-tight text-brand-white uppercase sm:text-5xl lg:whitespace-nowrap lg:text-[2.55rem] lg:leading-[1.12]">
            <span className="block overflow-hidden">
              <span ref={line1Ref} className="inline-block">
                Your Industry
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                ref={line2Ref}
                className="inline-block pl-4 sm:pl-1"
              >
                <span className="text-brand-red"> Seal of Trust</span>
              </span>
            </span>
          </h2>
        </div>

        {/* Right Description + About Us CTA */}
        <div
          ref={rightColRef}
          className="py-2 sm:py-3 lg:col-span-5 lg:border-l lg:border-brand-white/20 lg:pl-8"
        >
          <p className="text-sm leading-relaxed text-brand-grey-light/90 sm:text-base">
            At Vora Packaging Pvt. Ltd., an{' '}
            <span className="font-bold text-brand-white">ISO 22000:2018</span>{' '}
            accredited company, we provide comprehensive closure sealing
            solutions across industries including{' '}
            <span className="font-bold text-brand-white">
              Food, Pharmaceuticals, Cosmetics, Wine, Agrochemicals, and
              Lubricants.
            </span>{' '}
            <span>
              With advanced machine precision and cutting-edge technology, our
              seals ensure tamper-proof security and product integrity for our
              customers. From pharmaceutical vials to wine bottles, each seal
              represents our unwavering commitment to reliability and quality
              assurance.
            </span>
          </p>

          <div ref={ctaRef} className="mt-7">
            <ArrowFillButton href="#about-us" variant="outline">
              About Us
            </ArrowFillButton>
          </div>
        </div>
      </div>
    </section>
  )
}
