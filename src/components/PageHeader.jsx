import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ArrowFillButton from './ArrowFillButton'

export default function PageHeader({
  id = 'home',
  backgroundImage,
  backgroundAlt = '',
  titleLine1 = 'COMPLETE CLOSURE SEALING SOLUTIONS',
  titleLine2 = 'ACROSS PACKAGING INDUSTRIES',
  subtitle = 'Advanced sealing solutions for food, dairy, beverages, pharmaceuticals, personal care and other packaging applications.',
  ctaLabel = 'Explore Our Product Range',
  ctaHref = '#products',
}) {
  const sectionRef = useRef(null)
  const mediaRef = useRef(null)
  const line1Ref = useRef(null)
  const line2Ref = useRef(null)
  const subtitleRef = useRef(null)
  const ctaRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      // Subtle slow cinematic zoom-out on the background media
      if (mediaRef.current) {
        tl.fromTo(
          mediaRef.current,
          { scale: 1.08 },
          { scale: 1, duration: 2.6, ease: 'power2.out' },
          0,
        )
      }

      // Masked line-by-line upward curtain reveal for the headline
      tl.fromTo(
        [line1Ref.current, line2Ref.current],
        { yPercent: 115, opacity: 0, skewY: 2 },
        {
          yPercent: 0,
          opacity: 1,
          skewY: 0,
          duration: 1.5,
          stagger: 0.25,
        },
        0.2,
      )

      // Smooth horizontal slide-in for the subtitle
      tl.fromTo(
        subtitleRef.current,
        { x: -36, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.4, ease: 'power2.out' },
        '-=1.0',
      )

      // Gentle upward scale-in for the CTA button
      if (ctaRef.current) {
        tl.fromTo(
          ctaRef.current,
          { y: 28, opacity: 0, scale: 0.92 },
          { y: 0, opacity: 1, scale: 1, duration: 1.3 },
          '-=0.95',
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id={id}
      className="relative isolate flex min-h-[480px] w-full items-center overflow-hidden bg-brand-white pt-16 sm:min-h-[540px] lg:min-h-[600px]"
    >
      {/* Full-bleed Background Media (Image or Video) */}
      {backgroundImage ? (
        <img
          ref={mediaRef}
          src={backgroundImage}
          alt={backgroundAlt}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
      ) : (
        <video
          ref={mediaRef}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        >
          <source src="/herovideo.mp4" type="video/mp4" />
        </video>
      )}

      {/* Subtle Blackish Overlay for Text Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/65 via-black/40 to-black/20"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="max-w-4xl lg:max-w-5xl">
          <h1 className="text-2xl font-extrabold tracking-tight text-brand-white uppercase sm:text-3xl lg:text-[2.25rem] lg:leading-[1.15] xl:text-[2.45rem]">
            <span className="block overflow-hidden">
              <span ref={line1Ref} className="inline-block">
                {titleLine1}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span ref={line2Ref} className="inline-block">
                {titleLine2}
              </span>
            </span>
          </h1>

          <p
            ref={subtitleRef}
            className="mt-4 max-w-md text-base leading-relaxed text-brand-grey-light/90 sm:text-lg"
          >
            {subtitle}
          </p>

          {ctaLabel && (
            <div ref={ctaRef} className="mt-7">
              <ArrowFillButton href={ctaHref}>{ctaLabel}</ArrowFillButton>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
