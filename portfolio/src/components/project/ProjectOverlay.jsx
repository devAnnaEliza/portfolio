import { useEffect } from 'react'
import { trackEvent } from '../../services/analyticsService'

export default function ProjectOverlay({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth

    const navbar = document.querySelector('.navbar')

    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${scrollbarWidth}px`

    if (navbar) {
      navbar.style.paddingRight = `${scrollbarWidth}px`
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''

      if (navbar) {
        navbar.style.paddingRight = ''
      }

      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

    if (!project) return null

  return (
    <div className="project-overlay" role="dialog" aria-modal="true">
      <div className="project-overlay__backdrop" onClick={onClose} />

      <article className="project-overlay__panel">
        <button
          className="project-overlay__close"
          type="button"
          aria-label="Fechar projeto"
          onClick={onClose}
        >
          ×
        </button>

        <div className="project-overlay__media">
          <img src={project.gallery[0]} alt="" />
        </div>

        <div className="project-overlay__content">
          <span className="project-overlay__status">{project.status}</span>

          <h2 className="project-overlay__title">{project.title}</h2>

          <p className="project-overlay__description">{project.description}</p>

          <ul className="project-overlay__stack">
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="project-overlay__links">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  trackEvent('project_github_click', { projectId: project.id })
                }
              >
                GitHub
              </a>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  trackEvent('project_demo_click', { projectId: project.id })
                }
              >
                Demo
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  )
}