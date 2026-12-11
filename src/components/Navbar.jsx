import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import RandomLetterSwap from './RandomLetterSwap'

const navLinks = [
  { label: 'Home', href: '#home', hasDropdown: false },
  { label: 'About Us', href: '#about-us', hasDropdown: true },
  { label: 'Industries', href: '#industries', hasDropdown: true },
  { label: 'Products', href: '#products', hasDropdown: true },
  {
    label: 'Resources',
    href: '#resources',
    hasDropdown: true,
    dropdownItems: [
      { label: 'Insights', href: '#insights' },
      { label: 'Events', href: '#events' },
    ],
  },
  { label: 'Careers', href: '#careers', hasDropdown: true },
  { label: 'Contact', href: '#contact', hasDropdown: false },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(null)
  const [activeLink, setActiveLink] = useState(
    () => window.location.hash || '#home',
  )
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onHashChange = () => {
      setActiveLink(window.location.hash || '#home')
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const headerRef = useRef(null)
  const logoRef = useRef(null)
  const pillRef = useRef(null)
  const scrolledBtnRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 80
      setScrolled(isScrolled)
      if (!isScrolled) {
        setMenuOpen(false)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Slow GSAP entrance animation for the navbar
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (scrolled) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })

      if (logoRef.current) {
        tl.fromTo(
          logoRef.current,
          { y: -28, opacity: 0, scale: 0.94 },
          { y: 0, opacity: 1, scale: 1, duration: 1.8 },
        )
      }

      if (pillRef.current) {
        tl.fromTo(
          pillRef.current,
          { y: -32, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 1.9 },
          '-=1.4',
        )

        tl.fromTo(
          pillRef.current.querySelectorAll('[data-nav-item]'),
          { y: -12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.16,
            ease: 'power2.out',
          },
          '-=1.3',
        )
      }
    }, headerRef)

    return () => ctx.revert()
  }, [scrolled])

  // Smooth GSAP pop-in for the scrolled circular menu button
  useEffect(() => {
    if (!scrolled || !scrolledBtnRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        scrolledBtnRef.current,
        { scale: 0.6, opacity: 0, rotate: -45 },
        {
          scale: 1,
          opacity: 1,
          rotate: 0,
          duration: 1.0,
          ease: 'power3.out',
        },
      )
    }, headerRef)

    return () => ctx.revert()
  }, [scrolled])

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 lg:px-8 pointer-events-none"
    >
      {/* Full Navbar (shown at top before scrolling) */}
      {!scrolled ? (
        <nav
          aria-label="Main navigation"
          className="pointer-events-auto mx-auto flex h-20 max-w-7xl items-center justify-between bg-transparent px-4 transition-all duration-300 sm:px-6"
        >
          {/* Left: Brand Logo */}
          <a
            ref={logoRef}
            href="#home"
            onClick={() => setActiveLink('#home')}
            className="mt-1.5 flex shrink-0 items-center rounded-lg py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
          >
            <img
              src="/vora-logo.png"
              alt="Vora Packaging Pvt Ltd logo"
              className="h-[72px] w-auto object-contain sm:h-20"
            />
          </a>

          {/* Center: Glowing Pill-Bordered Nav Menu */}
          <ul
            ref={pillRef}
            className="hidden items-center gap-1 rounded-full border border-brand-white/60 bg-black/20 px-2 py-1 shadow-[0_0_14px_rgba(255,255,255,0.35)] backdrop-blur-md lg:flex"
          >
            {navLinks.map((link) => {
              const isActive =
                activeLink === link.href ||
                link.dropdownItems?.some((item) => item.href === activeLink)
              const hasSubmenu = Boolean(link.dropdownItems?.length)
              const isDropdownOpen = openDropdown === link.label

              return (
                <li
                  key={link.href}
                  data-nav-item
                  className="relative"
                  onMouseEnter={() => {
                    if (hasSubmenu) setOpenDropdown(link.label)
                  }}
                  onMouseLeave={() => {
                    if (hasSubmenu) setOpenDropdown(null)
                  }}
                >
                  <a
                    href={link.href}
                    aria-expanded={hasSubmenu ? isDropdownOpen : undefined}
                    onClick={(e) => {
                      if (hasSubmenu) {
                        e.preventDefault()
                        setOpenDropdown((prev) =>
                          prev === link.label ? null : link.label,
                        )
                      } else {
                        setActiveLink(link.href)
                        setOpenDropdown(null)
                      }
                    }}
                    className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red ${
                      isActive
                        ? 'bg-brand-white/20 text-brand-white'
                        : 'text-brand-white/90 hover:bg-brand-white/15 hover:text-brand-white'
                    }`}
                  >
                    <span>
                      <RandomLetterSwap
                        label={link.label}
                        staggerFrom="random"
                      />
                    </span>
                    {link.hasDropdown && (
                      <svg
                        className={`h-3.5 w-3.5 opacity-80 transition-transform duration-200 ${
                          isDropdownOpen ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.4}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    )}
                  </a>

                  {hasSubmenu && isDropdownOpen && (
                    <div className="absolute top-full left-0 z-50 min-w-[180px] pt-2.5">
                      <ul className="rounded-2xl border border-brand-grey-border/80 bg-white/95 p-1.5 shadow-[0_18px_40px_rgba(15,23,42,0.16)] backdrop-blur-md">
                        {link.dropdownItems.map((subItem) => (
                          <li key={subItem.href}>
                            <a
                              href={subItem.href}
                              onClick={() => {
                                setActiveLink(subItem.href)
                                setOpenDropdown(null)
                              }}
                              className={`block rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                                activeLink === subItem.href
                                  ? 'bg-brand-red-light text-brand-red'
                                  : 'text-brand-grey-dark hover:bg-brand-red-light/70 hover:text-brand-red'
                              }`}
                            >
                              {subItem.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>

          {/* Right: Mobile Menu Toggle */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center rounded-full border border-brand-white/40 bg-black/25 p-2.5 text-brand-white backdrop-blur-md transition hover:border-brand-red hover:bg-black/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red lg:hidden cursor-pointer"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </nav>
      ) : (
        /* Scrolled State: Floating Circular Hamburger Button */
        <div className="mx-auto flex max-w-7xl justify-end pt-1">
          <button
            ref={scrolledBtnRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-brand-red/70 bg-brand-grey-dark/90 text-brand-red shadow-[0_0_18px_rgba(220,38,38,0.35)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-brand-red hover:bg-brand-grey-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red cursor-pointer"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.4}
              aria-hidden="true"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              )}
            </svg>
          </button>
        </div>
      )}

      {/* Dropdown Menu (for Mobile or Scrolled Circular Button) */}
      {menuOpen && (
        <div
          className={`pointer-events-auto mx-auto mt-3 rounded-2xl border border-brand-grey-border bg-brand-white p-4 shadow-xl ${
            scrolled ? 'ml-auto max-w-xs' : 'max-w-7xl lg:hidden'
          }`}
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const hasSubmenu = Boolean(link.dropdownItems?.length)
              const isSubmenuOpen = mobileSubmenuOpen === link.label
              const isActive =
                activeLink === link.href ||
                link.dropdownItems?.some((item) => item.href === activeLink)

              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (hasSubmenu) {
                        e.preventDefault()
                        setMobileSubmenuOpen((prev) =>
                          prev === link.label ? null : link.label,
                        )
                      } else {
                        setActiveLink(link.href)
                        setMenuOpen(false)
                      }
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-brand-red text-brand-white'
                        : 'text-brand-grey-dark hover:bg-brand-grey-light'
                    }`}
                  >
                    <span>
                      <RandomLetterSwap
                        label={link.label}
                        staggerFrom="random"
                      />
                    </span>
                    {link.hasDropdown && (
                      <svg
                        className={`h-4 w-4 opacity-80 transition-transform duration-200 ${
                          isSubmenuOpen ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    )}
                  </a>

                  {hasSubmenu && isSubmenuOpen && (
                    <ul className="mt-1 ml-4 flex flex-col gap-1 border-l-2 border-brand-red/30 pl-3">
                      {link.dropdownItems.map((subItem) => (
                        <li key={subItem.href}>
                          <a
                            href={subItem.href}
                            onClick={() => {
                              setActiveLink(subItem.href)
                              setMobileSubmenuOpen(null)
                              setMenuOpen(false)
                            }}
                            className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                              activeLink === subItem.href
                                ? 'bg-brand-red-light text-brand-red'
                                : 'text-brand-grey-dark hover:bg-brand-grey-light hover:text-brand-red'
                            }`}
                          >
                            {subItem.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
          <div
            className={`mt-3 border-t border-brand-grey-border pt-3 ${
              scrolled ? '' : 'sm:hidden'
            }`}
          >
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-brand-red bg-brand-red px-5 py-2.5 text-sm font-semibold text-brand-white transition hover:bg-brand-red-dark"
            >
              <span>Enquire Now</span>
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
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
