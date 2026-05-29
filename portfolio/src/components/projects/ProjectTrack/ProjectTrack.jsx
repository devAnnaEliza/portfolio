import { FaGithub } from "react-icons/fa";
import { BsPlayCircleFill } from "react-icons/bs";
import { FiExternalLink } from "react-icons/fi";

import "./ProjectTrack.css";

export default function ProjectTrack({ project, isActive, onClick }) {
  const hasMedia = Boolean(project.media?.src);
  const hasLinks = Boolean(project.demoUrl || project.githubUrl);

  return (
    <article className={`project-track ${isActive ? "is-active" : ""}`}>
      <button className="project-track__summary" type="button" onClick={onClick}>
        <span className="project-track__track">
          <span className="project-track__number">{project.number}</span>

          <span className="project-track__play" aria-hidden="true">
            <BsPlayCircleFill />
          </span>
        </span>

        <span className="project-track__content">
          <span className="project-track__title">{project.title}</span>
          <span className="project-track__type">{project.type}</span>
        </span>

        <span className="project-track__stack" aria-label="Tecnologias">
          {project.stack.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </span>
      </button>

      {isActive && (
        <div className="project-track__details">
          <div className="project-track__details-content">
            <span className="project-track__eyebrow">
              now playing / {project.year}
            </span>

            <p className="project-track__description">{project.description}</p>

            {hasLinks && (
              <div className="project-track__links">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Abrir GitHub do projeto"
                  >
                    <FaGithub />
                  </a>
                )}

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Abrir demo do projeto"
                  >
                    <FiExternalLink />
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="project-track__media">
            {hasMedia && project.media.type === "video" && (
              <video src={project.media.src} autoPlay muted loop playsInline />
            )}

            {hasMedia && project.media.type === "image" && (
              <img src={project.media.src} alt={project.media.alt} />
            )}

            {!hasMedia && <span>media preview</span>}
          </div>
        </div>
      )}
    </article>
  );
}