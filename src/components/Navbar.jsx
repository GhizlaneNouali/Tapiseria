import { useEffect, useState } from 'react'
import { NAV } from '../data/content'
import useScrolled from '../hooks/useScrolled'
import Logo from './ui/Logo'

export default function Navbar() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 text-cream transition-[padding,background-color,border-color] duration-300 ${
          scrolled || open ? 'border-b border-cream/10 bg-forest py-3' : 'border-b border-transparent py-6'
        }`}
      >
        <div className="shell flex items-center justify-between">
          <Logo />

          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex gap-8 text-sm tracking-wide">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="group relative py-2">
                    {item.label}
                    <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-cream transition-transform duration-500 group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`h-px w-7 bg-cream transition-transform duration-300 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
            <span className={`h-px w-7 bg-cream transition-transform duration-300 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </header>

      <div
        id="menu-movil"
        aria-hidden={!open}
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-forest px-8 text-cream transition-[opacity,visibility] duration-300 md:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <ul className="space-y-5">
          {NAV.map((item, i) => (
            <li
              key={item.href}
              style={{ transitionDelay: open ? `${100 + i * 70}ms` : '0ms' }}
              className={`transition-[opacity,transform] duration-500 ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
              }`}
            >
              <a href={item.href} onClick={() => setOpen(false)} className="font-display text-5xl font-light">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}