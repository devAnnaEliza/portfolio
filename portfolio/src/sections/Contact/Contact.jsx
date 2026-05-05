import './Contact.css'
import { socialLinks } from '../../data/socialLinks'
import { trackEvent } from '../../services/analyticsService'

export default function Contact() {
  function handleClick(linkId) {
    trackEvent('contact_click', { type: linkId })
  }

  return (
    <section className="contact section" id="contact">
      <div className="container contact__inner">
        <div className="contact__header">
          <span className="section-kicker">Contato</span>
          <h2 className="section-title">Contato</h2>
        </div>

        <p className="contact__text">
          Aberta a novas oportunidades e projetos. Vamos conversar.
        </p>

        <div className="contact__links">
          {socialLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              target={link.id === 'email' ? undefined : '_blank'}
              rel={link.id === 'email' ? undefined : 'noreferrer'}
              className="contact__link"
              onClick={() => handleClick(link.id)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}