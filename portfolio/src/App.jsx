import { useEffect, useState } from 'react'

import Navbar from './components/layout/Navbar'
import Loader from './components/Loader/Loader'

import Hero from './sections/Hero/Hero'
import Skills from './sections/Skills/Skills'
import Projects from './sections/Projects/Projects'
import About from './sections/About/About'
import Contact from './sections/Contact/Contact'

export default function App() {
  const [showLoader, setShowLoader] = useState(true)
  const [isLoaderLeaving, setIsLoaderLeaving] = useState(false)

  useEffect(() => {
    const leaveTimer = setTimeout(() => {
      setIsLoaderLeaving(true)
    }, 1700)

    const removeTimer = setTimeout(() => {
      setShowLoader(false)
    }, 2200)

    return () => {
      clearTimeout(leaveTimer)
      clearTimeout(removeTimer)
    }
  }, [])

  return (
    <>
      {showLoader ? (
        <Loader isLeaving={isLoaderLeaving} />
      ) : (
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
      )}
    </>
  )
}