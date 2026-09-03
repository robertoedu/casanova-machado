import { Link } from "react-router-dom";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { projects } from "../../data/projects";
import { WHATSAPP_URL } from "../../constants";
import "./FormStructureHome.css";

const SERVICES = [
  {
    number: "01",
    title: "Projeto arquitetônico",
    text: "Espaços concebidos a partir da rotina, do terreno e da identidade de quem vai habitá-los.",
    scope: "Estudo preliminar · Anteprojeto · Executivo",
  },
  {
    number: "02",
    title: "Projeto estrutural",
    text: "Soluções dimensionadas junto da arquitetura para preservar intenção, segurança e orçamento.",
    scope: "Concreto · Estruturas · Compatibilização",
  },
  {
    number: "03",
    title: "Interiores e reformas",
    text: "Materialidade, iluminação e mobiliário resolvidos com o mesmo rigor aplicado à edificação.",
    scope: "Interiores · Detalhamento · Reforma",
  },
  {
    number: "04",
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
          <div className="fs-kicker"><span>CM</span> Arquitetura + Engenharia</div>
          <h1 id="fs-hero-title">
            Forma que encanta.<br />
            <em>Estrutura que sustenta.</em>
          </h1>
          <p>
            Projetos integrados desde o primeiro traço para criar espaços bonitos,
            possíveis e duradouros.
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
            alt="Casa em corte mostrando a integração entre seus ambientes"
          />
          <figcaption>
            <span>Residência / leitura espacial</span>
            <span>ARQ — EST</span>
          </figcaption>
          <i className="fs-corner fs-corner--tl" aria-hidden="true" />
          <i className="fs-corner fs-corner--br" aria-hidden="true" />
        </figure>

        <div className="fs-hero__index" aria-hidden="true">
          <span>01</span><i /><span>06</span>
        </div>
      </section>

      <section className="fs-duality" id="servicos" aria-labelledby="fs-services-title">
        <header className="fs-duality__intro">
          <div className="fs-section-number">01 — DISCIPLINAS</div>
          <h2 id="fs-services-title">A arquitetura imagina.<br />A engenharia confirma.</h2>
          <p>
            Quando as duas especialidades trabalham juntas, as decisões deixam de
            competir e passam a construir o mesmo resultado.
          </p>
          <div className="fs-equation" aria-label="Arquitetura somada à engenharia resulta em clareza">
            <span>ARQ</span><b>+</b><span>EST</span><b>=</b><strong>CLAREZA</strong>
          </div>
        </header>

        <div className="fs-service-list">
          {SERVICES.map((service) => (
            <article key={service.number} className="fs-service-row">
              <span className="fs-service-row__number">{service.number}</span>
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
          <div className="fs-section-number">02 — PROJETOS</div>
          <h2 id="fs-projects-title">Cada projeto começa por uma pergunta diferente.</h2>
          <Link to="/projetos" className="fs-text-link fs-text-link--dark">
            Ver portfólio completo <span>↗</span>
          </Link>
        </header>

        <div className="fs-project-list">
          {FEATURED.map((project, index) => (
            <Link
              key={project.slug}
              to={`/projetos/${project.slug}`}
              className="fs-project-row"
            >
              <span className="fs-project-row__index">0{index + 1}</span>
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

      <section className="fs-process" aria-labelledby="fs-process-title">
        <div className="fs-process__statement">
          <div className="fs-section-number fs-section-number--light">03 — MÉTODO</div>
          <h2 id="fs-process-title">Antes da obra,<br />todas as decisões.</h2>
          <p>
            Planejamento não limita a criação. Ele dá à boa ideia condições para
            chegar inteira ao espaço construído.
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
        <div className="fs-section-number">04 — QUEM PROJETA</div>
        <h2 id="fs-team-title">Vanessa desenha a experiência.<br />Xande garante que ela fique de pé.</h2>

        <div className="fs-team__pair">
          <article className="fs-person fs-person--architecture">
            <span>ARQ</span>
            <h3>Vanessa</h3>
            <p className="fs-person__role">Arquiteta e Urbanista</p>
            <p>Concepção estética, funcionalidade, interiores e a forma como cada ambiente será vivido.</p>
          </article>
          <div className="fs-team__plus" aria-hidden="true">+</div>
          <article className="fs-person fs-person--structure">
            <span>EST</span>
            <h3>Xande</h3>
            <p className="fs-person__role">Engenheiro Civil</p>
            <p>Viabilidade estrutural, dimensionamento e decisões que evitam improvisos e retrabalho na obra.</p>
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

      <section className="fs-manifesto" id="manifesto" aria-labelledby="fs-manifesto-title">
        <div className="fs-section-number">05 — MANIFESTO</div>
        <h2 id="fs-manifesto-title">Projetar bem é o menor custo de uma obra bem feita.</h2>
        <p>
          Não entregamos apenas desenhos. Entregamos clareza para decidir,
          segurança para construir e espaços que continuam fazendo sentido com o tempo.
        </p>
      </section>

      <section className="fs-contact" id="contato" aria-labelledby="fs-contact-title">
        <div>
          <div className="fs-section-number fs-section-number--light">06 — PRIMEIRO PASSO</div>
          <h2 id="fs-contact-title">O que o seu espaço precisa ser?</h2>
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
