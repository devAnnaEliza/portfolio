import './SignalInterference.css'

const FRAGMENTS = [
  { x: 62, y: 28, w: 18, o: 0.28 },
  { x: 74, y: 36, w: 10, o: 0.22 },
  { x: 56, y: 48, w: 24, o: 0.2 },
  { x: 68, y: 58, w: 14, o: 0.26 },
  { x: 80, y: 66, w: 8, o: 0.18 },
  { x: 52, y: 72, w: 16, o: 0.16 },
  { x: 70, y: 42, w: 28, o: 0.12 },
  { x: 60, y: 62, w: 20, o: 0.14 },
]

export default function SignalInterference({ variant = 'hero' }) {
  return (
    <div
      className={`signal-interference signal-interference--${variant}`}
      aria-hidden="true"
    >
      <div className="signal-interference__grain" />
      <div className="signal-interference__streaks" />

      <div className="signal-interference__fragments">
        {FRAGMENTS.map((fragment, index) => (
          <span
            key={index}
            className="signal-interference__fragment"
            style={{
              '--x': `${fragment.x}%`,
              '--y': `${fragment.y}%`,
              '--w': `${fragment.w}%`,
              '--o': fragment.o,
              '--d': `${index * 0.18}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}