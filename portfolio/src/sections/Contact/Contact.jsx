import './Contact.css'
import SoundLine from '../../components/SoundLine/SoundLine'
import { socialLinks } from '../../data/socialLinks'
import { trackEvent } from '../../services/analyticsService'
import { useScrollReveal } from '../../hooks/useScrollReveal'

export default function Contact() {
  const {
    revealRef,
    revealClassName,
  } = useScrollReveal({ once: false })

  function handleClick(linkId) {
    trackEvent('contact_click', { type: linkId })
  }

  return (
    <section
      ref={revealRef}
      className="contact section"
      id="contact"
    >
      <div className={`container contact__inner reveal ${revealClassName}`}>
        <div className={`contact__header reveal-soft ${revealClassName}`}>
          <span className="section-kicker">Contato</span>
          <h2 className="section-title">Contato</h2>
        </div>

        <p className={`contact__text reveal-soft ${revealClassName}`}>
          Aberta a novas oportunidades e projetos. Vamos conversar.
        </p>

        <div className={`contact__links stagger-group ${revealClassName}`}>
          {socialLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              target={link.id === 'email' ? undefined : '_blank'}
              rel={link.id === 'email' ? undefined : 'noreferrer'}
              className="contact__link stagger-item"
              onClick={() => handleClick(link.id)}
            >
              {link.label}
            </a>
          ))}
        </div>

        <SoundLine variant="contact" className="contact__sound-line" />
        
      </div>
    </section>
  )
}