import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { IMG } from '../data/images'
import Button from './ui/Button'
import Picture from './ui/Picture'

const LINES = ['DAMOS NUEVA', 'VIDA A CADA', 'PIEZA.']

export default function Hero() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const imageScale = useTransform(scrollY, [0, 800], [1, 1.08])

  return (
    <section id="inicio" className="relative min-h-[100svh] overflow-hidden bg-forest text-cream">
      <motion.div
        initial={reduce ? false : { clipPath: 'inset(0% 0% 0% 100%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-[55svh] w-full overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2"
      >
        <motion.div style={reduce ? undefined : { scale: imageScale }} className="absolute inset-0">
          <Picture
            src={IMG.hero}
            alt="Trabajo de tapicería artesanal y restauración de mobiliario"
            priority
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </motion.div>
      </motion.div>

      <div className="shell relative z-10 grid min-h-[100svh] items-center lg:grid-cols-2">
        <div className="py-12 text-left lg:py-0 lg:pr-12 lg:pt-28">
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="mb-8 flex items-center gap-4 text-xs uppercase tracking-[0.3em]"
          >
            <span className="h-px w-10 bg-azure" />
            Tapicería artesanal · Manresa
          </motion.p>

          <h1 className="font-display text-[clamp(2.6rem,6vw,5.5rem)] font-bold leading-[1.05] tracking-tight">
            {LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-2">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.3 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                >
                  {i === 2 ? <span className="text-azure">{line}</span> : line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.9 }}
            className="mt-10 max-w-md"
          >
            <p className="text-base leading-relaxed text-cream/75">
              Restauración, retapizado y confección a medida de sofás, sillas, butacas y otros elementos.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Button href="#proyectos">Descubrir nuestros trabajos</Button>
              <Button href="#contacto" variant="link" arrow={false}>Hablemos de tu proyecto</Button>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.9 }}
        className="absolute bottom-12 left-1/2 z-20 hidden -translate-x-1/2 bg-cream px-8 py-6 text-forest shadow-2xl lg:block"
      >
        <p className="font-display text-3xl font-bold">+30 años</p>
        <p className="mt-1 text-xs uppercase tracking-[0.25em]">dando vida a tus muebles</p>
      </motion.div>
    </section>
  )
}