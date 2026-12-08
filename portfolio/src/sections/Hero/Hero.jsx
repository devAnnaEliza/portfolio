import { HiOutlineSparkles } from "react-icons/hi";

import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__record" aria-hidden="true">
        <div className="hero__record-surface" />
        <svg className="hero__record-label" viewBox="0 0 200 200">
          <defs>
            <path
              id="hero-record-label-ring"
              d="M 100,23 a 77,77 0 1,1 0,154 a 77,77 0 1,1 0,-154"
            />
          </defs>
          <circle className="hero__record-paper" cx="100" cy="100" r="99" />
          <text>
            <textPath href="#hero-record-label-ring" textLength="480" lengthAdjust="spacing">
              · FULL STACK DEVELOPER ·· FULL STACK DEVELOPER ·
            </textPath>
          </text>
          <circle className="hero__record-ring" cx="100" cy="100" r="11" />
          <circle className="hero__record-hole" cx="100" cy="100" r="6.5" />
        </svg>
      </div>

      <div className="container hero__layout">
        <div className="hero__content">
          <p className="hero__meta">
            <span>disponível para novos projetos</span>
            <HiOutlineSparkles aria-hidden="true" />
          </p>
          <div className="hero__heading">
            <p className="hero__now">desenvolvedora full stack</p>

            <h1 className="hero__title">
              <span><span aria-hidden="true">Anna Eliza</span>.</span>{" "}
            </h1>

            <p className="hero__signature">
              código <span aria-hidden="true">·</span> música{" "}
              <span aria-hidden="true">·</span> ideias
            </p>
          </div>

          <div className="hero__actions">
            <a className="hero__primary-link" href="#projects">
              conheça meus projetos
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
