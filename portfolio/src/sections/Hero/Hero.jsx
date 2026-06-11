import { FiCompass } from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi";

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

      <div className="container hero__meta-layer">
        <div className="hero__meta hero__meta--left">
          <FiCompass />
          <span>rio de janeiro, brasil</span>
        </div>

        <div className="hero__meta hero__meta--right">
          <span>disponível para novos projetos</span>
          <HiOutlineSparkles />
        </div>

        <div className="container hero__layout">
          <div className="hero__content">
            <div className="hero__now" aria-hidden="true">
              <span>desenvolvedora full stack</span>
            </div>

            <h1 className="hero__title">Anna Eliza</h1>

            <div className="hero__wave" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>

            <div className="hero__actions">
              <a className="hero__primary-link" href="#projects">
                conheça meus projetos
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="hero__signature" aria-hidden="true">
            <span>código</span>
            <span className="hero__mini-wave" />
            <span>música</span>
            <span className="hero__mini-wave" />
            <span>ideias</span>
          </div>
        </div>

        <div className="hero__scroll-indicator" aria-hidden="true">
          <span>scroll</span>
          <div className="hero__scroll-mouse">
            <span />
          </div>
        </div>
      </div>
    </section>
  );
}
