import { NavLink, Link } from "react-router-dom";
import { WHATSAPP_URL } from "../data/constants";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container">
        <nav className="navbar__inner">
          <Link to="/" className="navbar__logo">
            Casanova Machado
            <span>Arquitetura &amp; Engenharia</span>
          </Link>

          <div className="navbar__links">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                "navbar__link" + (isActive ? " active" : "")
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/projetos"
              className={({ isActive }) =>
                "navbar__link" + (isActive ? " active" : "")
              }
            >
              Projetos
            </NavLink>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
            >
              WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
