// ============================================================
// ManifestoSection — seção editorial escura, texto em blocos
// ============================================================
import { Box, Container, Typography, Stack } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import PrimaryButton from "../ui/PrimaryButton";
import { WHATSAPP_URL } from "../../constants";

const BLOCKS = [
  "Acreditamos que arquitetura não é luxo — é planejamento.",
  "Cada projeto começa com uma pergunta simples: o que esta obra precisa ser para quem vai viver ou trabalhar nela?",
  "Quando arquitetura e engenharia conversam desde o início, o resultado é mais coerente, mais viável e mais duradouro.",
  "Não entregamos só desenhos. Entregamos clareza.",
];

const FRASE_FINAL = "Projetar bem é o menor custo de uma obra bem feita.";

export default function ManifestoSection() {
  return (
    <Box
      id="manifesto"
      component="section"
      sx={{
        bgcolor: "primary.main",
        py: { xs: 9, md: 13 },
        position: "relative",
        overflow: "hidden",
        /* grade decorativa sutil */
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          pointerEvents: "none",
        },
      }}
    >
      <Container sx={{ position: "relative", zIndex: 1, maxWidth: "md" }}>
        {/* Eyebrow */}
        <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 5 }}>
          <Box
            sx={{
              width: 22,
              height: 2,
              bgcolor: "secondary.light",
              flexShrink: 0,
            }}
          />
          <Typography
            variant="subtitle1"
            sx={{ color: "rgba(255,255,255,0.38)" }}
          >
            Manifesto
          </Typography>
        </Stack>

        {/* Blocos de texto */}
        <Box sx={{ mb: 6 }}>
          {BLOCKS.map((b, i) => (
            <Typography
              key={i}
              variant="body1"
              sx={{
                color:
                  i === 0 ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.52)",
                fontSize:
                  i === 0
                    ? { xs: "1.25rem", md: "1.5rem" }
                    : { xs: "1rem", md: "1.1rem" },
                fontFamily:
                  i === 0 ? '"Playfair Display", serif' : '"Inter", sans-serif',
                fontWeight: i === 0 ? 700 : 400,
                lineHeight: 1.7,
                mb: i < BLOCKS.length - 1 ? { xs: 2.5, md: 3 } : 0,
              }}
            >
              {b}
            </Typography>
          ))}
        </Box>

        {/* Linha separadora */}
        <Box
          sx={{
            width: 60,
            height: 2,
            bgcolor: "secondary.main",
            mb: 5,
          }}
        />

        {/* Frase final */}
        <Typography
          variant="h2"
          sx={{
            color: "#fff",
            fontFamily: '"Playfair Display", serif',
            fontStyle: "italic",
            mb: 5,
            maxWidth: 560,
          }}
        >
          "{FRASE_FINAL}"
        </Typography>

        {/* CTA */}
        <PrimaryButton
          href={WHATSAPP_URL}
          variant="whatsapp"
          size="large"
          startIcon={<WhatsAppIcon />}
          aria-label="Falar com a gente pelo WhatsApp"
        >
          Falar com a gente
        </PrimaryButton>
      </Container>
    </Box>
  );
}
