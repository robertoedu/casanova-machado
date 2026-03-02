// ============================================================
// TestimonialsSection — prova social: depoimentos + CTA WA
// ============================================================
import { Box, Paper, Typography, Stack, Avatar } from "@mui/material";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import Section from "../ui/Section";
import PrimaryButton from "../ui/PrimaryButton";
import { WHATSAPP_URL } from "../../constants";

const TESTIMONIALS = [
  {
    quote:
      "A Vanessa e o Xande transformaram uma planta genérica em algo com identidade. Cada detalhe foi pensado, e o projeto saiu do papel exatamente como planejado — sem surpresas na obra.",
    name: "Família Rodrigues",
    context: "Casa contemporânea — Porto Alegre",
    initials: "R",
  },
  {
    quote:
      "Ter arquitetura e engenharia no mesmo time fez toda a diferença. Economizamos tempo, dinheiro e dor de cabeça. O resultado superou as expectativas.",
    name: "Pedro Carvalho",
    context: "Escritório corporativo — Caxias do Sul",
    initials: "P",
  },
];

function TestimonialCard({ t }) {
  return (
    <Paper
      elevation={0}
      sx={{
        flex: { xs: "1 1 100%", md: "1 1 calc(50% - 12px)" },
        p: { xs: 3, md: 4 },
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        position: "relative",
        transition: "box-shadow 280ms ease, transform 280ms ease",
        "&:hover": {
          boxShadow: "0 16px 40px rgba(0,0,0,0.07)",
          transform: "translateY(-3px)",
        },
      }}
    >
      {/* Aspas decorativas */}
      <FormatQuoteIcon
        sx={{
          fontSize: "3.5rem",
          color: "secondary.main",
          opacity: 0.15,
          position: "absolute",
          top: 16,
          right: 20,
          transform: "scaleX(-1)",
        }}
      />

      <Typography
        variant="body1"
        sx={{
          fontFamily: '"Playfair Display", serif',
          fontStyle: "italic",
          color: "text.primary",
          lineHeight: 1.75,
          mb: 3,
          fontSize: { xs: "1rem", md: "1.05rem" },
          position: "relative",
          zIndex: 1,
        }}
      >
        "{t.quote}"
      </Typography>

      <Stack direction="row" alignItems="center" spacing={1.5}>
        <Avatar
          sx={{
            width: 38,
            height: 38,
            bgcolor: "primary.main",
            fontFamily: '"Playfair Display", serif',
            fontWeight: 700,
            fontSize: "0.95rem",
          }}
        >
          {t.initials}
        </Avatar>
        <Box>
          <Typography variant="h5" sx={{ lineHeight: 1.2 }}>
            {t.name}
          </Typography>
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            {t.context}
          </Typography>
        </Box>
      </Stack>
    </Paper>
  );
}

export default function TestimonialsSection() {
  return (
    <Section
      label="Clientes"
      title="O que dizem quem trabalhou com a gente"
      subtitle="Projetos entregues, clientes que viram o resultado real."
    >
      {/* Cards de depoimentos */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3, mb: 5 }}>
        {TESTIMONIALS.map((t) => (
          <TestimonialCard key={t.name} t={t} />
        ))}
      </Box>

      {/* CTA WhatsApp */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { sm: "center" },
          justifyContent: "space-between",
          gap: 2.5,
          p: { xs: 3, md: 4 },
          borderRadius: 3,
          bgcolor: "background.paper",
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ mb: 0.5 }}>
            Quer conversar sobre seu projeto?
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Resposta em até 1 dia útil. Sem compromisso.
          </Typography>
        </Box>
        <PrimaryButton
          href={WHATSAPP_URL}
          variant="whatsapp"
          size="large"
          startIcon={<WhatsAppIcon />}
          sx={{ flexShrink: 0 }}
        >
          Quero conversar
        </PrimaryButton>
      </Box>
    </Section>
  );
}
