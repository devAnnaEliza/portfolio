import './ProjectTrack.css'

export default function ProjectTrack({
  project,
  isActive,
  onSelect,
}) {
  return (
    <button
      className={`project-track ${isActive ? 'is-active' : ''}`}
      type="button"
      onClick={onSelect}
      aria-expanded={isActive}
    >
      <span className="project-track__number">
        {project.number}
      </span>

      <span className="project-track__play" aria-hidden="true">
        ▶
      </span>

      <span className="project-track__content">
        <span className="project-track__title">
          {project.title}
        </span>

        <span className="project-track__type">
          {project.type}
        </span>
      </span>

      <span className="project-track__stack">
        {project.stack.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </span>

      <span className="project-track__duration">
        {project.duration}
      </span>

      <span className="project-track__wave" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </span>

      <span className="project-track__menu" aria-hidden="true">
        ⋮
      </span>
    </button>
  )
}