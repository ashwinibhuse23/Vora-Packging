import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTag from './SectionTag'

gsap.registerPlugin(ScrollTrigger)

const clientLogos = [
  { name: 'Heinz', src: '/logo/heinz.png' },
  { name: 'Nescafe', src: '/logo/nescafe.png' },
  { name: 'Himalaya', src: '/logo/Himalaya.png' },
  {name :'Dabur', src :'/logo/Dabur.png'},
  {name :'boost', src :'/logo/Boost.png'},
  {
    name: 'Bru',
    src: '/logo/Bru.png',
    imgClassName:
      'max-h-24 max-w-[180px] scale-110 sm:max-h-22 sm:max-w-[210px]',
  },
  {
    name: 'MTR',
    src: '/logo/mtr.png',
    imgClassName:
      'max-h-24 max-w-[190px] scale-115 sm:max-h-28 sm:max-w-[215px]',
  },
  { name: 'Quaker', src: '/logo/quaker.png' },
  {
    name: 'Sunfeast',
    src: '/logo/sunfeast.png',
    imgClassName:
      'max-h-24 max-w-[190px] scale-115 sm:max-h-28 sm:max-w-[215px]',
  },
  {
    name: 'Gowardhan',
    src: '/logo/gowardhan.png',
    imgClassName:
      'max-h-30 max-w-[230px] scale-115 sm:max-h-40 sm:max-w-[235px]',
  },
  { name: 'Nivea', src: '/logo/nivya.png' },
  {
    name: 'Nutrigen',
    src: '/logo/nutrigen.png',
    imgClassName:
      'max-h-24 max-w-[190px] scale-115 sm:max-h-28 sm:max-w-[215px]',
  },
  {
    name: 'Nutrislim',
    src: '/logo/nutrislim.png',
    imgClassName:
      'max-h-24 max-w-[190px] scale-115 sm:max-h-28 sm:max-w-[215px]',
  },
  { name: 'Breathe Eazy', src: '/logo/Breathe Eazy Bold Logo.png' },
  {
    name: 'GRS',
    src: '/logo/grs.png',
    imgClassName:
      'max-h-30 max-w-[220px] scale-115 sm:max-h-38 sm:max-w-[235px]',
  },
  {
    name: 'Topup',
    src: '/logo/topup.png',
    imgClassName:
      'max-h-30 max-w-[220px] scale-115 sm:max-h-55 sm:max-w-[265px]',
  },
  { name: 'Za Go', src: '/logo/za go.png' },
]

export default function ClientLogosSection() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const marqueeTweenRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          once: true,
        },
      })

      tl.fromTo(
        '[data-client-tag]',
        { y: 18, opacity: 0, filter: 'blur(4px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.5,
          ease: 'expo.out',
        },
        0,
      )
        .fromTo(
          '[data-client-heading]',
          { y: 24, opacity: 0, filter: 'blur(6px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1.7,
            ease: 'expo.out',
          },
          0.25,
        )
        .fromTo(
          '[data-client-carousel]',
          { y: 28, scale: 0.97, opacity: 0, filter: 'blur(5px)' },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1.9,
            ease: 'expo.out',
          },
          0.45,
        )
        .fromTo(
          '[data-client-arrow]',
          { scale: 0.7, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.2,
            stagger: 0.18,
            ease: 'back.out(1.6)',
          },
          0.8,
        )

      if (trackRef.current) {
        marqueeTweenRef.current = gsap.to(trackRef.current, {
          xPercent: -50,
          duration: 36,
          ease: 'none',
          repeat: -1,
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const nudgeMarquee = (direction) => {
    const tween = marqueeTweenRef.current
    if (!tween) return
    const currentProgress = tween.progress()
    const step = 1 / clientLogos.length
    const nextProgress =
      (currentProgress + (direction === 'next' ? step : -step) + 1) % 1
    gsap.to(tween, {
      progress: nextProgress,
      duration: 0.45,
      ease: 'power2.out',
    })
  }

  return (
    <section
      ref={sectionRef}
      id="clients"
      className="border-t border-brand-grey-border/70 bg-brand-white py-14 sm:py-16 lg:py-[72px]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl -translate-y-2 text-center">
          <div data-client-tag className="inline-block">
            <SectionTag>CLIENTS WE SERVE</SectionTag>
          </div>
          <h2
            data-client-heading
            className="mt-3 text-2xl font-extrabold tracking-tight text-brand-grey-dark sm:text-3xl"
          >
            Building Trust Across Industries
          </h2>
        </div>

        {/* Carousel Row with Side Arrows & Vertical Dividers */}
        <div
          data-client-carousel
          className="relative mt-10 flex items-center"
          onMouseEnter={() => marqueeTweenRef.current?.pause()}
          onMouseLeave={() => marqueeTweenRef.current?.resume()}
        >
          {/* Left Arrow */}
          <button
            data-client-arrow
            type="button"
            onClick={() => nudgeMarquee('prev')}
            aria-label="Previous client logos"
            className="relative z-20 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-brand-grey-dark transition-colors hover:bg-brand-grey-light hover:text-brand-red focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Scrolling Logo Track */}
          <div className="relative flex-1 overflow-hidden">
            {/* Subtle Left & Right Fade */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-brand-white to-transparent sm:w-16"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-brand-white to-transparent sm:w-16"
            />

            <div ref={trackRef} className="flex w-max items-center py-2">
              {[...clientLogos, ...clientLogos].map((logo, idx) => (
                <div
                  key={`${logo.name}-${idx}`}
                  className="flex items-center"
                >
                  <div className="group flex h-24 w-48 shrink-0 items-center justify-center px-5 sm:h-28 sm:w-56">
                    <img
                      src={logo.src}
                      alt={logo.name}
                      className={`w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-110 ${
                        logo.imgClassName ??
                        'max-h-20 max-w-[164px] sm:max-h-24 sm:max-w-[190px]'
                      }`}
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="h-14 w-px shrink-0 bg-slate-200"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right Arrow */}
          <button
            data-client-arrow
            type="button"
            onClick={() => nudgeMarquee('next')}
            aria-label="Next client logos"
            className="relative z-20 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-brand-grey-dark transition-colors hover:bg-brand-grey-light hover:text-brand-red focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
