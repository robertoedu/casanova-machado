import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Section from "../components/Section";
import ProjectCard from "../components/ProjectCard";
import CTA from "../components/CTA";
import { projects } from "../data/projects";

const featured = projects.slice(0, 3);

const services = [
  { icon: "🏠", number: "01", title: "Projeto arquitetônico" },
  { icon: "🏗️", number: "02", title: "Projeto estrutural" },
  { icon: "🔨", number: "03", title: "Reformas" },
  { icon: "🛋️", number: "04", title: "Interiores" },
  { icon: "👷", number: "05", title: "Acompanhamento de obra" },
];

const differentials = [
  "Arquitetura + Engenharia no mesmo time",
  "Projetos pensados para execução",
  "Redução de retrabalho na obra",
  "Acompanhamento técnico integrado",
  "Viabilidade técnica desde o conceito",
  "Atendimento personalizado",
];

const processSteps = [
  {
    number: "01",
    title: "Escuta",
    desc: "Mapeamos cada detalhe do seu desejo, orçamento e realidade do terreno ou imóvel.",
  },
  {
    number: "02",
    title: "Concepção",
    desc: "Vanessa desenvolve conceito visual e funcional — com 3D antes de qualquer obra.",
  },
  {
    number: "03",
    title: "Engenharia",
    desc: "Xande valida estrutura e viabilidade técnica, eliminando surpresas na execução.",
  },
  {
    number: "04",
    title: "Entrega",
    desc: "Projeto executivo detalhado e acompanhamento de obra para garantir o resultado.",
  },
];

export default function Home() {
  return (
    <>
      {/* 1. HERO */}
      <Hero />

      {/* 2. SOBRE O ESCRITÓRIO */}
      <Section alt label="Quem somos" title="Quem está por trás dos projetos">
        <p className="about-text">
          Somos um escritório formado por <strong>Vanessa</strong>, arquiteta e
          urbanista, e <strong>Xande</strong>, engenheiro civil. Unimos
          arquitetura e engenharia para desenvolver projetos completos, pensados
          não apenas para estética, mas também para viabilidade técnica e
          execução eficiente.
          <br />
          <br />
          Nossa abordagem integra criatividade, funcionalidade e planejamento,
          garantindo que cada projeto seja bem resolvido desde a concepção até a
          obra.
        </p>

        <div className="people-cards">
          <div className="person-card">
            <div className="person-card__avatar">V</div>
            <p className="person-card__name">Vanessa</p>
            <p className="person-card__role">Arquiteta e Urbanista</p>
            <p className="person-card__bio">
              Concepção, estética, layout e experiência dos espaços. Responsável
              pela identidade visual e funcional de cada projeto.
            </p>
          </div>

          <div className="person-card">
            <div className="person-card__avatar">X</div>
            <p className="person-card__name">Xande</p>
            <p className="person-card__role">Engenheiro Civil</p>
            <p className="person-card__bio">
              Estrutura, viabilidade técnica e suporte para execução. Garante
              que o projeto sai do papel com segurança e dentro do orçamento.
            </p>
          </div>
        </div>
      </Section>

      {/* 3. COMO TRABALHAMOS */}
      <Section
        label="Processo"
        title="Como trabalhamos"
        subtitle="Do primeiro contato à entrega, cada etapa é conduzida com método."
      >
        <div className="process-steps">
          {processSteps.map((s) => (
            <div key={s.number} className="process-step">
              <span className="process-step__number">{s.number}</span>
              <p className="process-step__title">{s.title}</p>
              <p className="process-step__desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 4. SERVIÇOS */}
      <Section
        alt
        label="O que fazemos"
        title="Serviços"
        subtitle="Soluções completas de arquitetura e engenharia para projetos residenciais e comerciais."
      >
        <div className="services-grid">
          {services.map((s) => (
            <div key={s.title} className="service-card">
              <span className="service-card__number">{s.number}</span>
              <div className="service-card__icon">{s.icon}</div>
              <p className="service-card__title">{s.title}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 5. DIFERENCIAIS */}
      <Section
        label="Por que nos escolher"
        title="Diferenciais"
        subtitle="O que faz a diferença quando arquitetura e engenharia trabalham juntas."
      >
        <div className="differentials-list">
          {differentials.map((d) => (
            <div key={d} className="differential-item">
              <div className="differential-item__icon">✓</div>
              <p className="differential-item__text">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 6. PROJETOS EM DESTAQUE */}
      <Section
        alt
        label="Portfólio"
        title="Projetos em destaque"
        subtitle="Alguns dos projetos que desenvolvemos com dedicação e rigor técnico."
      >
        <div className="projects-row">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>

        <div className="section-footer">
          <Link to="/projetos" className="btn btn-outline btn-lg">
            Ver todos os projetos
          </Link>
        </div>
      </Section>

      {/* 7. CTA FINAL */}
      <CTA />
    </>
  );
}
