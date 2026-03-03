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
  { value: "30+", label: "Sonhos realizados" },
  { value: "5", label: "Anos de atuação" },
  { value: "+140m²", label: "Área construída" },
  { value: "15+", label: "Obras acompanhadas" },
];

export default function HeroSection() {
  return (
    <Box
      component="section"
      sx={{
        minHeight: "100vh",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        /* panorama de fundo */
        backgroundImage:
          "url(https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600&h=900&fit=crop&q=90)",
        backgroundSize: "cover",
        backgroundPosition: "center 40%",
        /* overlay escuro sobre a foto */
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(11,15,20,0.88) 0%, rgba(11,15,20,0.65) 50%, rgba(155,117,64,0.45) 100%)",
          zIndex: 0,
        },
        /* orb de decoração */
        "&::after": {
          content: '""',
          position: "absolute",
          top: "-120px",
          right: "-60px",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${alpha("#9B7540", 0.2)} 0%, transparent 68%)`,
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
          <Box sx={{ flex: "1 1 100%", maxWidth: { md: 720 } }}>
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
        </Stack>

        {/* ── STATS STRIP ──────────────────────────────────── */}
        <Box
          sx={{
            mt: { xs: 6, md: 8 },
            pt: 4,
            borderTop: "2px solid rgba(255,255,255,0.12)",
            display: "flex",
            flexWrap: "wrap",
            gap: { xs: 4, md: 0 },
          }}
        >
          {STATS.map((s, i) => (
            <Box
              key={s.label}
              sx={{
                flex: { xs: "1 1 40%", md: "1 1 0" },
                pr: { md: 5 },
                mr: { md: 5 },
                borderRight: {
                  md:
                    i < STATS.length - 1
                      ? "2px solid rgba(255,255,255,0.12)"
                      : "none",
                },
                position: "relative",
                cursor: "default",
                transition: "transform 280ms ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                },
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: -16,
                  left: 0,
                  width: 32,
                  height: 3,
                  bgcolor: "secondary.light",
                  borderRadius: 2,
                  opacity: 0,
                  transition: "opacity 280ms ease",
                },
                "&:hover::before": {
                  opacity: 1,
                },
              }}
            >
              <Typography
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize: { xs: "2rem", md: "2.5rem" },
                  fontWeight: 800,
                  color: "#fff",
                  lineHeight: 1,
                  mb: 0.6,
                  textShadow: "0 2px 8px rgba(0,0,0,0.2)",
                }}
              >
                {s.value}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: "rgba(255,255,255,0.55)",
                  letterSpacing: "0.06em",
                  fontWeight: 600,
                  fontSize: "0.8rem",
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
