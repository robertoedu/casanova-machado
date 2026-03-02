import { Link } from "react-router-dom";
import {
  WHATSAPP_URL,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
} from "../data/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <span className="footer__brand-name">Casanova Machado</span>
            <span className="footer__brand-sub">
              Arquitetura &amp; Engenharia
            </span>
          </div>

          <div className="footer__links">
            <Link to="/" className="footer__link">
              Home
            </Link>
            <Link to="/projetos" className="footer__link">
              Projetos
            </Link>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link"
            >
              Instagram {INSTAGRAM_HANDLE}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link"
            >
              WhatsApp
            </a>
          </div>

          <p className="footer__copy">
            &copy; {currentYear} Casanova Machado Arquitetura &amp; Engenharia.
            Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
