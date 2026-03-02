// ============================================================
// HeroSection — 100vh split, headline forte, proof strip
// ============================================================
import { Box, Container, Typography, Stack, Paper, alpha } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { Link } from "react-router-dom";
import PrimaryButton from "../ui/PrimaryButton";
import { WHATSAPP_URL } from "../../constants";

const PROOF = [
  { icon: "🏛", label: "Arquitetura + Engenharia" },
  { icon: "📍", label: "Atendimento RS · SC" },
  { icon: "🔨", label: "Acompanhamento de obra" },
];

const STATS = [
  { value: "30+", label: "Projetos entregues" },
  { value: "5", label: "Anos de atuação" },
  { value: "100%", label: "Clientes satisfeitos" },
];

export default function HeroSection() {
  return (
    <Box
      component="section"
      sx={{
        minHeight: "100vh",
        bgcolor: "primary.main",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        /* orb de decoração */
        "&::before": {
          content: '""',
          position: "absolute",
          top: "-120px",
          right: "-60px",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${alpha("#2F5D50", 0.14)} 0%, transparent 68%)`,
          pointerEvents: "none",
          zIndex: 0,
        },
      }}
    >
      <Container
        sx={{ position: "relative", zIndex: 1, py: { xs: 10, md: 6 } }}
      >
        {/* ── PROOF STRIP TOPO ─────────────────────────────── */}
        <Stack
          direction="row"
          spacing={0}
          flexWrap="wrap"
          sx={{
            mb: { xs: 5, md: 6 },
            display: { xs: "none", md: "flex" },
            gap: 0,
          }}
        >
          {PROOF.map((p, i) => (
            <Stack
              key={p.label}
              direction="row"
              alignItems="center"
              spacing={1}
              sx={{
                pr: 3,
                mr: 3,
                borderRight:
                  i < PROOF.length - 1
                    ? "1px solid rgba(255,255,255,0.12)"
                    : "none",
              }}
            >
              <Typography sx={{ fontSize: "1rem" }}>{p.icon}</Typography>
              <Typography
                variant="caption"
                sx={{
                  color: "rgba(255,255,255,0.55)",
                  letterSpacing: "0.06em",
                }}
              >
                {p.label}
              </Typography>
            </Stack>
          ))}
        </Stack>

        {/* ── CONTEÚDO SPLIT ───────────────────────────────── */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 6, md: 8 }}
          alignItems={{ md: "center" }}
        >
          {/* Texto */}
          <Box sx={{ flex: "1 1 52%", maxWidth: 640 }}>
            {/* Eyebrow */}
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.5}
              sx={{ mb: 3 }}
            >
              <Box
                sx={{
                  width: 28,
                  height: 2,
                  bgcolor: "secondary.light",
                  flexShrink: 0,
                }}
              />
              <Typography
                variant="subtitle1"
                sx={{ color: "rgba(255,255,255,0.42)", fontSize: "0.68rem" }}
              >
                Porto Alegre, RS — Escritório de Arquitetura &amp; Engenharia
              </Typography>
            </Stack>

            <Typography
              variant="h1"
              sx={{
                color: "#fff",
                mb: 3,
                "& em": {
                  color: "secondary.light",
                  fontStyle: "italic",
                },
              }}
            >
              Projetos que unem <em>estética</em> e viabilidade técnica
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.62)",
                mb: 4.5,
                maxWidth: 520,
                fontSize: "1.08rem",
                lineHeight: 1.78,
              }}
            >
              Do conceito ao acabamento — arquitetura e engenharia integradas
              para entregar projetos que funcionam, encantam e duram.
            </Typography>

            <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
              <PrimaryButton
                component={Link}
                to="/projetos"
                variant="outline-white"
                size="large"
                endIcon={<ArrowForwardIcon />}
                aria-label="Ver nossos projetos"
              >
                Ver projetos
              </PrimaryButton>
              <PrimaryButton
                href={WHATSAPP_URL}
                variant="whatsapp"
                size="large"
                startIcon={<WhatsAppIcon />}
                aria-label="Solicitar orçamento pelo WhatsApp"
              >
                Solicitar orçamento
              </PrimaryButton>
            </Stack>
          </Box>

          {/* Imagem / visual */}
          <Box sx={{ flex: "1 1 42%", display: { xs: "none", md: "block" } }}>
            <Paper
              elevation={10}
              sx={{
                borderRadius: 4,
                overflow: "hidden",
                height: 500,
                bgcolor: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(145deg, rgba(47,93,80,0.1) 0%, transparent 60%)",
                },
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  color: "rgba(255,255,255,0.14)",
                  letterSpacing: "0.1em",
                  zIndex: 1,
                }}
              >
                IMAGEM DO PROJETO
              </Typography>
            </Paper>
          </Box>
        </Stack>

        {/* ── STATS STRIP ──────────────────────────────────── */}
        <Box
          sx={{
            mt: { xs: 6, md: 8 },
            pt: 3,
            borderTop: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            flexWrap: "wrap",
            gap: { xs: 3, md: 0 },
          }}
        >
          {STATS.map((s, i) => (
            <Box
              key={s.label}
              sx={{
                flex: { xs: "1 1 40%", md: "1 1 0" },
                pr: { md: 4 },
                mr: { md: 4 },
                borderRight: {
                  md:
                    i < STATS.length - 1
                      ? "1px solid rgba(255,255,255,0.08)"
                      : "none",
                },
              }}
            >
              <Typography
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize: { xs: "1.8rem", md: "2.2rem" },
                  fontWeight: 800,
                  color: "#fff",
                  lineHeight: 1,
                  mb: 0.4,
                }}
              >
                {s.value}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: "rgba(255,255,255,0.38)",
                  letterSpacing: "0.05em",
                }}
              >
                {s.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
