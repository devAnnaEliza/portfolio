import { socialLinks } from '../../data/socialLinks'
import { useActiveSection } from '../../hooks/useActiveSection'

const navLinks = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projetos', href: '#projects' },
  { id: 'about', label: 'Sobre', href: '#about' },
  { id: 'contact', label: 'Contato', href: '#contact' },
]

export default function Navbar() {
  const activeSection = useActiveSection(navLinks.map((link) => link.id))

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <a className="navbar__brand" href="#hero" aria-label="Voltar ao início">
          Anna Eliza
        </a>

        <nav className="navbar__nav" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <a
              className={`navbar__link ${
                activeSection === link.id ? 'is-active' : ''
              }`}
              href={link.href}
              key={link.id}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          {socialLinks.map((link) => (
            <a
              className="navbar__icon-link"
              href={link.href}
              key={`social-${link.id}`}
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