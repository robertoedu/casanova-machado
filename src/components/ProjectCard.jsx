import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  const { slug, title, category, year, cover, short } = project;

  return (
    <Link to={`/projetos/${slug}`} className="project-card">
      <div className="project-card__image-wrap">
        <img src={cover} alt={title} loading="lazy" />
      </div>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="project-card__category">{category}</span>
          <span className="project-card__year">{year}</span>
        </div>

        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__short">{short}</p>

        <span className="project-card__link-label">Ver projeto &rarr;</span>
      </div>
    </Link>
  );
}
