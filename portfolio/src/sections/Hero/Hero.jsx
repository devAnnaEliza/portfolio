import './Hero.css'

import FrequencyMesh from '../../components/visual/FrequencyMesh/FrequencyMesh'
import SoundLine from '../../components/SoundLine/SoundLine'

export default function Hero() {
  return (
    <section className="hero section" id="hero">
      <FrequencyMesh variant="hero" />

      <div className="container hero__inner hero__intro">
        <span className="hero__kicker">Full Stack Developer</span>

        <h1 className="hero__title">
          Anna Eliza <br /> de Almeida Silva
        </h1>

        <p className="hero__subtitle">
          Construindo aplicações com estrutura, clareza e identidade.
        </p>

        <SoundLine className="hero__sound-line"/>
      </div>
    </section>
  )
}