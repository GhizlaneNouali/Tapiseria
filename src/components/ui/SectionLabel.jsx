export default function SectionLabel({ children, light = false, className = '' }) {
  return (
    <p className={`flex items-center gap-4 text-xs uppercase tracking-[0.25em] ${light ? 'text-azure' : 'text-forest'} ${className}`}>
      <span aria-hidden="true" className="h-px w-10 bg-current" />
      {children}
    </p>
  )
}
