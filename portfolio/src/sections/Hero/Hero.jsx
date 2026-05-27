import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__side" aria-hidden="true">
        <span className="hero__side-line" />
        <span className="hero__side-dot" />
        <span className="hero__side-volume">vol. 01</span>
      </div>

      <div className="hero__page-line" aria-hidden="true" />

      <div className="container hero__layout">
        <div className="hero__rail-spacer" aria-hidden="true" />
        
        <div className="hero__content">
          <h1 className="hero__title">
            Anna
            <span>Eliza</span>
          </h1>

          <p className="hero__script">
            transformo ideias
            <span>em experiências</span>
            <span>digitais que conectam</span>
            <span>pessoas.</span>
          </p>

          <p className="hero__description">
            Desenvolvedora Full Stack apaixonada por criar soluções funcionais,
            bonitas e feitas com propósito.
          </p>

          <div className="hero__actions">
            <a className="hero__primary-link" href="#projects">
              conheça meus projetos
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="hero__visual" aria-label="Campo visual editorial">
          <div className="hero__image-frame">
            <div className="hero__image-placeholder" />
          </div>

          <div className="hero__signal" aria-hidden="true">
            <span className="hero__signal-time">00:00</span>
            <span className="hero__signal-line" />
            <span className="hero__signal-time">03:21</span>
          </div>

          <div className="hero__now">
            <span>está tocando:</span>
            <strong>focus mode</strong>
          </div>

          <div className="hero__location">
            <span>Rio de Janeiro, Brasil</span>
            <span>22.9068° S, 43.1729° W</span>
          </div>
        </div>
      </div>
    </section>
  );
}