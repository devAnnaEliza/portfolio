import "./Contact.css";

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 6h16v12H4V6Z" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.5 9.5V18" />
      <path d="M6.5 6.5v.01" />
      <path d="M11 18v-8.5" />
      <path d="M11 13c0-2 1.2-3.5 3.2-3.5S18 10.9 18 13.4V18" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3.5a8.5 8.5 0 0 0-2.7 16.56c.42.08.57-.18.57-.4v-1.5c-2.32.5-2.8-1-2.8-1-.38-.98-.94-1.24-.94-1.24-.77-.52.06-.51.06-.51.85.06 1.3.88 1.3.88.76 1.3 2 0.92 2.48.7.08-.55.3-.92.54-1.13-1.85-.21-3.8-.93-3.8-4.12 0-.91.33-1.66.87-2.24-.09-.21-.38-1.07.08-2.22 0 0 .72-.23 2.33.86A8 8 0 0 1 12 7.85c.72 0 1.45.1 2.12.29 1.61-1.09 2.32-.86 2.32-.86.46 1.15.17 2.01.08 2.22.55.58.87 1.33.87 2.24 0 3.2-1.95 3.9-3.8 4.11.31.27.58.78.58 1.58v2.23c0 .22.15.49.58.4A8.5 8.5 0 0 0 12 3.5Z" />
    </svg>
  );
}

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="container contact__layout">
        <p className="contact__title">vamos criar algo juntos?</p>

        <nav className="contact__links" aria-label="Links de contato">
          <a
            className="contact__link"
            href="mailto:annaelizadev@gmail.com"
            aria-label="Enviar email"
          >
            <MailIcon />
          </a>

          <a
            className="contact__link"
            href="https://linkedin.com/in/annaelizadev"
            target="_blank"
            rel="noreferrer"
            aria-label="Abrir LinkedIn"
          >
            <LinkedinIcon />
          </a>

          <a
            className="contact__link"
            href="https://github.com/devAnnaEliza"
            target="_blank"
            rel="noreferrer"
            aria-label="Abrir GitHub"
          >
            <GithubIcon />
          </a>
        </nav>

        <div className="contact__meta">
          <span>© 2026 anna eliza</span>
          <span>design + código + música</span>
          <span>portfólio</span>
        </div>
      </div>
    </footer>
  );
}