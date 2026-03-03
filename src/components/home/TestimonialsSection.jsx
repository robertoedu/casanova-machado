// ============================================================
// TestimonialsSection — editorial dark com número grande
// ============================================================
import { Box, Typography, Stack } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import Section from "../ui/Section";
import PrimaryButton from "../ui/PrimaryButton";
import { WHATSAPP_URL } from "../../constants";

const TESTIMONIALS = [
  {
    num: "01",
    quote:
      "A Vanessa e o Xande transformaram uma planta genérica em algo com identidade. Cada detalhe foi pensado, e o projeto saiu do papel exatamente como planejado — sem surpresas na obra.",
    name: "Família Rodrigues",
    context: "Casa contemporânea — Porto Alegre",
  },
  {
    num: "02",
    quote:
      "Ter arquitetura e engenharia no mesmo time fez toda a diferença. Economizamos tempo, dinheiro e dor de cabeça. O resultado superou as expectativas.",
    name: "Pedro Carvalho",
    context: "Escritório corporativo — Caxias do Sul",
  },
];

export default function TestimonialsSection() {
  return (
    <Section label="Depoimentos" title="O que dizem quem construiu com a gente">
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2.5, mb: 5 }}>
        {TESTIMONIALS.map((t) => (
          <Box
            key={t.num}
            sx={{
              flex: { xs: "1 1 100%", md: "1 1 calc(50% - 10px)" },
              bgcolor: "primary.main",
              borderRadius: 4,
              p: { xs: 4, md: 5 },
              position: "relative",
              overflow: "hidden",
              transition: "transform 280ms ease, box-shadow 280ms ease",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: "0 20px 56px rgba(0,0,0,0.25)",
              },
            }}
          >
            {/* Número decorativo grande */}
            <Typography
              sx={{
                position: "absolute",
                top: -10,
                right: 24,
                fontFamily: '"Playfair Display", serif',
                fontSize: "7rem",
                fontWeight: 800,
                color: "rgba(255,255,255,0.04)",
                lineHeight: 1,
                userSelect: "none",
                pointerEvents: "none",
              }}
            >
              {t.num}
            </Typography>

            {/* Linha accent */}
            <Box
              sx={{
                width: 32,
                height: 3,
                bgcolor: "secondary.light",
                borderRadius: 2,
                mb: 3,
              }}
            />

            <Typography
              variant="body1"
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontStyle: "italic",
                color: "rgba(255,255,255,0.88)",
                lineHeight: 1.78,
                fontSize: { xs: "1rem", md: "1.08rem" },
                mb: 4,
              }}
            >
              “{t.quote}”
            </Typography>

            <Stack direction="row" alignItems="center" spacing={1.5}>
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  bgcolor: "secondary.main",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Typography
                  sx={{
                    fontFamily: '"Playfair Display", serif',
                    fontWeight: 700,
                    color: "#fff",
                    fontSize: "0.9rem",
                  }}
                >
                  {t.name[0]}
                </Typography>
              </Box>
              <Box>
                <Typography
                  variant="body2"
                  sx={{ color: "#fff", fontWeight: 600, lineHeight: 1.2 }}
                >
                  {t.name}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: "rgba(255,255,255,0.45)",
                    letterSpacing: "0.03em",
                  }}
                >
                  {t.context}
                </Typography>
              </Box>
            </Stack>
          </Box>
        ))}
      </Box>

      {/* CTA inline */}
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
