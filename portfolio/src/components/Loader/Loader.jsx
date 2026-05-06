import './Loader.css'

function Loader({ isLeaving }) {
  return (
    <div className={`loader ${isLeaving ? 'loader--leaving' : ''}`}>
      <div className="loader__content">
        <span className="loader__name">
          captando frequências
        </span>

        <div className="loader__wave" aria-hidden="true">
          <svg viewBox="0 0 420 80" preserveAspectRatio="none">
            {Array.from({ length: 18 }).map((_, index) => (
              <path
                key={index}
                className="loader__wave-line"
                style={{ '--i': index }}
                d="
                  M20 42
                  C90 44 115 28 160 38
                  C205 50 220 46 250 40
                  C285 32 330 40 400 38
                "
              />
            ))}
          </svg>
        </div>
      </div>
    </div>
  )
}

export default Loader