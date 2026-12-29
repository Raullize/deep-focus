export function LogoMark({ className = '' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <circle cx="16" cy="18" r="10" stroke="currentColor" strokeWidth="1.75" />
      <path d="M16 18V11.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M16 18L21 21" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path
        d="M11.8 7.4C13.5 5.6 16.2 5.2 18.4 6.4M16 8V9.4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Logo({ className = '' }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-6 w-6 text-accent" />
      <span className="text-[15px] font-semibold tracking-tight text-ink">DeepFocus</span>
    </div>
  )
}
