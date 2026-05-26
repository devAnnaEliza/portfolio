import './Hero.css'

export default function Hero() {
  return (
    <section className="hero section" id="hero">
      <aside className="hero__rail" aria-hidden="true">
        <div className="hero__rail-line" />
        <div className="hero__rail-volume">
          <span className="hero__rail-dot" />
          <span>vol. 01</span>
        </div>
      </aside>

      <div className="container hero__inner hero__intro">
        <div className="hero__content">
          <span className="hero__kicker">Full Stack Developer</span>

          <h1 className="hero__title">
            Anna Eliza
          </h1>

          <p className="hero__subtitle">
            Construindo aplicações com estrutura, clareza e identidade.
          </p>

          <div className="hero__meta" aria-label="Resumo editorial">
            <span>React / FastAPI / PostgreSQL</span>
            <span>Portfolio 2026</span>
          </div>
        </div>

        <aside className="hero__visual" aria-label="Campo visual editorial">
          <div className="hero__aside-note">
            <span>Selected Works</span>
          </div>

          <div className="hero__frame">
            <div className="hero__frame-noise" />
            <span className="hero__frame-index">01</span>
            <span className="hero__frame-label">visual field</span>
          </div>
        </aside>
      </div>
    </section>
  )
}