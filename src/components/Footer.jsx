import { CONTACT, NAV } from '../data/content'
import Logo from './ui/Logo'

export default function Footer() {
  return (
    <footer className="bg-forest pb-10 pt-20 text-cream">
      <div className="shell">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5"><Logo /><p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/60">Restauración, retapizado y confección a medida. Soluciones para particulares y empresas.</p></div>
          <nav aria-label="Pie de página" className="md:col-span-3">
            <ul className="space-y-3 text-sm">{NAV.map((n) => <li key={n.href}><a href={n.href} className="text-cream/70 transition-colors hover:text-azure">{n.label}</a></li>)}</ul>
          </nav>
          <address className="space-y-2 text-sm not-italic text-cream/70 md:col-span-4">
            <p>{CONTACT.address}</p>
            <p><a href={`mailto:${CONTACT.email}`} className="hover:text-azure">{CONTACT.email}</a></p>
            <p><a href={CONTACT.phoneHref} className="hover:text-azure">{CONTACT.phone}</a></p>
          </address>
        </div>
        <p className="mt-16 border-t border-cream/10 pt-6 text-xs text-cream/40">
          © {new Date().getFullYear()} Tapissats Poblenou. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
