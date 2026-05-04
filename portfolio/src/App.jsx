import Navbar from './components/layout/Navbar'
import Hero from './sections/Hero/Hero'
import Skills from './sections/Skills/Skills'
import Projects from './sections/Projects/Projects'
import About from './sections/About/About'
import Contact from './sections/Contact/Contact'

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Skills />
        <Projects />
        <About />
        <Contact />
      </main>
    </>
  )
}