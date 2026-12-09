import { IMG } from './images'

export const BRAND = {
  name: 'Tapissats Poblenou',
  tagline: 'Tapicería y restauración',
  logo: '/logo.png',
}
export const NAV = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
]

export const CONTACT = {
  phone: '+34 600 398 664',
  phoneHref: 'tel:+34600398664',
  email: 'tapisseriapoblenou@gmail.com',
  address: 'Calle Sant Josep, 7, Manresa, Barcelona',
  schedule: 'Lunes – Viernes: 09:30 – 19:30\nSábado: 09:30 – 13:30\nDomingo: Cerrado',
}

export const SERVICES = [
  { title: 'Restauración y retapizado', text: 'Renovamos sofás, sillas, sillones y butacas, devolviendo a cada pieza su comodidad y aspecto original.', img: IMG.services.restauracion, },
  { title: 'Reparación de estructuras y rellenos', text: 'Reparamos estructuras, espumas y rellenos para recuperar la funcionalidad y el confort de tus muebles.', img: IMG.services.reparacion, },
  { title: 'Tapicería de automóviles', text: 'Renovamos la tapicería de vehículos, incluyendo asientos y revestimientos interiores.', img: IMG.services.automovil, },
  { title: 'Tapicería profesional', text: 'Realizamos trabajos de tapicería para empresas y centros profesionales, adaptándonos a cada necesidad.', img: IMG.services.profesional, },
]

export const PROCESS = [
  { n: '01', title: 'Hablamos de lo que necesitas', text: 'Contactamos contigo para conocer la pieza que quieres restaurar, reparar o tapizar y entender qué resultado buscas.' },
  { n: '02', title: 'Valoramos y presupuestamos', text: 'Evaluamos el trabajo, los materiales y las opciones disponibles. Te ofrecemos un presupuesto personalizado antes de empezar.' },
  { n: '03', title: 'Damos forma al proyecto', text: 'Nos ponemos manos a la obra: restauramos, reparamos, renovamos estructuras, sustituimos rellenos o retapizamos según las necesidades de cada pieza.' },
  { n: '04', title: 'Entregamos el resultado', text: 'Una vez terminado el trabajo, tendrás tu pieza renovada y lista para volver a disfrutarla.' },
]

export const QUALITIES = [
  { title: 'Variedad de materiales', text: 'Amplia selección de tejidos y materiales para adaptarnos a las necesidades de cada proyecto.', },
  { title: 'Tejidos y estampados', text: 'Beyut, rústicos, estampados clásicos y diferentes diseños para dar personalidad a cada pieza.', },
  { title: 'Materiales y acabados', text: 'Lonas, PVC, polipiel, piel, cuero, Cántara y lonas transparentes, entre otras opciones.', },
  { title: 'Soluciones para cada espacio', text: 'Materiales antideslizantes, alfombras y revestimientos para diferentes usos y necesidades.', },
]

export const PROJECTS = [
  {
    title: 'Renovación de sofá',
    detail: 'Tapizado y renovación · Nuevo aspecto',
    img: IMG.projects.foto1,
    span: 'lg:col-span-7',
    ratio: 'aspect-[4/3]',
    offset: ''
  },
  {
    title: 'Restauración de sillón',
    detail: 'Recuperación · Cuidado de los detalles',
    img: IMG.projects.foto2,
    span: 'lg:col-span-5',
    ratio: 'aspect-[4/5]',
    offset: 'lg:mt-28'
  },
  {
    title: 'Tapizado de asientos',
    detail: 'Renovación · Acabado cuidado',
    img: IMG.projects.foto3,
    span: 'lg:col-span-5',
    ratio: 'aspect-[4/5]',
    offset: ''
  },
  {
    title: 'Sofá autocaravana restaurado',
    detail: 'Comodidad · Renovación estética',
    img: IMG.projects.foto4,
    span: 'lg:col-span-7',
    ratio: 'aspect-[4/3]',
    offset: 'lg:mt-28'
  },
  {
    title: 'Sillones renovados',
    detail: 'Tapicería a medida · Atención al detalle',
    img: IMG.projects.foto5,
    span: 'lg:col-span-8',
    ratio: 'aspect-[16/10]',
    offset: ''
  },
  {
    title: 'Renovación de mobiliario',
    detail: 'Restauración · Nuevo acabado',
    img: IMG.projects.foto6,
    span: 'lg:col-span-4',
    ratio: 'aspect-[3/4]',
    offset: 'lg:mt-16'
  },
  {
    title: 'Tapizado integral',
    detail: 'Acabado texturizado · Alta durabilidad',
    img: IMG.projects.foto8,
    span: 'lg:col-span-4',
    ratio: 'aspect-[3/4]',
    offset: 'lg:mt-16'
  },
  {
    title: 'Sofás a medida',
    detail: 'Tejidos resistentes · Confort diario',
    img: IMG.projects.foto7,
    span: 'lg:col-span-8',
    ratio: 'aspect-[16/10]',
    offset: ''
  },

]