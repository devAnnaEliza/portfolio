import './About.css'
import { timeline } from '../../data/timeline'
import { useScrollReveal } from '../../hooks/useScrollReveal'

export default function About() {
  const {
    revealRef,
    revealClassName,
  } = useScrollReveal({ once: false })

  return (
    <section
      ref={revealRef}
      className={`about section reveal ${revealClassName}`}
      id="about"
    >
      <div className="container about__inner">
        <div className={`about__header reveal-soft ${revealClassName}`}>
          <span className="section-kicker">Sobre</span>
          <h2 className="section-title">Minha trajetória</h2>
        </div>

        <div className={`about__timeline stagger-group ${revealClassName}`}>
          <div className="about__line" />

          <div className="about__points">
            {timeline.map((item) => (
              <div className="about__point stagger-item" key={item.year}>
                <span className="about__dot soft-pulse" />

                <div className="about__content">
                  <span className="about__year">{item.year}</span>

                  <span className="about__label">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`about__blocks stagger-group ${revealClassName}`}>
          <article className="about__block stagger-item">
            <h3 className="about__block-title">
              Anna Eliza desenvolvedora
            </h3>

            <p className="about__block-text">
              Sou desenvolvedora Full Stack e gosto de construir aplicações
              que unem estrutura, clareza e experiência. Minha trajetória vem
              sendo formada por projetos reais, estudo contínuo e prática com
              frontend, backend, banco de dados e cloud.
            </p>
          </article>

          <article className="about__block stagger-item">
            <h3 className="about__block-title">
              Anna Eliza além da desenvolvedora
            </h3>

            <p className="about__block-text">
              Fora do código, sou movida por música, arte, observação e
              detalhes. Gosto de perceber ritmos, atmosferas e escolhas visuais
              que mudam a forma como uma experiência é sentida.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}