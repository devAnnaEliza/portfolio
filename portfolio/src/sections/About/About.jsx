import './About.css'

const developerTracks = [
  'Full Stack Development',
  'Clean Code',
  'Interface Design',
  'System Thinking',
  'Performance',
]

const personalTracks = [
  { symbol: '♪', label: 'música & bateria' },
  { symbol: '◎', label: 'leitura & escrita' },
  { symbol: '▶', label: 'filmes & séries' },
  { symbol: '◈', label: 'true crime' },
  { symbol: '◉', label: 'games' },
  { symbol: '〜', label: 'praia' },
  { symbol: '⬡', label: 'Vasco da Gama', highlight: true },
]

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container about__layout">
        <div className="about__content">
          <span className="about__label">about me</span>

          <h2 className="about__title">
            entre lógica,
            <span>repertório e criação</span>
          </h2>

          <div className="about__text">
            <p>
              Sou uma pessoa curiosa, observadora e movida por tudo que mistura
              criatividade, lógica e sensibilidade. Gosto de entender como as
              coisas funcionam, mas também de perceber os detalhes que fazem uma
              experiência ser memorável.
            </p>

            <p>
              Meu jeito de criar passa muito pelo que consumo, escuto, assisto,
              leio e observo. Esse repertório pessoal também influencia a forma
              como penso interfaces, projetos e soluções.
            </p>
          </div>
        </div>

        <aside className="about__vinyl" aria-label="Faixas sobre Anna">
          <div className="about__side">
            <div className="about__side-header">
              <span>developer tracks</span>
              <span>side a</span>
            </div>

            <ol className="about__track-list">
              {developerTracks.map((track, index) => (
                <li key={track} className="about__track">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{track}</strong>
                </li>
              ))}
            </ol>
          </div>

          <div className="about__side about__side--personal">
            <div className="about__side-header">
              <span>personal tracks</span>
              <span>side b</span>
            </div>

            <ol className="about__track-list">
              {personalTracks.map((track, index) => (
                <li
                  key={track.label}
                  className={`about__track ${track.highlight ? 'is-highlight' : ''}`}
                >
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <i aria-hidden="true">{track.symbol}</i>
                  <strong>{track.label}</strong>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </section>
  )
}