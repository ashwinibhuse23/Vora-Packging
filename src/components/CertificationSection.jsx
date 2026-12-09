import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const certifications = [
  {
    src: '/home/certification/iso-1.png',
    alt: 'ISO 22000:2018 Food Safety Management System',
  },
  {
    src: '/home/certification/IAS-accredited_011.png',
    alt: 'IAS Accredited Management Systems Certification Body',
  },
  {
    src: '/home/certification/gov-1.png',
    alt: 'Government of India',
  },
]

export default function CertificationSection() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)
  const logosRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      })

      tl.fromTo(
        contentRef.current,
        { x: 28, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.1 },
      )

      if (logosRef.current) {
        tl.fromTo(
          logosRef.current.querySelectorAll('[data-cert-logo]'),
          { y: 18, opacity: 0, scale: 0.94 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            stagger: 0.14,
            ease: 'power2.out',
          },
          '-=0.7',
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="certifications"
      className="relative isolate mt-8 flex min-h-[340px] items-center overflow-hidden border-t border-brand-grey-border/70 bg-brand-white py-12 sm:mt-10 sm:min-h-[380px] sm:py-14 lg:mt-10 lg:min-h-[420px] lg:py-16"
    >
      {/* Full-Bleed Background Image */}
      <img
        src="/home/certification/certificationback.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      {/* Mobile/Tablet Legibility Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-brand-white/85 lg:hidden"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center lg:grid-cols-12">
          {/* Left Spacer for the Hexagon Badge in the Background Image */}
          <div className="hidden lg:col-span-5 lg:block" />

          {/* Right Content Block */}
          <div ref={contentRef} className="lg:col-span-7 lg:flex lg:items-stretch lg:gap-8">
            {/* Subtle Vertical Red Gradient Divider */}
            <span
              aria-hidden="true"
              className="hidden w-[1.5px] shrink-0 bg-gradient-to-b from-transparent via-brand-red/80 to-transparent lg:block"
            />

            <div className="max-w-xl pl-2 sm:pl-3 lg:pl-5">
              <h2 className="-translate-y-1.5 text-3xl font-extrabold tracking-tight uppercase sm:text-4xl lg:text-[2.35rem] lg:leading-[1.15]">
                <span >Certified Quality</span>{' '}
                <span className="text-brand-grey-dark">For</span>
                <br />
                <span className="text-brand-red">Assured Performance</span>
              </h2>

              <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-brand-grey-dark/90 sm:text-base">
                It is our commitment that ensures every product leaving our
                facility meets industry regulations and exceeds customer
                expectations.
              </p>

              {/* Certification Logos Row */}
              <div
                ref={logosRef}
                className="mt-7 flex flex-wrap items-center gap-5 sm:gap-7"
              >
                {certifications.map((cert, index) => (
                  <div
                    key={cert.alt}
                    className="flex items-center gap-5 sm:gap-7"
                  >
                    <div
                      data-cert-logo
                      className="flex h-16 items-center justify-center sm:h-20"
                    >
                      <img
                        src={cert.src}
                        alt={cert.alt}
                        className="h-full w-auto max-w-[150px] object-contain transition-transform duration-300 hover:scale-105 sm:max-w-[175px]"
                      />
                    </div>
                    {index < certifications.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden h-14 w-px bg-brand-grey-dark/25 sm:block"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
