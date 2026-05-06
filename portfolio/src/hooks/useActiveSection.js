import { useEffect, useState } from 'react'

export function useActiveSection(sectionIds = []) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || '')

  useEffect(() => {
    if (!sectionIds.length) return undefined

    function handleScroll() {
      const scrollPosition = window.scrollY + window.innerHeight * 0.35

      const currentSection = sectionIds.findLast((sectionId) => {
        const section = document.getElementById(sectionId)

        if (!section) return false

        return section.offsetTop <= scrollPosition
      })

      if (currentSection) {
        setActiveSection(currentSection)
      }
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [sectionIds])

  return activeSection
}