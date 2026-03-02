import { useParams, Link, Navigate } from "react-router-dom";
import { projects } from "../data/projects";
import ProjectGallery from "../components/ProjectGallery";
import CTA from "../components/CTA";
import { WHATSAPP_URL } from "../data/constants";

export default function ProjectDetail() {
  const { slug } = useParams();

  const index = projects.findIndex((p) => p.slug === slug);

  /* Redireciona se slug não existe */
  if (index === -1) {
    return <Navigate to="/projetos" replace />;
  }

  const project = projects[index];
  const prev = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <>
      {/* Voltar */}
      <div className="container detail-back">
        <Link to="/projetos">&larr; Todos os projetos</Link>
      </div>

      {/* Header do projeto */}
      <div className="container">
        <div className="detail-header">
          <div className="detail-meta-row">
            <span className="detail-badge">{project.category}</span>
            <span className="detail-dot">·</span>
            <span className="detail-badge">{project.location}</span>
            <span className="detail-dot">·</span>
            <span className="detail-badge">{project.year}</span>
          </div>

          <h1 className="detail-title">{project.title}</h1>

          <div className="detail-stats">
            <div className="detail-stat">
              <span className="detail-stat__label">Área</span>
              <span className="detail-stat__value">{project.areaM2} m²</span>
            </div>
            <div className="detail-stat">
              <span className="detail-stat__label">Localização</span>
              <span className="detail-stat__value">{project.location}</span>
            </div>
            <div className="detail-stat">
              <span className="detail-stat__label">Ano</span>
              <span className="detail-stat__value">{project.year}</span>
            </div>
          </div>
        </div>

        {/* Galeria */}
        <ProjectGallery
          cover={project.cover}
          images={project.images}
          title={project.title}
        />

        {/* Descrição + Escopo */}
        <div className="detail-content">
          <div className="detail-description">
            <h2>Sobre o projeto</h2>
            <p>{project.description}</p>
          </div>

          <aside className="detail-sidebar">
            <h3>Escopo do trabalho</h3>
            <ul className="scope-list">
              {project.scope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div style={{ marginTop: "2rem" }}>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                style={{ width: "100%", justifyContent: "center" }}
              >
                Quero um projeto assim
              </a>
            </div>
          </aside>
        </div>

        {/* Navegação prev / next */}
        <div className="detail-nav">
          {prev ? (
            <Link
              to={`/projetos/${prev.slug}`}
              className="detail-nav__btn prev"
            >
              <span style={{ flexShrink: 0 }}>&larr;</span>
              <span>
                <span className="detail-nav__label">Anterior</span>
                <span className="detail-nav__title">{prev.title}</span>
              </span>
            </Link>
          ) : (
            <span />
          )}

          {next && (
            <Link
              to={`/projetos/${next.slug}`}
              className="detail-nav__btn next"
            >
              <span>
                <span className="detail-nav__label">Próximo</span>
                <span className="detail-nav__title">{next.title}</span>
              </span>
              <span style={{ flexShrink: 0 }}>&rarr;</span>
            </Link>
          )}
        </div>
      </div>

      {/* CTA */}
      <CTA
        title="Gostou do projeto?"
        subtitle="Entre em contato pelo WhatsApp e vamos conversar sobre as suas ideias."
      />
    </>
  );
}
