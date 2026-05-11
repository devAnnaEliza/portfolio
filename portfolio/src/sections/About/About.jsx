import { useState } from 'react'
import './About.css'
import { timeline } from '../../data/timeline'
import { useScrollReveal } from '../../hooks/useScrollReveal'

export default function About() {
  const [activeTab, setActiveTab] = useState('anna')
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
          <h2 className="section-title about__title">
            <button
              className={`about__title-trigger ${
                activeTab === 'anna' ? 'about__title-trigger--active' : ''
              }`}
              onClick={() => setActiveTab('anna')}
            >
              Anna Eliza
            </button>

            <button
              className={`about__title-trigger ${
                activeTab === 'developer' ? 'about__title-trigger--active' : ''
              }`}
              onClick={() => setActiveTab('developer')}
            >
              Full Stack Developer
            </button>
          </h2>
        </div>

        <div className="about__card">
          <div className="about__card-noise" aria-hidden="true" />

          {activeTab === 'anna' ? (
            <>
              <h3 className="about__card-title">
                Além da programação
              </h3>

              <p className="about__card-text">
                Sou movida por lógica, curiosidade e pela necessidade de entender o que existe 
                por trás das coisas. Não me interessa apenas fazer funcionar — gosto de entender 
                por que funciona. Fora do código, o dia passa por música, bateria, leituras, 
                games e sem negociação — o Vasco. Muitas dessas referências acabam 
                influenciando também minha forma de criar experiências, ritmo visual e interações.
              </p>
            </>
          ) : (
            <>
              <h3 className="about__card-title">
                Processo de desenvolvimento
              </h3>

              <p className="about__card-text">
                Tenho mais prática com interfaces, mas meu objetivo é projetar sistemas 
                completos. Gosto de explorar desde pequenos detalhes de interação até 
                estruturas maiores funcionando de forma consistente. Estou construindo minha 
                carreira com intenção: aprendendo continuamente, testando ideias e evoluindo 
                com consistência. Prefiro compreender profundamente cada etapa do
                desenvolvimento do que buscar atalhos.
              </p>
            </>
          )}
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
      </div>
    </section>
  )
}