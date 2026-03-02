import { WHATSAPP_URL } from "../data/constants";

export default function CTA({
  title = "Vamos tirar seu projeto do papel?",
  subtitle = "Fale com a Vanessa e o Xande pelo WhatsApp e receba uma proposta personalizada.",
  quote = "“Arquitetura é a arte de resolver problemas com beleza.”",
}) {
  return (
    <section className="cta">
      <div className="container">
        {quote && <p className="cta__quote">{quote}</p>}
        <h2 className="cta__title">{title}</h2>
        <p className="cta__subtitle">{subtitle}</p>
        <div className="cta__actions">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-lg"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
