import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__decor" aria-hidden="true">
        <span className="hero__grooves" />
        <span className="hero__dots" />
        <span className="hero__cross" />
        <span className="hero__mark hero__mark--top" />
        <span className="hero__mark hero__mark--bottom" />
      </div>

      <div className="hero__side" aria-hidden="true">
        <span className="hero__side-line" />
        <span className="hero__side-dot" />
        <span className="hero__side-volume">vol. 01</span>
      </div>

      <div className="hero__page-line" aria-hidden="true" />

      <div className="container hero__layout">
        <div className="hero__content">
          <div className="hero__now" aria-hidden="true">
            <span className="hero__slash">/////</span>
            <span>now playing</span>
            <span className="hero__slash">/////</span>
          </div>

          <h1 className="hero__title">Anna Eliza</h1>

          <div className="hero__divider" aria-hidden="true">
            <span />
          </div>

          <p className="hero__eyebrow">desenvolvedora full stack</p>

          <p className="hero__script">
            transformo ideias em experiências
            <span>digitais que conectam pessoas.</span>
          </p>

          <div className="hero__actions">
            <a className="hero__primary-link" href="#projects">
              conheça meus projetos
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="hero__signature" aria-hidden="true">
          <span>code</span>
          <span className="hero__mini-wave" />
          <span>music</span>
          <span className="hero__mini-wave" />
          <span>performance</span>
        </div>
      </div>
    </section>
  );
}