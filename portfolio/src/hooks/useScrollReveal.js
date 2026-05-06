import { useCallback, useEffect, useState } from 'react'
import { motionConfig } from '../utils/motionConfig'

export function useScrollReveal({
  threshold = motionConfig.reveal.threshold,
  rootMargin = motionConfig.reveal.rootMargin,
  once = motionConfig.reveal.once,
} = {}) {
  const [node, setNode] = useState(null)
  const [isVisible, setIsVisible] = useState(false)

  const revealRef = useCallback((element) => {
    setNode(element)
  }, [])

  useEffect(() => {
    if (!node) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia(motionConfig.reducedMotionQuery).matches

    if (prefersReducedMotion) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)

          if (once) {
            observer.unobserve(entry.target)
          }

          return
        }

        if (!once) {
          setIsVisible(false)
        }
      },
      {
        threshold,
        rootMargin,
      }
    )

    observer.observe(node)

    return () => {
      observer.disconnect()
    }
  }, [node, threshold, rootMargin, once])

  return {
    revealRef,
    isVisible,
    revealClassName: isVisible ? 'is-visible' : '',
  }
}