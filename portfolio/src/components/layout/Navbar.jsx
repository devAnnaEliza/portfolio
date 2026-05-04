import { socialLinks } from '../../data/socialLinks'

const navLinks = [
  { label: 'Skills', href: '#skills' },
  { label: 'Projetos', href: '#projects' },
  { label: 'Sobre', href: '#about' },
  { label: 'Contato', href: '#contact' },
]

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <a className="navbar__brand" href="#hero" aria-label="Voltar ao início">
          Anna Eliza
        </a>

        <nav className="navbar__nav" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <a className="navbar__link" href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          {socialLinks.map((link) => (
            <a
              className="navbar__icon-link"
              href={link.href}
              key={link.id}
              target={link.id === 'email' ? undefined : '_blank'}
              rel={link.id === 'email' ? undefined : 'noreferrer'}
              aria-label={link.label}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}