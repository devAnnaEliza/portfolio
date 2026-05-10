import { useEffect, useRef, useState } from 'react'
import './SoundLine.css'

function SoundLine({ className = '', reactive = false }) {
  const [isActive, setIsActive] = useState(false)
  const [intensity, setIntensity] = useState(0)
  
  const timeoutRef = useRef(null)
  const lastMouseRef = useRef({
    x: 0,
    y: 0,
    time: 0,
  })

  useEffect(() => {
    if (!reactive) return

    function handleMouseMove(event) {
      const now = Date.now()
      
      const deltaX = event.clientX - lastMouseRef.current.x
      const deltaY = event.clientY - lastMouseRef.current.y
      const deltaTime = Math.max(now - lastMouseRef.current.time, 16)

      
      const distance = Math.sqrt(deltaX ** 2 + deltaY ** 2)
      const speed = distance / deltaTime
      const nextIntensity = Math.min(speed * 1.8, 1)

      lastMouseRef.current = {
        x: event.clientX,
        y: event.clientY,
        time: now,
      }

      if (lastMouseRef.current.time === 0) {
        lastMouseRef.current = {
          x: event.clientX,
          y: event.clientY,
          time: now,
        }

        return
      }

      setIntensity(nextIntensity)
      setIsActive(nextIntensity > 0.08)

      clearTimeout(timeoutRef.current)

      timeoutRef.current = setTimeout(() => {
        setIsActive(false)
        setIntensity(0)
      }, 180)
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      clearTimeout(timeoutRef.current)
    }
  }, [reactive])

  return (
    <div
      className={`sound-line ${reactive ? 'sound-line--reactive' : ''} ${
        isActive ? 'sound-line--active' : ''
      } ${className}`}
      style={{ '--sound-intensity': intensity }}
    >
      <svg
        viewBox="0 0 1000 40"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="sound-line__wave sound-line__wave--left sound-line__wave--main"
          d="M500 20 C460 12 430 28 390 20 C340 10 290 28 230 20 C160 12 90 24 0 20"
        />

        <path
          className="sound-line__wave sound-line__wave--right sound-line__wave--main"
          d="M500 20 C540 28 570 12 610 20 C660 30 710 12 770 20 C840 28 910 16 1000 20"
        />

        <path
          className="sound-line__wave sound-line__wave--left sound-line__wave--soft"
          d="M500 20 C455 24 425 16 380 20 C325 26 280 14 215 20 C150 25 80 17 0 20"
        />

        <path
          className="sound-line__wave sound-line__wave--right sound-line__wave--soft"
          d="M500 20 C545 16 575 24 620 20 C675 14 720 26 785 20 C850 15 920 23 1000 20"
        />
      </svg>
    </div>
  )
}

export default SoundLine