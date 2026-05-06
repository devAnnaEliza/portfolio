import './SoundLine.css'

export default function SoundLine({
  variant = 'default',
  className = '',
}) {
  return (
    <div className={`sound-line sound-line--${variant} ${className}`}>
      <svg
        className="sound-line__svg"
        viewBox="0 0 1000 24"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="sound-line__base"
          d="M0 12 C150 11 250 13 400 12 C550 11 650 13 800 12 C900 11 950 12 1000 12"
        />

        <path
          className="sound-line__flow"
          d="M0 12 C150 11 250 13 400 12 C550 11 650 13 800 12 C900 11 950 12 1000 12"
        />
      </svg>
    </div>
  )
}