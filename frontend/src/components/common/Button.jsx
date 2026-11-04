/**
 * Reusable Button component aligned with the Aangan Care warm aesthetic.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {'forest'|'terracotta'|'outline'|'outline-terracotta'|'ghost'|'ivory'} [props.variant='forest']
 * @param {'sm'|'md'|'lg'} [props.size='md']
 * @param {React.ReactNode} [props.iconLeft]
 * @param {React.ReactNode} [props.iconRight]
 * @param {boolean} [props.disabled=false]
 * @param {boolean} [props.loading=false]
 * @param {string} [props.href]
 * @param {string} [props.className='']
 * @param {'button'|'submit'|'reset'} [props.type='button']
 */
export default function Button({
  children,
  variant = 'forest',
  size = 'md',
  iconLeft,
  iconRight,
  disabled = false,
  loading = false,
  href,
  className = '',
  type = 'button',
  ...rest
}) {
  const baseClasses =
    'inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60'

  const variantClasses = {
    forest:
      'bg-forest text-white hover:bg-forest-dark active:bg-forest-dark shadow-sm focus-visible:ring-forest border border-transparent',
    terracotta:
      'bg-terracotta text-white hover:bg-terracotta-dark active:bg-terracotta-dark shadow-sm focus-visible:ring-terracotta border border-transparent',
    outline:
      'border border-forest/80 text-forest hover:bg-forest hover:text-white active:bg-forest-dark focus-visible:ring-forest bg-transparent',
    'outline-terracotta':
      'border border-terracotta text-terracotta hover:bg-terracotta hover:text-white active:bg-terracotta-dark focus-visible:ring-terracotta bg-transparent',
    ghost:
      'text-forest hover:bg-forest/5 active:bg-forest/10 focus-visible:ring-forest bg-transparent border border-transparent',
    ivory:
      'bg-white text-forest hover:bg-ivory-subtle border border-ivory-border shadow-xs focus-visible:ring-forest',
  }

  const sizeClasses = {
    sm: 'text-xs px-3.5 py-1.5 rounded-lg gap-1.5 tracking-wide',
    md: 'text-sm px-5 py-2.5 rounded-xl gap-2 tracking-wide',
    lg: 'text-base px-6 py-3 rounded-xl gap-2.5 tracking-wide font-semibold',
  }

  const combinedClasses = `${baseClasses} ${variantClasses[variant] || variantClasses.forest} ${sizeClasses[size] || sizeClasses.md} ${className}`

  const content = (
    <>
      {loading ? (
        <svg
          className="animate-spin h-4 w-4 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      ) : (
        iconLeft && <span className="shrink-0">{iconLeft}</span>
      )}
      <span>{children}</span>
      {!loading && iconRight && <span className="shrink-0">{iconRight}</span>}
    </>
  )

  if (href && !disabled) {
    return (
      <a href={href} className={combinedClasses} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={combinedClasses}
      {...rest}
    >
      {content}
    </button>
  )
}

