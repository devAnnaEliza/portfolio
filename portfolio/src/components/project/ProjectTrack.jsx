import { trackEvent } from '../../services/analyticsService'

export default function ProjectTrack({ project, onSelect, className }) {
  function handleProjectClick() {
    trackEvent('project_open', {
      projectId: project.id,
      projectTitle: project.title,
    })

    onSelect(project)
  }

  return (
    <article className={`project-track ${className}`} onClick={handleProjectClick}>
      <span className="project-track__number">{project.number}</span>

      <div className="project-track__media">
        <img src={project.thumbnail} alt="" />
      </div>

      <div className="project-track__content">
        <h3 className="project-track__title">{project.title}</h3>
        <p className="project-track__stack">{project.stack.join(' · ')}</p>
      </div>

      <div className="project-track__actions" onClick={(event) => event.stopPropagation()}>
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Abrir GitHub do projeto ${project.title}`}
            onClick={() => trackEvent('project_github_click', { projectId: project.id })}
          >
            GitHub
          </a>
        )}

        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Abrir demo do projeto ${project.title}`}
            onClick={() => trackEvent('project_demo_click', { projectId: project.id })}
          >
            Demo
          </a>
        )}
      </div>
    </article>
  )
}