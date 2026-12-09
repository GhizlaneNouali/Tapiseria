import { CONTACT } from '../data/content'
import Reveal from './ui/Reveal'
import SectionLabel from './ui/SectionLabel'

export default function Contact() {
  return (
    <section id="contacto" className="section bg-cream">
      <div className="shell grid gap-16 lg:grid-cols-12">

        <div className="lg:col-span-5">
          <Reveal>
            <SectionLabel>Contacto</SectionLabel>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="mt-8 font-display text-4xl font-light leading-[1.1] md:text-6xl">
              Hablemos de tu proyecto.
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md text-forest/65 leading-relaxed">
              ¿Necesitas restaurar, renovar o tapizar una pieza? Cuéntanos qué tienes en mente y encontraremos la mejor solución.
            </p>

            <dl className="mt-12 space-y-7 text-base">
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-forest">
                  Teléfono
                </dt>
                <dd className="mt-1">
                  <a
                    href={CONTACT.phoneHref}
                    className="transition-colors hover:text-azure"
                  >
                    {CONTACT.phone}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-forest">
                  Email
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="transition-colors hover:text-azure"
                  >
                    {CONTACT.email}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-forest">
                  Dónde estamos
                </dt>
                <dd className="mt-1">{CONTACT.address}</dd>
              </div>

              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-forest">
                  Horario de atención
                </dt>
                <dd className="mt-1 whitespace-pre-line leading-relaxed">
                  {CONTACT.schedule}
                </dd>
              </div>

            </dl>
          </Reveal>
        </div>



        <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
          <div className="relative">
            <div className="map-container aspect-[4/5] overflow-hidden">
              <iframe
                //src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d837.2279631321728!2d1.8262753904678586!3d41.73211150787115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x12a459e5fb222ee1%3A0x2d304afd9593c5c8!2sTapissatspoblenou%2C%2008242%20Manresa%2C%20Barcelona!3m2!1d41.7321421!2d1.8268163!5e1!3m2!1ses!2ses!4v1796518204808!5m2!1ses!2ses"
                src="https://maps.google.com/maps?q=Tapissatspoblenou%2C%20Manresa&output=embed"
                title="Ubicación de Tapissats Poblenou"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-forest">
                  Visítanos
                </p>
                <p className="mt-2 font-display text-xl">
                  Estamos aquí para ayudarte.
                </p>
              </div>

              <a
                href="https://maps.app.goo.gl/pPTFGcqtYLXRfdRu8"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 border-b pb-2 text-sm transition-colors hover:border-azure hover:text-azure"
              >
                Cómo llegar
              </a>
            </div>
          </div>
        </Reveal>


      </div>
    </section>
  )
}