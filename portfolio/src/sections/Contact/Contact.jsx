import './Contact.css'

const contactLinks = [
  {
    label: 'Email',
    icon: '✉',
    href: 'mailto:annaelizadev@gmail.com',
  },
  {
    label: 'GitHub',
    icon: 'GH',
    href: 'https://github.com/devAnnaEliza',
  },
  {
    label: 'LinkedIn',
    icon: 'IN',
    href: 'https://www.linkedin.com/in/annaelizadev/',
  },
]

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="container contact__layout">
        <div className="contact__heading">
          <span className="contact__label">contact</span>

          <h2 className="contact__title">
            vamos criar algo com sentido?
          </h2>
        </div>

        <nav className="contact__links" aria-label="Links de contato">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              className="contact__link"
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              aria-label={link.label}
            >
              <span>{link.icon}</span>
            </a>
          ))}
        </nav>

        <div className="contact__meta">
          <span>Anna Eliza</span>
          <span>Portfolio 2026</span>
        </div>
      </div>
    </footer>
  )
}