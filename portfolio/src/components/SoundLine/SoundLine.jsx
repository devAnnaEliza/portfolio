import './SoundLine.css'

function SoundLine({ className = '' }) {
  return (
    <div className={`sound-line ${className}`}>
      <svg viewBox="0 0 1000 24" preserveAspectRatio="none" aria-hidden="true">
        <path
          className="sound-line__base"
          d="M0 12 C150 11 250 13 400 12 C550 11 650 13 800 12 C900 11 950 12 1000 12"
        />

        <path
          className="sound-line__pulse sound-line__pulse--left"
          d="M500 12 C430 12 350 13 250 12 C150 11 80 12 0 12"
        />

        <path
          className="sound-line__pulse sound-line__pulse--right"
          d="M500 12 C570 12 650 13 750 12 C850 11 920 12 1000 12"
        />
      </svg>
    </div>
  )
}

export default SoundLine