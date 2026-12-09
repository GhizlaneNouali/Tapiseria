import { IMG } from '../data/images'
import { QUALITIES } from '../data/content'
import Picture from './ui/Picture'
import Reveal from './ui/Reveal'
import SectionLabel from './ui/SectionLabel'

export default function Quality() {
  return (
    <section id="calidad" className="section bg-sand">
      <div className="shell grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="relative lg:col-span-5">
          <Reveal><Picture src={IMG.quality.taller} alt="Trabajo de tapizado y muestras en el taller" className="aspect-[3/4] w-4/5" /></Reveal>
          <Reveal delay={0.2} className="absolute -bottom-12 right-0 w-3/5">
            <Picture src={IMG.quality.textura} alt="Detalle de la textura y el acabado de una tela de tapicería" className="aspect-[4/3] w-full border-[8px] border-sand" />
          </Reveal>
        </div>

        <div className="mt-12 lg:col-span-6 lg:col-start-7 lg:mt-0">
          <Reveal><SectionLabel>Calidad y materiales</SectionLabel></Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-8 font-display text-4xl font-light leading-[1.1] md:text-6xl">
              Cada detalle marca la diferencia.
            </h2>
          </Reveal>
          <dl className="mt-14">
            {QUALITIES.map((q, i) => (
              <Reveal key={q.title} delay={i * 0.08} className="grid gap-2 border-t border-forest/20 py-6 md:grid-cols-5 md:gap-8">
                <dt className="font-display text-2xl font-light md:col-span-2">{q.title}</dt>
                <dd className="text-sm leading-relaxed text-forest/70 md:col-span-3">{q.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
