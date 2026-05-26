import './NowPlaying.css'

export default function NowPlaying({ project }) {
  return (
    <aside className="now-playing" aria-label="Projeto em destaque">
      <div className="now-playing__header">
        <span>tocando agora</span>
        <span>{project.number}</span>
      </div>

      <h3 className="now-playing__title">
        {project.title}
      </h3>

      <p className="now-playing__description">
        {project.description}
      </p>

      <ul className="now-playing__stack" aria-label="Tecnologias">
        {project.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="now-playing__equalizer" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
    </aside>
  )
}