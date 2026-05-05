import './About.css'
import { getTimeline } from '../../services/timelineService'

export default function About() {
  const timeline = getTimeline()

  return (
    <section className="about section" id="about">
      <div className="container about__inner">
        <div className="about__header">
          <span className="section-kicker">Sobre</span>
          <h2 className="section-title">Sobre</h2>
        </div>

        <p className="about__text">
          Construo soluções com foco em estrutura, clareza e evolução contínua.
          Meu trabalho combina desenvolvimento, organização de sistemas e
          atenção ao detalhe para criar experiências consistentes.
        </p>

        <div className="about__timeline">
          <div className="about__line" />

          <div className="about__points">
            {timeline.map((item) => (
              <div className="about__point" key={item.id}>
                <span className="about__dot soft-pulse" />

                <div className="about__content">
                  <span className="about__year">{item.year}</span>
                  <span className="about__label">{item.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}