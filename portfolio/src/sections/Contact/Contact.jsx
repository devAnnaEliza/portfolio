import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

import "./Contact.css";

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="container contact__layout">
        <p className="contact__title">vamos construir algo juntos?</p>

        <nav className="contact__links" aria-label="Links de contato">
          <a
            className="contact__link"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=annaelizadev@gmail.com&su=Contato%20via%20Portf%C3%B3lio%20-%20Anna%20Eliza&body=Ol%C3%A1%20Anna%2C%20gostaria%20de%20conversar%20sobre%20uma%20oportunidade..."
            target="_blank"
            rel="noreferrer"
            aria-label="Enviar email"
          >
            <MdEmail />
          </a>

          <a
            className="contact__link"
            href="https://linkedin.com/in/annaelizadev"
            target="_blank"
            rel="noreferrer"
            aria-label="Abrir LinkedIn"
          >
            <FaLinkedinIn />
          </a>

          <a
            className="contact__link"
            href="https://github.com/devAnnaEliza"
            target="_blank"
            rel="noreferrer"
            aria-label="Abrir GitHub"
          >
            <FaGithub />
          </a>
        </nav>

        <div className="contact__meta">
          <span>© 2026 anna eliza</span>
          <span>código + música + ideias</span>
          <span>portfólio</span>
        </div>
      </div>
    </footer>
  );
}
