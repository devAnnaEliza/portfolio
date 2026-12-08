import "./Navbar.css";

const navigation = [
  {
    label: "Skills",
    href: "#skills",
  },
  {
    label: "Projetos",
    href: "#projects",
  },
  {
    label: "Sobre",
    href: "#about",
  },
  {
    label: "Contato",
    href: "#contact",
  },
];

export default function Navbar({ homePrefix = "" }) {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a className="navbar__brand" href={homePrefix + "#hero"}>
          ae.
        </a>

        <nav className="navbar__nav" aria-label="Primary">
          {navigation.map((item) => (
            <a key={item.href} className="navbar__link" href={homePrefix + item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}