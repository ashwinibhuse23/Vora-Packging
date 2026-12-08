import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTag from './SectionTag'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    step: '01',
    title: 'Raw Material Screening',
    description:
      'Food-grade polymers, aluminum foils, and specialty substrates undergo strict incoming quality verification.',
  },
  {
    step: '02',
    title: 'Foaming & Lamination',
    description:
      'Precision extrusion using eco-friendly CO2 gas foaming and multi-layer thermal lamination for uniform density.',
  },
  {
    step: '03',
    title: 'Die-Cutting & Printing',
    description:
      'High-speed automated punching and custom VSEAL brand printing tailored to exact bottle neck dimensions.',
  },
  {
    step: '04',
    title: 'Batch QC & Dispatch',
    description:
      'Dimensional checks, seal-integrity testing, and DMF-traceable packaging for domestic and global export.',
  },
]

export default function ManufacturingProcessSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-process-step]',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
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
      id="manufacturing-process"
      className="border-t border-brand-grey-border/70 bg-brand-grey-light/40 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-process-step className="mx-auto max-w-3xl text-center">
          <div className="inline-block">
            <SectionTag>Manufacturing Process</SectionTag>
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-4xl">
            Precision From{' '}
            <span className="text-brand-red">Raw Material to Seal</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-grey sm:text-base">
            Controlled shop-floor practices, Kaizen, and TQM ensure every liner
            performs reliably on high-speed capping and induction lines.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <div
              key={item.step}
              data-process-step
              className="group relative overflow-hidden rounded-2xl border border-brand-grey-border bg-brand-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-red/40 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-red-light text-sm font-extrabold text-brand-red transition-colors duration-300 group-hover:bg-brand-red group-hover:text-white">
                  {item.step}
                </span>
                <span
                  aria-hidden="true"
                  className="h-0.5 w-10 rounded-full bg-brand-grey-border transition-colors duration-300 group-hover:bg-brand-red"
                />
              </div>

              <h3 className="mt-4 text-lg font-extrabold text-brand-grey-dark">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-grey">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
