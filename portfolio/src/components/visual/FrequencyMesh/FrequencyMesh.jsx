import './FrequencyMesh.css'

export default function FrequencyMesh({ variant = 'hero' }) {
  return (
    <div
      className={`frequency-mesh frequency-mesh--${variant}`}
      aria-hidden="true"
    >
      <svg className="frequency-mesh__filters">
        <filter id="frequency-mesh-warp">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.028"
            numOctaves="2"
            seed="8"
          />
          <feDisplacementMap in="SourceGraphic" scale="42" />
        </filter>
      </svg>

      <div className="frequency-mesh__layer frequency-mesh__layer--primary" />
      <div className="frequency-mesh__layer frequency-mesh__layer--secondary" />
      <div className="frequency-mesh__layer frequency-mesh__layer--depth" />
      <div className="frequency-mesh__glow" />
    </div>
  )
}