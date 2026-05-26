import './Navbar.css'

const navigation = [
  {
    label: 'Projects',
    href: '#projects',
  },
  {
    label: 'About',
    href: '#about',
  },
  {
    label: 'Contact',
    href: '#contact',
  },
]

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a className="navbar__brand" href="#hero">
          AE.
        </a>

        <nav className="navbar__nav" aria-label="Primary">
          {navigation.map((item) => (
            <a
              key={item.href}
              className="navbar__link"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}