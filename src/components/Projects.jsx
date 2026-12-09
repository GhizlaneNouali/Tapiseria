import { PROJECTS } from '../data/content'
import Picture from './ui/Picture'
import Reveal from './ui/Reveal'
import SectionLabel from './ui/SectionLabel'

export default function Projects() {
  return (
    <section id="proyectos" className="section  bg-forest text-cream">
      <div className="shell">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal><SectionLabel light>Proyectos</SectionLabel></Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-8 font-display text-4xl font-light leading-[1.1] md:text-7xl">
                Algunos de nuestros trabajos
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-12 gap-x-6 gap-y-14 lg:gap-y-20">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} as="figure" delay={(i % 2) * 0.1} className={`group col-span-12 ${p.span} ${p.offset}`}>
              <Picture
                src={p.img}
                alt={p.title}
                className={`${p.ratio} w-full`}
                imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />
              <figcaption className="mt-5 flex items-baseline justify-between gap-6 border-b border-cream/15 pb-4">
                <span className="font-display text-2xl font-light">{p.title}</span>
                <span className="hidden text-xs uppercase tracking-[0.18em] text-azure sm:block">{p.detail}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
