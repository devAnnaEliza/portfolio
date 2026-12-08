import { useState } from "react";

import "./About.css";

const developerTracks = [
  "Curiosidade",
  "Pensamento analítico",
  "Organização",
  "Resolução de problemas",
  "Adaptabilidade"
];

const personalTracks = [
  "Vasco da Gama",
  "Música & Bateria",
  "Praia",
  "Filmes & Séries",
  "Leitura"
];

export default function About() {
  const [isOpen, setIsOpen] = useState(false);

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
              Sempre gostei de transformar ideias em algo real. Foi isso que me
              aproximou da tecnologia, e é o que ainda me motiva a criar. Gosto de entender
              o problema, organizar as peças e acompanhar uma ideia até ela se tornar algo
              que as pessoas possam usar.
            </p>
            <p>
              Música, filmes, séries e livros fazem parte do meu repertório
              tanto quanto o código. Essas referências influenciam como penso o
              design, o ritmo da navegação e os detalhes que dão personalidade
              a uma experiência.
            </p>
            <p>A curiosidade continua sendo meu ponto de partida.</p>
          </div>
        </div>

        <div className="about__vinyl" data-open={isOpen}>
          <div className="about__vinyl-disc" aria-hidden="true" />

          <div className="about__vinyl-sleeve">
            <div className="about__vinyl-face about__vinyl-face--front" aria-hidden={isOpen}>
              <div className="about__vinyl-meta" aria-hidden="true">
                <span>AE-001</span>
                <span>Stereo</span>
              </div>
              <p className="about__vinyl-title">sobre mim.</p>
              <div className="about__vinyl-meta" aria-hidden="true">
                <span>Clique para virar</span>
              </div>
            </div>

            <div className="about__vinyl-face about__vinyl-face--back" id="about-vinyl-tracks" aria-hidden={!isOpen}>
              <div className="about__vinyl-tracks">
                <VinylTracks side="Lado A" label="Faixas técnicas" tracks={developerTracks} />
                <VinylTracks side="Lado B" label="Faixas pessoais" tracks={personalTracks} />
              </div>
              <div className="about__vinyl-meta" aria-hidden="true">
                <span>AE-001 · Stereo</span>
                <span>Clique para virar</span>
              </div>
            </div>
          </div>

          <button
            className="about__vinyl-toggle"
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="about-vinyl-tracks"
            aria-label={isOpen ? "Fechar a capa do vinil" : "Virar a capa e ver as faixas"}
          />
        </div>
      </div>
    </section>
  );
}


function VinylTracks({ side, label, tracks }) {
  return (
    <div>
      <div className="about__vinyl-header">
        <span>{side}</span>
        <h3>{label}</h3>
      </div>
      <ol className="about__track-list" role="list">
        {tracks.map((track, index) => (
          <li key={track} className="about__track">
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <strong>{track}</strong>
          </li>
        ))}
      </ol>
    </div>
  );
}
