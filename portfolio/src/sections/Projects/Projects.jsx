import { projects } from "../../data/projects";
import Playlist from "../../components/projects/Playlist/Playlist";

import "./Projects.css";

export default function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="container projects__layout">
        <header className="projects__header">
          <div>
            <span className="projects__label">minha playlist</span>
            <h2 className="projects__title">projetos em destaque</h2>
          </div>

          <p className="projects__hint">clique em uma faixa para expandir +</p>
        </header>

        <div className="projects__stage">
          <Playlist projects={projects} />

          <footer className="projects__footer">
            <a
              href="/projects"
              className="projects__view-all"
              aria-label="Ver playlist completa de projetos"
            >
              Ver playlist completa →
            </a>
          </footer>
        </div>
      </div>
    </section>
  );
}