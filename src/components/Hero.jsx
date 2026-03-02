import { Link } from "react-router-dom";
import { WHATSAPP_URL } from "../data/constants";

const stats = [
  { number: "30+", label: "Projetos entregues" },
  { number: "5", label: "Anos de atuação" },
  { number: "Arq+Eng", label: "No mesmo time" },
  { number: "RS · SC", label: "Estados atendidos" },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__inner">
          <p className="hero__eyebrow">Casanova Machado — Porto Alegre, RS</p>

          <h1 className="hero__title">
            Projetos de Arquitetura e Engenharia com estética contemporânea e
            execução viável
          </h1>

          <p className="hero__subtitle">
            Do conceito até a execução — com viabilidade técnica, rigor de
            projeto e resultado estético que dura.
          </p>

          <div className="hero__actions">
            <Link to="/projetos" className="btn btn-outline-white btn-lg">
              Ver projetos
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              Solicitar orçamento
            </a>
          </div>

          {/* Stats bar */}
          <div className="hero__stats">
            {stats.map((s, i) => (
              <>
                <div className="hero__stat-item" key={s.label}>
                  <span className="hero__stat-number">{s.number}</span>
                  <span className="hero__stat-label">{s.label}</span>
                </div>
                {i < stats.length - 1 && (
                  <div className="hero__stat-divider" key={`d${i}`} />
                )}
              </>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
