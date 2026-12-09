import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Services from './components/Services'
import Projects from './components/Projects'
import Process from './components/Process'
import Quality from './components/Quality'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Intro />
        <Services />
        <Projects />
        <Process />
        <Quality />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
