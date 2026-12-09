import { IMG } from '../data/images'
import Picture from './ui/Picture'
import Reveal from './ui/Reveal'
import SectionLabel from './ui/SectionLabel'

export default function Intro() {
  return (
    <section id="nosotros" className="section bg-cream">
      <div className="shell grid items-start gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6 lg:pr-12">
          <Reveal><SectionLabel>Nosotros</SectionLabel></Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-8 font-display text-4xl font-light leading-[1.1] md:text-6xl">
              Cada proyecto empieza escuchando
            </h2>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 max-w-lg space-y-5 text-base leading-relaxed text-forest/75">
            <p>
              Somos una empresa familiar de tapicería especializada en la restauración y renovación de todo tipo de piezas. Nos apasiona dar una nueva vida a muebles y elementos desgastados, cuidando cada detalle del proceso.
            </p>
            <p>
              Trabajamos con materiales de calidad y soluciones a medida, adaptándonos a las necesidades y preferencias de cada cliente. Ofrecemos nuestros servicios tanto a particulares como a empresas, con un trato cercano, atención personalizada y dedicación en cada trabajo.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-14 flex gap-14 border-t border-forest/15 pt-8">
            <div><p className="font-display text-5xl font-light">1992</p><p className="mt-1 text-xs uppercase tracking-[0.2em] text-forest">Taller en Manresa</p></div>
            <div><p className="font-display text-5xl font-light">100%</p><p className="mt-1 text-xs uppercase tracking-[0.2em] text-forest">A medida</p></div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-6">
          <Reveal><Picture src={IMG.intro} alt="Proyecto de tapizado" className="aspect-[4/5] w-full lg:ml-auto lg:w-4/5" /></Reveal>
          <Reveal delay={0.2} className="absolute -bottom-10 left-0 w-1/2 lg:-left-6 lg:w-2/5">
            <Picture src={IMG.introSmall} alt="sofá tapizado" className="aspect-square w-full border-[8px] border-cream" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
