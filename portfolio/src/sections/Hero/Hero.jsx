import './Hero.css'

export default function Hero() {
  return (
    <section className="hero section" id="hero">
      <div className="container hero__inner">
        <span className="hero__kicker">Full Stack Developer</span>

        <h1 className="hero__title">
          Anna Eliza <br /> de Almeida Silva
        </h1>

        <p className="hero__subtitle">
          Construindo aplicações com estrutura, clareza e identidade.
        </p>

        <div className="hero__line" />
      </div>
    </section>
  )
}