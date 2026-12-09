const BASE = 'group inline-flex items-center gap-4 text-sm tracking-wide transition-colors duration-300'

const VARIANTS = {
  primary: 'bg-azure px-7 py-4 text-cream hover:bg-cream hover:text-forest',
  dark: 'bg-cream px-7 py-4 text-forest hover:bg-azure hover:text-cream',
  link: 'border-b border-cream/40 pb-1 text-cream hover:border-azure hover:text-azure',
}

export default function Button({ href, variant = 'primary', arrow = true, className = '', children, ...rest }) {
  const Tag = href ? 'a' : 'button'
  return (
    <Tag href={href} className={`${BASE} ${VARIANTS[variant]} ${className}`} {...rest}>
      {children}
      {arrow && <span aria-hidden="true" className="h-px w-6 bg-current transition-all duration-300 group-hover:w-10" />}
    </Tag>
  )
}
