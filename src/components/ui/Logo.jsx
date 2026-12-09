import { BRAND } from '../../data/content'

export default function Logo({ className = '' }) {
  return (
    <a
      href="#inicio"
      aria-label={`${BRAND.name}, ir al inicio`}
      className={`inline-flex items-center gap-3 ${className}`}
    >
      <img
        src={BRAND.logo}
        alt=""
        className="h-12 w-12 object-contain"
      />

      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-medium uppercase tracking-wide">
          {BRAND.name}
        </span>
        <span className="mt-1 text-[0.6rem] uppercase tracking-wider text-cream">
          {BRAND.tagline}
        </span>
      </span>
    </a>
  )
}