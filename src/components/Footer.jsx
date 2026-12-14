import ArrowFillButton from './ArrowFillButton'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Industries', href: '#industries' },
  { label: 'Careers', href: '#careers' },
  { label: 'About Us', href: '#about' },
]

const productLinks = [
  { label: 'Induction Heat Seal Liners', href: '#products' },
  { label: 'Non-Induction Seal Liners', href: '#products' },
  { label: 'Laminated Liners', href: '#products' },
  { label: 'Tamper-Evident Closures', href: '#products' },
]

export default function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-brand-grey-border bg-brand-grey-light/60 text-brand-grey-dark"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Info */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
            >
              <img
                src="/vorafooter.png"
                alt="Vora Packaging Pvt Ltd logo"
                className="h-20 w-auto object-contain sm:h-24"
              />
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-brand-grey">
              ISO 22000:2018 accredited manufacturer delivering precision
              induction heat seal liners and closure solutions across food,
              pharma, cosmetics, agrochemicals, and lubricants.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand-grey-border bg-brand-white text-brand-grey-dark transition hover:border-brand-red hover:bg-brand-red hover:text-brand-white"
              >
                <svg
                  className="h-4 w-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="#instagram"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand-grey-border bg-brand-white text-brand-grey-dark transition hover:border-brand-red hover:bg-brand-red hover:text-brand-white"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="#mail"
                aria-label="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand-grey-border bg-brand-white text-brand-grey-dark transition hover:border-brand-red hover:bg-brand-red hover:text-brand-white"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 lg:pt-4">
            <h3 className="text-xs font-bold tracking-[0.15em] text-brand-grey-dark uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-brand-grey transition hover:text-brand-red"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-3 lg:pt-4">
            <h3 className="text-xs font-bold tracking-[0.15em] text-brand-grey-dark uppercase">
              Products
            </h3>
            <ul className="mt-4 space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-brand-grey transition hover:text-brand-red"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Enquiry */}
          <div className="lg:col-span-3 lg:pt-4">
            <h3 className="text-xs font-bold tracking-[0.15em] text-brand-grey-dark uppercase">
              Get In Touch
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-grey">
              <li>info@vorapackaging.com</li>
              <li>+91 22 0000 0000</li>
              <li>Mumbai, Maharashtra, India</li>
            </ul>
            <div className="mt-5">
              <ArrowFillButton href="#contact">Enquire Now</ArrowFillButton>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-brand-grey-border pt-4 text-xs text-brand-grey sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Vora Packaging Pvt. Ltd. All
            rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="transition hover:text-brand-red">
              Privacy Policy
            </a>
            <a href="#terms" className="transition hover:text-brand-red">
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
