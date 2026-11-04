/**
 * Reusable Container component for layout alignment and responsive max-widths.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {'sm'|'md'|'lg'|'xl'|'full'} [props.size='xl']
 * @param {string} [props.className='']
 * @param {string} [props.as='div']
 */
export default function Container({
  children,
  size = 'xl',
  className = '',
  as: Component = 'div',
  ...rest
}) {
  const sizeClasses = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-6xl',
    xl: 'max-w-7xl',
    full: 'max-w-full',
  }

  return (
    <Component
      className={`w-full mx-auto px-4 sm:px-6 lg:px-8 ${sizeClasses[size] || sizeClasses.xl} ${className}`}
      {...rest}
    >
      {children}
    </Component>
  )
}

