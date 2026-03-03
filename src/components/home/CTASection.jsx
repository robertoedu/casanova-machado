// ============================================================
// CTASection — box escuro com overlay + botão WA grande
// ============================================================
import { Box, Container, Typography, Stack } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import PrimaryButton from "../ui/PrimaryButton";
import { WHATSAPP_URL } from "../../constants";

export default function CTASection({
  title = "Pronto para tirar seu projeto do papel?",
  subtitle = "Fale com a Vanessa e o Xande pelo WhatsApp e receba uma proposta para o seu espaço.",
}) {
  return (
    <Box
      id="contato"
      component="section"
      sx={{
        position: "relative",
        minHeight: { xs: 300, md: 380 },
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        /* fundo gradiente escuro com textura */
        background:
          "linear-gradient(135deg, #0B0F14 0%, #0d1a15 60%, #111827 100%)",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 80% 50%, rgba(155,117,64,0.18) 0%, transparent 55%)",
          pointerEvents: "none",
        },
      }}
    >
      <Container sx={{ position: "relative", zIndex: 1, py: { xs: 7, md: 9 } }}>
        <Box sx={{ maxWidth: 640, mx: "auto", textAlign: "center" }}>
          {/* Citação decorativa */}
          <Typography
            variant="body2"
            sx={{
              color: "rgba(255,255,255,0.22)",
              fontStyle: "italic",
              mb: 2.5,
              letterSpacing: "0.02em",
            }}
          >
            "A melhor obra é aquela que o cliente não precisa corrigir depois."
          </Typography>

          <Typography
            variant="h2"
            sx={{
              color: "#fff",
              fontFamily: '"Playfair Display", serif',
              mb: 2,
            }}
          >
            {title}
          </Typography>

          <Typography
            variant="body1"
            sx={{ color: "rgba(255,255,255,0.52)", mb: 4.5 }}
          >
            {subtitle}
          </Typography>

          <Stack
            direction="row"
            justifyContent="center"
            flexWrap="wrap"
            gap={2}
          >
            <PrimaryButton
              href={WHATSAPP_URL}
              variant="whatsapp"
              size="large"
              startIcon={<WhatsAppIcon />}
              aria-label="Falar pelo WhatsApp"
              sx={{ fontSize: "1rem", px: 4, py: "14px" }}
            >
              Falar no WhatsApp
            </PrimaryButton>
          </Stack>

          <Typography
            variant="caption"
            sx={{
              display: "block",
              mt: 2,
              color: "rgba(255,255,255,0.25)",
              letterSpacing: "0.04em",
            }}
          >
            Resposta em até 1 dia útil · Sem compromisso
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
