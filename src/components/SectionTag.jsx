export default function SectionTag({
  children,
  className = '',
  textClassName = 'text-xs sm:text-sm',
}) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <span aria-hidden="true" className="flex flex-col gap-1.5">
        <span className="h-[2px] w-5 rounded-full bg-brand-red" />
        <span className="h-[2px] w-8 rounded-full bg-brand-red" />
      </span>
      <span
        className={`font-semibold tracking-[0.14em] text-brand-red uppercase ${textClassName}`}
      >
        {children}
      </span>
    </div>
  )
}
