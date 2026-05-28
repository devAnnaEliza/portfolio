import { useState } from "react";

import "./About.css";

const developerTracks = [
  "desenvolvimento full stack",
  "interfaces editoriais",
  "direção visual",
  "sistemas de UI",
  "arquitetura limpa",
];

const personalTracks = [
  "música como referência",
  "estética cinematográfica",
  "experimentação criativa",
  "ideias de madrugada",
  "narrativa visual",
];

export default function About() {
  const [flipCount, setFlipCount] = useState(0);

  return (
    <section className="about section" id="about">
      <div className="container about__layout">
        <div className="about__content">
          <span className="about__label">sobre</span>

          <h2 className="about__title">
            desenvolvedora
            <span> & ouvinte.</span>
          </h2>

          <div className="about__text">
            <p>
              Gosto de transformar sistemas e interfaces em experiências com
              identidade visual forte, composição editorial e atmosfera.
              Minha principal referência vem da música. Acredito que um projeto de software
              pode ser tão expressivo quanto um álbum bem produzido.
            </p>
          </div>
        </div>

        <button
          className="about__vinyl"
          style={{ "--flip-rotation": `${flipCount * 180}deg` }}
          type="button"
          onClick={() => setFlipCount((current) => current + 1)}
          aria-label="Virar disco"
        >
          <div className="about__vinyl-inner">
            <div className="about__vinyl-face about__vinyl-face--front">
              <div className="about__vinyl-disc">
                <div className="about__vinyl-center" />
              </div>

              <div className="about__vinyl-content">
                <div className="about__vinyl-header">
                  <span>lado a</span>
                  <span>faixas técnicas</span>
                </div>

                <ol className="about__track-list">
                  {developerTracks.map((track, index) => (
                    <li key={track} className="about__track">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <strong>{track}</strong>
                    </li>
                  ))}
                </ol>

                <span className="about__flip-hint">clique para virar</span>
              </div>
            </div>

            <div className="about__vinyl-face about__vinyl-face--back">
              <div className="about__vinyl-disc">
                <div className="about__vinyl-center" />
              </div>

              <div className="about__vinyl-content">
                <div className="about__vinyl-header">
                  <span>lado b</span>
                  <span>faixas pessoais</span>
                </div>

                <ol className="about__track-list">
                  {personalTracks.map((track, index) => (
                    <li key={track} className="about__track">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <strong>{track}</strong>
                    </li>
                  ))}
                </ol>

                <span className="about__flip-hint">clique para virar</span>
              </div>
            </div>
          </div>
        </button>
      </div>
    </section>
  );
}