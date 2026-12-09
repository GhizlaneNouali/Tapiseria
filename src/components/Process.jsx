import { useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { PROCESS } from '../data/content'
import Reveal from './ui/Reveal'
import SectionLabel from './ui/SectionLabel'

export default function Process() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] })

  return (
    <section className="section bg-cream">
      <div className="shell grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal><SectionLabel>Proceso</SectionLabel></Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-8 font-display text-4xl font-light leading-[1.1] md:text-6xl">
                Así trabajamos, paso a paso
              </h2>
            </Reveal>
          </div>
        </div>

        <div ref={ref} className="relative lg:col-span-8 lg:pl-16">
          <div aria-hidden="true" className="absolute bottom-0 left-0 top-0 hidden w-px  bg-sand lg:block" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reduce ? 1 : scrollYProgress }}
            className="absolute bottom-0 left-0 top-0 hidden w-px origin-top  bg-forest lg:block"
          />
          <ol className="space-y-20 lg:space-y-32">
            {PROCESS.map((step) => (
              <Reveal as="li" key={step.n} className="flex gap-8 md:gap-14">
                <span className="font-display text-6xl font-light leading-none text-forest md:text-8xl">{step.n}</span>
                <div className="pt-2 md:pt-4">
                  <h3 className="font-display text-3xl font-light md:text-4xl">{step.title}</h3>
                  <p className="mt-4 max-w-md leading-relaxed text-forest/70">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
