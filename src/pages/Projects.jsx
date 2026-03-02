import { useState, useMemo } from "react";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

/* Coleta categorias únicas */
const allCategories = ["Todos", ...new Set(projects.map((p) => p.category))];

export default function Projects() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesSearch = p.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory =
        activeCategory === "Todos" || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">Projetos</h1>
          <p className="page-subtitle">
            {projects.length} projeto{projects.length !== 1 ? "s" : ""} no
            portfólio
          </p>
        </div>
      </div>

      <div className="container">
        {/* Filtros */}
        <div className="projects-filters">
          <input
            type="search"
            className="search-input"
            placeholder="Buscar projeto..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Buscar projeto"
          />

          <div className="filter-buttons">
            {allCategories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn${activeCategory === cat ? " active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Lista */}
        <div className="projects-list">
          {filtered.length > 0 ? (
            filtered.map((p) => <ProjectCard key={p.slug} project={p} />)
          ) : (
            <div className="no-results">
              <p>Nenhum projeto encontrado para &ldquo;{search}&rdquo;.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
