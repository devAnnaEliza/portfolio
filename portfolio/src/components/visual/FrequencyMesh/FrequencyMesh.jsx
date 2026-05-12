import './FrequencyMesh.css'

const ROWS = 52
const COLS = 140

const particles = Array.from({ length: ROWS * COLS }, (_, index) => {
  const row = Math.floor(index / COLS)
  const col = index % COLS

  const x = col / (COLS - 1)
  const y = row / (ROWS - 1)

  const wave =
    Math.sin(x * Math.PI * 3.2) * 5 +
    Math.sin(x * Math.PI * 8.6) * 2.5 +
    Math.sin(y * Math.PI * 5.2) * 3 +
    Math.sin((x + y) * Math.PI * 4.5) * 2

  const centerDepth = 1 - Math.abs(y - 0.56)
  const sideDepth = 1 - Math.abs(x - 0.62)
  const depth = Math.max(0.15, (centerDepth + sideDepth) / 2)

  const jitterX = Math.sin(index * 1.7) * 0.18
  const jitterY = Math.cos(index * 2.1) * 0.22

  return {
    id: index,
    x: `${x * 100 + jitterX}%`,
    y: `${-8 + y * 112 + wave + jitterY}%`,
    size: `${0.35 + depth * 0.95}px`,
    opacity: 0.04 + depth * 0.42,
    delay: `${(col * -70) + (row * -18)}ms`,
    color: col > COLS * 0.52 ? 'orange' : 'violet',
  }
})

function FrequencyMesh({ variant = 'soft', className = '' }) {
  return (
    <div
      className={`frequency-mesh frequency-mesh--${variant} ${className}`}
      aria-hidden="true"
    >
      <div className="frequency-mesh__field">
        {particles.map((particle) => (
          <span
            key={particle.id}
            className={`frequency-mesh__particle frequency-mesh__particle--${particle.color}`}
            style={{
              '--x': particle.x,
              '--y': particle.y,
              '--size': particle.size,
              '--opacity': particle.opacity,
              '--delay': particle.delay,
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default FrequencyMesh