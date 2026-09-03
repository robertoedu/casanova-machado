import { Link } from "react-router-dom";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { projects } from "../../data/projects";
import { WHATSAPP_URL } from "../../constants";
import "./FormStructureHome.css";

const SERVICES = [
  {
    title: "Projeto arquitetônico",
    text: "Espaços concebidos a partir da rotina, do terreno e da identidade de quem vai habitá-los.",
    scope: "Estudo preliminar · Anteprojeto · Executivo",
  },
  {
    title: "Projeto estrutural",
    text: "Soluções dimensionadas junto da arquitetura para preservar intenção, segurança e orçamento.",
    scope: "Concreto · Estruturas · Compatibilização",
  },
  {
    title: "Interiores e reformas",
    text: "Materialidade, iluminação e mobiliário resolvidos com o mesmo rigor aplicado à edificação.",
    scope: "Interiores · Detalhamento · Reforma",
  },
  {
    title: "Acompanhamento de obra",
    text: "Presença técnica para que aquilo que foi pensado seja executado com fidelidade no canteiro.",
    scope: "Fiscalização · Suporte · Qualidade",
  },
];

const STEPS = [
  ["01", "Escuta", "Programa, orçamento e expectativas antes da primeira linha."],
  ["02", "Conceito", "Forma, implantação e experiência espacial ganham direção."],
  ["03", "Estrutura", "A solução técnica confirma a viabilidade do que foi imaginado."],
  ["04", "Executivo", "Cada encontro, material e medida é documentado para construir."],
  ["05", "Obra", "Acompanhamos a execução e protegemos a intenção do projeto."],
];

const FEATURED = projects.slice(0, 3);

export default function FormStructureHome() {
  return (
    <main className="fs-home">
      <section className="fs-hero" aria-labelledby="fs-hero-title">
        <div className="fs-hero__copy">
          <div className="fs-kicker"><span>CM</span> Projetos integrados em Porto Alegre</div>
          <h1 id="fs-hero-title">
            Arquitetura e estrutura<br />
            <em>resolvidas no mesmo projeto.</em>
          </h1>
          <p>
            Vanessa desenvolve a implantação, os ambientes e os interiores. Xande
            dimensiona a estrutura e acompanha a viabilidade técnica desde o início.
          </p>
          <div className="fs-actions">
            <Link to="/projetos" className="fs-button fs-button--bronze">
              Conhecer projetos <ArrowOutwardIcon />
            </Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="fs-text-link">
              Conversar sobre meu projeto <span>↗</span>
            </a>
          </div>
          <div className="fs-hero__facts" aria-label="Informações do escritório">
            <span>Porto Alegre</span>
            <span>Atendimento RS · SC</span>
            <span>Residencial · Comercial</span>
          </div>
        </div>

        <figure className="fs-hero__visual">
          <img
            src="/images/forma-estrutura-casa.png"
            alt="Casa implantada em terreno inclinado em Porto Alegre"
          />
          <figcaption>
            <span>Casa no Lote em Declive / Porto Alegre</span>
            <span>Visualização do projeto</span>
          </figcaption>
          <i className="fs-corner fs-corner--tl" aria-hidden="true" />
          <i className="fs-corner fs-corner--br" aria-hidden="true" />
        </figure>

      </section>

      <section className="fs-duality" id="servicos" aria-labelledby="fs-services-title">
        <header className="fs-duality__intro">
          <div className="fs-section-number">01 — Serviços</div>
          <h2 id="fs-services-title">Layout e estrutura são definidos juntos.</h2>
          <p>
            Uma abertura maior interfere na estrutura. A posição de um pilar interfere
            na planta. Por isso as duas disciplinas são compatibilizadas antes da obra.
          </p>
          <div className="fs-equation" aria-label="Planta e estrutura são desenvolvidas desde o início">
            <span>PLANTA</span><b>↔</b><span>ESTRUTURA</span><strong>DESDE O INÍCIO</strong>
          </div>
        </header>

        <div className="fs-service-list">
          {SERVICES.map((service) => (
            <article key={service.title} className="fs-service-row">
              <div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
              <small>{service.scope}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="fs-projects" aria-labelledby="fs-projects-title">
        <header className="fs-projects__header">
          <div className="fs-section-number">02 — Projetos</div>
          <h2 id="fs-projects-title">Situações que o projeto precisou resolver.</h2>
          <Link to="/projetos" className="fs-text-link fs-text-link--dark">
            Ver portfólio completo <span>↗</span>
          </Link>
        </header>

        <div className="fs-project-list">
          {FEATURED.map((project) => (
            <Link
              key={project.slug}
              to={`/projetos/${project.slug}`}
              className="fs-project-row"
            >
              <img
                className="fs-project-row__image"
                src={project.cover}
                alt=""
                loading="lazy"
              />
              <div className="fs-project-row__name">
                <small>{project.category}</small>
                <h3>{project.title}</h3>
              </div>
              <p>{project.short}</p>
              <div className="fs-project-row__meta">
                <span>{project.location}</span>
                <strong>{project.areaM2} m²</strong>
              </div>
              <ArrowOutwardIcon />
            </Link>
          ))}
        </div>
      </section>

      <section className="fs-process" id="processo" aria-labelledby="fs-process-title">
        <div className="fs-process__statement">
          <div className="fs-section-number fs-section-number--light">03 — Processo</div>
          <h2 id="fs-process-title">O que acontece antes do canteiro.</h2>
          <p>
            Cada etapa fecha decisões específicas para reduzir dúvidas, alterações e
            improvisos durante a execução.
          </p>
        </div>

        <ol className="fs-process__line">
          {STEPS.map(([number, title, text]) => (
            <li key={number}>
              <span>{number}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="fs-team" id="quem-somos" aria-labelledby="fs-team-title">
        <div className="fs-section-number">04 — Quem projeta</div>
        <h2 id="fs-team-title">Quem decide o quê no projeto.</h2>

        <div className="fs-team__pair">
          <article className="fs-person fs-person--architecture">
            <h3>Vanessa</h3>
            <p className="fs-person__role">Arquiteta e Urbanista</p>
            <p>Conduz programa de necessidades, implantação, layout, fachadas, interiores, materiais e apresentação em 3D.</p>
          </article>
          <div className="fs-team__plus" aria-hidden="true">+</div>
          <article className="fs-person fs-person--structure">
            <h3>Xande</h3>
            <p className="fs-person__role">Engenheiro Civil</p>
            <p>Define o sistema estrutural, dimensiona os elementos, compatibiliza interferências e presta suporte técnico à execução.</p>
          </article>
        </div>
      </section>

      <section className="fs-testimony" aria-label="Depoimento de cliente">
        <div className="fs-testimony__mark">“</div>
        <blockquote>
          Ter arquitetura e engenharia no mesmo time fez toda a diferença.
          Economizamos tempo, dinheiro e dor de cabeça.
        </blockquote>
        <p>Pedro Carvalho <span>Escritório corporativo · Caxias do Sul</span></p>
      </section>

      <section className="fs-contact" id="contato" aria-labelledby="fs-contact-title">
        <div>
          <div className="fs-section-number fs-section-number--light">05 — Contato</div>
          <h2 id="fs-contact-title">Vamos entender seu terreno, seu espaço e seu orçamento.</h2>
        </div>
        <div className="fs-contact__action">
          <p>Conte para a Vanessa e o Xande. A primeira conversa é sem compromisso.</p>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="fs-button fs-button--light">
            <WhatsAppIcon /> Iniciar conversa
          </a>
        </div>
      </section>
    </main>
  );
}
