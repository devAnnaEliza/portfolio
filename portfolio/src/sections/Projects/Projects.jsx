import { useState } from "react";

import { projects } from "../../data/projects";
import Playlist from "../../components/projects/Playlist/Playlist";

import "./Projects.css";

export default function Projects() {
  const [activeProjectId, setActiveProjectId] = useState(null);

  function handleProjectClick(projectId) {
    setActiveProjectId((currentProjectId) =>
      currentProjectId === projectId ? null : projectId,
    );
  }

  return (
    <section className="projects section" id="projects">
      <div className="container projects__layout">
        <header className="projects__header">
          <div>
            <span className="projects__label">selected</span>
            <h2 className="projects__title">projects playlist</h2>
          </div>

          <p className="projects__hint">clique em uma faixa para expandir</p>
        </header>

        <div className="projects__stage">
          <Playlist
            projects={projects}
            activeProjectId={activeProjectId}
            onProjectClick={handleProjectClick}
          />
        </div>
      </div>
    </section>
  );
}
