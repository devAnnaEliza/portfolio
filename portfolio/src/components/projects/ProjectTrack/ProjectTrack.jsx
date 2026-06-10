import { FaGithub } from "react-icons/fa";
import { BsPlayCircle, BsPlayCircleFill } from "react-icons/bs";
import { FiExternalLink } from "react-icons/fi";

import "./ProjectTrack.css";

export default function ProjectTrack({ project, isActive, onClick }) {
  const hasImage = Boolean(project.image?.src);
  const hasDemo = project.demoUrl && project.demoUrl !== "#";
  const hasGithub = Boolean(project.githubUrl);

  return (
    <article
      className={`project-track ${isActive ? "is-active" : ""} ${
        hasDemo ? "has-demo" : "has-single-link"
      }`}
    >
      <button
        className="project-track__summary"
        type="button"
        onClick={onClick}
      >
        <span className="project-track__number">{project.number}</span>

        <span className="project-track__play" aria-hidden="true">
          {isActive ? <BsPlayCircleFill /> : <BsPlayCircle />}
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

        <span className="project-track__waveform" aria-hidden="true">
          {Array.from({ length: 28 }).map((_, index) => (
            <span key={index} />
          ))}
        </span>

        <span className="project-track__links">
          {hasGithub && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Abrir GitHub do projeto ${project.title}`}
              onClick={(event) => event.stopPropagation()}
            >
              <FaGithub />
            </a>
          )}

          {hasDemo && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Abrir demo do projeto ${project.title}`}
              onClick={(event) => event.stopPropagation()}
            >
              <FiExternalLink />
            </a>
          )}
        </span>
      </button>

      {isActive && (
        <div
          className={`project-track__details ${
            hasImage ? "has-media" : "has-no-media"
          }`}
        >
          {hasImage ? (
            <div className="project-track__media">
              <img src={project.image.src} alt={project.image.alt} />
            </div>
          ) : (
            <div className="project-track__editorial-card">
              <span className="project-track__editorial-number">
                {project.number}
              </span>

              <span className="project-track__editorial-title">
                {project.title}
              </span>

              <span className="project-track__editorial-type">
                {project.type}
              </span>
            </div>
          )}

          <div className="project-track__details-content">
            <span className="project-track__eyebrow">
              now playing / {project.year}
            </span>

            <p className="project-track__description">{project.description}</p>

            <div className="project-track__details-meta">
              {project.stack.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <div className="project-track__details-links">
              {hasGithub && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              )}

              {hasDemo && (
                <a href={project.demoUrl} target="_blank" rel="noreferrer">
                  Demo
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
