import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  {
    icon: 'calendar',
    value: '1990',
    countFrom: 1960,
    countTo: 1990,
    suffix: '',
    label: 'Established Legacy',
    detail: 'Over a decade of closure sealing expertise',
  },
  {
    icon: 'award',
    value: 'ISO 22000',
    label: '2018 Certified',
    detail: 'Global food safety & quality compliance',
  },
  {
    icon: 'document',
    value: 'DMF',
    label: 'Registered Line',
    detail: 'Approved for pharmaceutical exports',
  },
  {
    icon: 'clients',
    value: '100+',
    countFrom: 0,
    countTo: 100,
    suffix: '+',
    label: 'Industrial Clients',
    detail: 'Reliable partner for leading brands worldwide.',
  },
]

function StatIcon({ type }) {
  switch (type) {
    case 'calendar':
      return (
        <svg
          className="h-8 w-8 text-brand-red"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="17" rx="3" />
          <path d="M8 2v4M16 2v4M3 9h18" />
          <path d="M12 12.2l.75 1.52 1.68.24-1.22 1.19.29 1.67L12 16.03l-1.5.79.29-1.67-1.22-1.19 1.68-.24L12 12.2z" />
        </svg>
      )
    case 'award':
      return (
        <svg
          className="h-8 w-8 text-brand-red"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="9" r="5.5" />
          <path d="M9.8 9.2l1.5 1.5 3-3" />
          <path d="M9 14l-1.5 7 4.5-2 4.5 2L15 14" />
        </svg>
      )
    case 'document':
      return (
        <svg
          className="h-8 w-8 text-brand-red"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M14 2H7a2 2 0 00-2 2v16a2 2 0 002 2h10a2 2 0 002-2V7l-5-5z" />
          <path d="M14 2v5h5" />
          <path d="M9 13l1.5 1.5L14 11" />
          <path d="M9 17.5h6" />
        </svg>
      )
    default:
      return (
        <svg
          className="h-8 w-8 text-brand-red"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
          <circle cx="9" cy="7" r="3" />
          <path d="M22 21v-2a4 4 0 00-3-3.87" />
          <path d="M16 3.13a3 3 0 010 5.74" />
        </svg>
      )
  }
}

export default function StatisticsSection() {
  const sectionRef = useRef(null)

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

      // 1. Subtle bottom red ribbon glide-in
      tl.fromTo(
        '[data-stat-ribbon]',
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.8, ease: 'expo.out' },
        0,
      )

      // 2. Circular icon badges pop-in with soft blur settle
      tl.fromTo(
        '[data-stat-badge]',
        { scale: 0.65, y: 26, opacity: 0, filter: 'blur(6px)' },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.75,
          stagger: 0.24,
          ease: 'back.out(1.4)',
        },
        0.2,
      )

      // 3. Stat numbers, labels & details glide cleanly upward
      tl.fromTo(
        '[data-stat-text]',
        { y: 22, opacity: 0, filter: 'blur(4px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.6,
          stagger: 0.24,
          ease: 'power3.out',
        },
        0.5,
      )

      // 4. Vertical dividers draw & center red dots pop
      tl.fromTo(
        '[data-stat-divider]',
        { scaleY: 0, opacity: 0, transformOrigin: 'center center' },
        {
          scaleY: 1,
          opacity: 1,
          duration: 1.4,
          stagger: 0.22,
          ease: 'power3.out',
        },
        0.65,
      )

      tl.fromTo(
        '[data-stat-dot]',
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.0,
          stagger: 0.22,
          ease: 'back.out(2)',
        },
        0.9,
      )

      // 5. Numeric count-up for 1990 and 100+
      const counters = sectionRef.current?.querySelectorAll('[data-stat-count]')
      counters?.forEach((el) => {
        const fromVal = Number(el.dataset.from)
        const toVal = Number(el.dataset.to)
        const suffix = el.dataset.suffix || ''
        const obj = { val: fromVal }

        tl.to(
          obj,
          {
            val: toVal,
            duration: 2.4,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = `${Math.round(obj.val)}${suffix}`
            },
          },
          0.5,
        )
      })

      // 6. Continuous slow circular rotation for the segmented outer border rings
      gsap.to('[data-stat-ring]', {
        rotation: 360,
        duration: 14,
        ease: 'none',
        repeat: -1,
        transformOrigin: '50% 50%',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="statistics"
      className="relative overflow-hidden border-y border-brand-grey-border/70 bg-gradient-to-b from-slate-50 via-white to-slate-100/70 py-5 sm:py-6"
    >
      {/* Subtle Curved Bottom Red Ribbon Accent */}
      <svg
        data-stat-ribbon
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 w-full sm:h-16"
      >
        <path
          d="M0,24 C280,82 580,88 920,64 C1180,46 1340,24 1440,12 L1440,90 L0,90 Z"
          fill="#dc2626"
          fillOpacity="0.09"
        />
        <path
          d="M0,56 C240,92 520,90 880,74 C1160,60 1340,44 1440,34 L1440,90 L0,90 Z"
          fill="#dc2626"
          fillOpacity="0.85"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-1 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              data-stat-card
              className="group relative flex flex-col items-center px-5 text-center"
            >
              {/* Vertical Divider with Center Red Dot (Desktop) */}
              {idx < stats.length - 1 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-14 right-0 hidden h-32 items-center lg:flex"
                >
                  <span
                    data-stat-divider
                    className="h-full w-px bg-slate-200"
                  />
                  <span
                    data-stat-dot
                    className="absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-red ring-4 ring-white"
                  />
                </div>
              )}

              {/* Circular Icon Badge + Segmented Red Outer Arcs */}
              <div
                data-stat-badge
                className="relative flex h-20 w-20 items-center justify-center"
              >
                {/* Segmented Red Outer Arc Ring */}
                <svg
                  data-stat-ring
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="46"
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="2.5"
                    strokeDasharray="62 34"
                    strokeLinecap="round"
                    opacity="0.9"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="#cbd5e1"
                    strokeWidth="1"
                    opacity="0.7"
                  />
                </svg>

                {/* Inner Frosted White Circle */}
                <div className="flex h-[62px] w-[62px] items-center justify-center rounded-full border border-white bg-gradient-to-b from-white via-slate-50 to-slate-100 shadow-[0_10px_24px_rgba(15,23,42,0.1)] transition-transform duration-300 group-hover:scale-105">
                  <StatIcon type={stat.icon} />
                </div>
              </div>

              <div data-stat-text className="flex flex-col items-center">
                {/* Stat Value */}
                <p
                  {...(typeof stat.countTo === 'number'
                    ? {
                      'data-stat-count': true,
                      'data-from': stat.countFrom,
                      'data-to': stat.countTo,
                      'data-suffix': stat.suffix,
                    }
                    : {})}
                  className="mt-3 text-2xl font-extrabold tracking-tight text-brand-red sm:text-[1.75rem]"
                >
                  {stat.value}
                </p>

                {/* Stat Label */}
                <h3 className="mt-1 text-sm font-extrabold tracking-wide text-brand-grey-dark uppercase">
                  {stat.label}
                </h3>

                {/* Stat Detail */}
                <p className="mt-1.5 max-w-[210px] text-xs leading-relaxed text-brand-grey sm:text-[13px]">
                  {stat.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
