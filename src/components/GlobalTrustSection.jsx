import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const exportRegions = ['Asia', 'Middle East', 'Russia', 'Europe']

export default function GlobalTrustSection() {
  const sectionRef = useRef(null)
  const leftColRef = useRef(null)
  const rightColRef = useRef(null)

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

      tl.fromTo(
        leftColRef.current,
        { x: -32, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2 },
      ).fromTo(
        rightColRef.current,
        { x: 32, opacity: 0, scale: 0.97 },
        { x: 0, opacity: 1, scale: 1, duration: 1.3 },
        '-=0.9',
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="global-trust"
      className="relative mt-8 overflow-hidden border-t border-brand-grey-border/70 bg-brand-grey-light/40 py-10 sm:mt-10 sm:py-12 lg:mt-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Heading + Dark Info Card */}
          <div ref={leftColRef} className="lg:col-span-6">
            <div className="-translate-y-1.5 flex items-stretch gap-4">
             
              <h2 className="mt-3 text-xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-2xl lg:whitespace-nowrap lg:text-[1.4rem] xl:text-[1.89rem]">
                Seals Trusted by{' '}
                <span className="text-brand-red">Industries Globally</span>
              </h2>
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-black p-6 shadow-lg sm:p-8">
              <p className="text-sm leading-relaxed text-brand-grey-light/95 sm:text-[15px] sm:leading-7">
                Our seals have been accepted widely by various industries
                worldwide, including Pharma, Cosmetics, Food &amp; Beverages,
                Lubricants, Pesticides and Agro chemical. We export to the Asia,
                Middle East, Russia, and Europe. Indian pharmaceutical firms
                exporting in many parts of the country, require DMF registration
                for all packaging materials that come in direct contact with
                bottle contents. Thus, having the accordance of Drug
                Manufacturing File Numbers (DMF) for our entire product line
                enabled us to export cap seals to pharmaceutical companies.
              </p>

              
            </div>
          </div>

          {/* Right Column: Side Image (industry.png) with Glass Effect */}
          <div ref={rightColRef} className="relative lg:col-span-6 lg:mt-4">
            {/* Soft Ambient Glow Behind Glass Card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 -z-10 rounded-3xl bg-gradient-to-tr from-brand-red/15 via-white/40 to-brand-grey-dark/10 blur-xl lg:mx-auto lg:max-w-[536px]"
            />

            <div className="group relative overflow-hidden rounded-2xl border border-white/80 bg-white/55 p-2.5 shadow-[0_18px_45px_rgba(15,23,42,0.12)] backdrop-blur-md ring-1 ring-brand-grey-dark/5 sm:p-3 lg:mx-auto lg:max-w-[520px]">
              <div className="relative overflow-hidden rounded-xl border border-white/60 bg-brand-grey-light/30">
                <img
                  src="/home/industry.png"
                  alt="Vora Seal products trusted across global industries"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                {/* Clear Glass Specular Sheen & Glossy Reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-slate-900/10 ring-1 ring-inset ring-white/45"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1/2 -left-1/3 h-[160%] w-2/3 rotate-25 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-10"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
