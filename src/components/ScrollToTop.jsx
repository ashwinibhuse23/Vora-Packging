import { useState, useEffect, useCallback } from 'react'

export default function ScrollToTop({
  threshold = 120,
  color = 'var(--color-brand-red, #CF3838)',
  className = '',
}) {
  const [isVisible, setIsVisible] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  // Circle dimensions for SVG progress ring
  const radius = 20
  const circumference = 2 * Math.PI * radius // ~125.66
  const strokeDashoffset =
    circumference - (scrollProgress / 100) * circumference

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop
    const docHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight

    // Show/hide based on threshold
    setIsVisible(scrollTop > threshold)

    // Calculate percentage scrolled
    if (docHeight > 0) {
      const progress = (scrollTop / docHeight) * 100
      setScrollProgress(Math.min(100, Math.max(0, progress)))
    } else {
      setScrollProgress(0)
    }
  }, [threshold])

  useEffect(() => {
    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [handleScroll])

  const scrollToTop = (e) => {
    e.currentTarget.blur()
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.2 })
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
    }
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll directly to top of page"
      title="Back to top"
      className={`group fixed right-6 bottom-6 z-[999] flex h-12 w-12 cursor-pointer items-center justify-center rounded-full shadow-lg transition-all duration-300 ease-out select-none [-webkit-tap-highlight-color:transparent] hover:scale-110 hover:shadow-xl focus:ring-0 focus:outline-none focus-visible:outline-none active:scale-95 sm:right-8 sm:bottom-8 ${
        isVisible
          ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
          : 'pointer-events-none translate-y-4 scale-75 opacity-0'
      } ${className}`}
    >
      {/* SVG Circular Progress & Upward Arrow */}
      <svg
        className="h-full w-full transform transition-transform duration-200"
        viewBox="0 0 48 48"
        aria-hidden="true"
      >
        {/* White circle background to ensure clean contrast over any page background */}
        <circle cx="24" cy="24" r={radius} fill="#FFFFFF" />

        {/* Outer thin ring track */}
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="1.6"
          opacity="0.9"
        />

        {/* Scroll progress arc */}
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="butt"
          transform="rotate(-90 24 24)"
          className="transition-[stroke-dashoffset] duration-150 ease-out"
        />

        {/* Upward Arrow */}
        <g
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
        >
          <path d="M24 31V17" />
          <path d="M18 23L24 17L30 23" />
        </g>
      </svg>
    </button>
  )
}
