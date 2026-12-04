export default function ArrowFillButton({
  children,
  href,
  onClick,
  variant = 'solid',
  className = '',
  type = 'button',
}) {
  const isOutline = variant === 'outline'

  const baseClasses = isOutline
    ? 'border border-brand-red bg-transparent text-brand-white hover:border-brand-red'
    : 'border border-brand-red bg-brand-red text-brand-white hover:border-brand-white'

  const fillBg = isOutline ? 'bg-brand-red' : 'bg-brand-white'
  const textHover = isOutline
    ? 'group-hover:text-brand-white'
    : 'group-hover:text-brand-red'
  const circleClasses = isOutline
    ? 'bg-brand-red text-brand-white group-hover:bg-brand-white group-hover:text-brand-red'
    : 'bg-brand-white text-brand-red group-hover:bg-brand-red group-hover:text-brand-white'

  const content = (
    <>
      {/* Expanding circular fill on hover */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-2 top-1/2 h-8 w-8 -translate-y-1/2 scale-0 rounded-full transition-transform duration-500 ease-out group-hover:scale-[14] ${fillBg}`}
      />

      {/* Button label */}
      <span
        className={`relative z-10 transition-colors duration-300 ${textHover}`}
      >
        {children}
      </span>

      {/* Animated arrow circle */}
      <span
        aria-hidden="true"
        className={`relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full transition-colors duration-300 ${circleClasses}`}
      >
        <svg
          className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.3}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 7l5 5m0 0l-5 5m5-5H6"
          />
        </svg>
        <svg
          className="absolute h-4 w-4 -translate-x-5 transition-transform duration-300 ease-out group-hover:translate-x-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.3}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 7l5 5m0 0l-5 5m5-5H6"
          />
        </svg>
      </span>
    </>
  )

  const sharedClasses = `group relative inline-flex items-center justify-between gap-3 overflow-hidden rounded-full py-1.5 pl-6 pr-1.5 text-sm font-semibold shadow-sm transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2 active:scale-[0.98] cursor-pointer ${baseClasses} ${className}`

  if (href) {
    return (
      <a href={href} onClick={onClick} className={sharedClasses}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={sharedClasses}>
      {content}
    </button>
  )
}
