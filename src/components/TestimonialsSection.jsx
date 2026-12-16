import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    quote:
      'Vora Packaging’s DMF-registered induction liners gave our export team complete regulatory confidence across European and Middle Eastern pharmaceutical shipments.',
    author: 'Rajesh Mehta',
    role: 'Head of Packaging QA, Pharma Exports',
    initials: 'RM',
    avatar: '/client/1.png',
  },
  {
    quote:
      'Zero leakage complaints across our high-speed edible oil and dairy filling lines. Their dimensional consistency and batch traceability are unmatched.',
    author: 'Anita Deshmukh',
    role: 'Plant Operations Director, FMCG & Food',
    initials: 'AD',
    avatar: '/client/2.png',
  },
  {
    quote:
      'From EPE cap seals to Easy Squeeze Tubes, Vora delivers dependable lead times and responsive technical support for every new product launch.',
    author: 'Vikram Kulkarni',
    role: 'Procurement Lead, Personal Care & Cosmetics',
    initials: 'VK',
    avatar: '/client/3.png',
  },
]

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const sectionRef = useRef(null)
  const slideRef = useRef(null)
  const isFirstRender = useRef(true)

  useEffect(() => {
    if (isPaused) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [isPaused])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 86%',
          once: true,
        },
      })

      tl.fromTo(
        '[data-testimonial-glow]',
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 2.0, ease: 'expo.out' },
        0,
      )
        .fromTo(
          '[data-testimonial-heading]',
          { y: 26, opacity: 0, filter: 'blur(6px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1.5,
            ease: 'expo.out',
          },
          0.1,
        )
        .fromTo(
          '[data-testimonial-avatar]',
          { scale: 0.72, y: 24, opacity: 0, filter: 'blur(6px)' },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1.6,
            ease: 'back.out(1.3)',
          },
          0.3,
        )
        .fromTo(
          ['[data-testimonial-quote]', '[data-testimonial-author]'],
          { y: 22, opacity: 0, filter: 'blur(4px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1.4,
            stagger: 0.2,
            ease: 'power3.out',
          },
          0.55,
        )
        .fromTo(
          '[data-testimonial-arrow]',
          { x: (idx) => (idx === 0 ? -24 : 24), scale: 0.75, opacity: 0 },
          {
            x: 0,
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: 'back.out(1.5)',
          },
          0.65,
        )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    if (!slideRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.fromTo(
      slideRef.current,
      { y: 12, opacity: 0, filter: 'blur(3px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out' },
    )
  }, [activeIndex])

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    )
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const current = testimonials[activeIndex]

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden border-t border-white/10 bg-slate-950 py-10 sm:py-12 lg:py-14"
    >
      <div
        data-testimonial-glow
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-64 w-80 -translate-x-1/2 rounded-full bg-brand-red/12 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Centered Heading */}
        <h2
          data-testimonial-heading
          className="text-center text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl"
        >
         WHAT OUR CUSTOMERS  <span className="text-brand-red">Say</span>
        </h2>

        {/* Carousel Body with Side Circular Arrows */}
        <div className="relative mt-7 flex items-center justify-center">
          {/* Left Circular Arrow */}
          <button
            data-testimonial-arrow
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="absolute left-0 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-brand-red text-white shadow-lg shadow-brand-red/25 transition-all duration-300 hover:scale-110 hover:bg-brand-red-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red sm:h-10 sm:w-10"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Centered Testimonial Content */}
          <div
            ref={slideRef}
            className="mx-auto flex max-w-2xl flex-col items-center px-12 text-center sm:px-16"
          >
            {/* Circular Avatar Ring */}
            <div
              data-testimonial-avatar
              className="h-32 w-32 overflow-hidden rounded-full border-4 border-brand-red bg-slate-900 shadow-[0_0_28px_rgba(220,38,38,0.25)] sm:h-36 sm:w-36"
            >
              <img
                src={current.avatar}
                alt={current.author}
                className="h-full w-full scale-[1.12] object-cover object-center"
              />
            </div>

            {/* Quote */}
            <p
              data-testimonial-quote
              className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-base sm:leading-7"
            >
              &ldquo;{current.quote}&rdquo;
            </p>

            {/* Author Name & Role */}
            <div data-testimonial-author>
              <h3 className="mt-4 text-base font-extrabold tracking-wide text-white sm:text-lg">
                {current.author}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-slate-400 sm:text-sm">
                {current.role}
              </p>
            </div>
          </div>

          {/* Right Circular Arrow */}
          <button
            data-testimonial-arrow
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="absolute right-0 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-brand-red text-white shadow-lg shadow-brand-red/25 transition-all duration-300 hover:scale-110 hover:bg-brand-red-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red sm:h-10 sm:w-10"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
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
