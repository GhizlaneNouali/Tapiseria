import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SERVICES } from '../data/content'
import Picture from './ui/Picture'
import Reveal from './ui/Reveal'
import SectionLabel from './ui/SectionLabel'

export default function Services() {
  const [active, setActive] = useState(0)

  return (
    <section id="servicios" className="section bg-sand">
      <div className="shell">
        <Reveal><SectionLabel>Servicios</SectionLabel></Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 max-w-2xl font-display text-4xl font-light leading-[1.1] md:text-6xl">
            Soluciones de tapicería para cada necesidad.
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-12 lg:grid-cols-12">
          <ul className="lg:col-span-7">
            {SERVICES.map((s, i) => (
              <li key={s.title} className="border-t border-forest/20 last:border-b">
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-current={active === i}
                  className="group flex w-full items-baseline gap-6 py-7 text-left lg:py-9"
                >
                  <span className="w-8 shrink-0 text-xs tracking-widest text-forest/60">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex-1">
                    <span className={`block font-display text-3xl font-light transition-all duration-500 md:text-5xl ${active === i ? 'translate-x-2 text-forest' : 'text-forest/50'}`}>
                      {s.title}
                    </span>
                    <span className={`mt-3 block max-w-md text-sm leading-relaxed text-forest/70 transition-[max-height,opacity] duration-500 lg:overflow-hidden ${active === i ? 'lg:max-h-24 lg:opacity-100' : 'lg:max-h-0 lg:opacity-0'}`}>
                      {s.text}
                    </span>
                  </span>
                </button>
                <Picture src={s.img} alt={s.title} className="mb-8 aspect-[4/3] w-full lg:hidden" />
              </li>
            ))}
          </ul>

          <div className="relative hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-azure">
              <AnimatePresence mode="sync">
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Picture src={SERVICES[active].img} alt={SERVICES[active].title} className="h-full w-full" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
