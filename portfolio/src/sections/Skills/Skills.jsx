import './Skills.css'

const skillCollections = [
  {
    category: 'Hard Skills',
    title: 'Frontend Collection',
    tracks: [
      'React',
      'JavaScript',
      'Vite',
      'CSS',
      'Responsive Design',
    ],
  },
  {
    category: 'Hard Skills',
    title: 'Backend Collection',
    tracks: [
      'FastAPI',
      'Node.js',
      'PostgreSQL',
      'REST APIs',
      'Authentication',
    ],
  },
  {
    category: 'Soft Skills',
    title: 'Human Side EP',
    tracks: [
      'Comunicação',
      'Organização',
      'Criatividade',
      'Pensamento Sistêmico',
      'Adaptabilidade',
    ],
  },
]

export default function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="container skills__layout">
        <aside className="skills__rail" aria-hidden="true">
          <span className="skills__rail-text">
            developer · systems thinker
          </span>
        </aside>

        <div className="skills__content">
          <div className="skills__intro">
            <span className="skills__label">collections</span>

            <h2 className="skills__title">
              conhecimento organizado
              <span>como pequenas faixas</span>
            </h2>
          </div>

          <div className="skills__grid">
            {skillCollections.map((collection) => (
              <article
                key={collection.title}
                className="skills__album"
              >
                <div className="skills__album-top">
                  <span className="skills__album-category">
                    {collection.category}
                  </span>

                  <span className="skills__album-volume">
                    side a
                  </span>
                </div>

                <h3 className="skills__album-title">
                  {collection.title}
                </h3>

                <ol className="skills__tracks">
                  {collection.tracks.map((track, index) => (
                    <li
                      key={track}
                      className="skills__track"
                    >
                      <span className="skills__track-number">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <span className="skills__track-name">
                        {track}
                      </span>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}