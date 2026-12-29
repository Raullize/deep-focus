const SIZE_CLASSES = {
  md: 'h-9 w-9',
  lg: 'h-11 w-11',
}

export default function IconButton({
  label,
  onClick,
  children,
  className = '',
  variant = 'ghost',
  size = 'md',
  ...props
}) {
  const variantClasses = variant === 'outline'
    ? 'border-hairline bg-surface text-ink-secondary hover:bg-raised hover:text-ink'
    : 'border-transparent text-ink-secondary hover:bg-raised hover:text-ink'

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`inline-flex ${SIZE_CLASSES[size]} items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-40 ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
