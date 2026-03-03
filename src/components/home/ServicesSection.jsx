// ============================================================
// ServicesSection — layout moderno 2+3, sem números estranhos
// ============================================================
import { Box, Typography, Paper, Stack, Chip } from "@mui/material";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import EngineeringIcon from "@mui/icons-material/Engineering";
import ConstructionIcon from "@mui/icons-material/Construction";
import WeekendIcon from "@mui/icons-material/Weekend";
import HandymanIcon from "@mui/icons-material/Handyman";
import Section from "../ui/Section";

const SERVICES_DESTAQUE = [
  {
    Icon: HomeWorkIcon,
    title: "Projeto arquitetônico",
    desc: "Do estudo preliminar ao executivo completo — plantas, cortes, fachadas e detalhamentos com estética e funcionalidade integradas.",
    tag: "Residencial · Comercial",
    accent: true,
  },
  {
    Icon: EngineeringIcon,
    title: "Projeto estrutural",
    desc: "Cálculo e dimensionamento com segurança técnica total. Desenvolvido em conjunto com o projeto arquitetônico, sem retrabalho.",
    tag: "Engenharia integrada",
    accent: false,
  },
];

const SERVICES_COMPLEMENTARES = [
  {
    Icon: ConstructionIcon,
    title: "Reformas",
    desc: "Planejamento rigoroso e gestão de obra para transformar ambientes existentes.",
  },
  {
    Icon: WeekendIcon,
    title: "Design de interiores",
    desc: "Ambientação, especificação de materiais, mobiliários e acabamentos sob medida.",
  },
  {
    Icon: HandymanIcon,
    title: "Acompanhamento de obra",
    desc: "Fiscalização técnica e suporte em campo para garantir fidelidade ao projeto.",
  },
];

export default function ServicesSection() {
  return (
    <Section
      id="servicos"
      label="O que fazemos"
      title="Soluções completas"
      subtitle="Do conceito ao acabamento — arquitetura e engenharia trabalhando juntas em cada etapa."
    >
      {/* Linha 1 — 2 cards em destaque */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2.5, mb: 2.5 }}>
        {SERVICES_DESTAQUE.map((s) => {
          const { Icon } = s;
          return (
            <Paper
              key={s.title}
              elevation={0}
              sx={{
                flex: { xs: "1 1 100%", md: "1 1 calc(50% - 10px)" },
                p: { xs: 4, md: 5 },
                borderRadius: 4,
                border: "1px solid",
                borderColor: s.accent ? "secondary.main" : "divider",
                background: s.accent
                  ? "linear-gradient(135deg, #9B7540 0%, #7A5B2E 100%)"
                  : "linear-gradient(135deg, #0B0F14 0%, #131820 100%)",
                position: "relative",
                overflow: "hidden",
                cursor: "default",
                transition: "all 320ms cubic-bezier(0.4, 0, 0.2, 1)",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  bottom: -60,
                  right: -60,
                  width: 180,
                  height: 180,
                  borderRadius: "50%",
                  bgcolor: "rgba(255,255,255,0.03)",
                  pointerEvents: "none",
                },
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: s.accent
                    ? "0 20px 60px rgba(155,117,64,0.35)"
                    : "0 20px 60px rgba(0,0,0,0.3)",
                },
              }}
            >
              <Stack
                direction="row"
                alignItems="flex-start"
                justifyContent="space-between"
                sx={{ mb: 3 }}
              >
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 2.5,
                    bgcolor: "rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  <Icon sx={{ color: "#fff", fontSize: "1.7rem" }} />
                </Box>
                <Chip
                  label={s.tag}
                  size="small"
                  sx={{
                    bgcolor: "rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.7)",
                    fontSize: "0.68rem",
                    fontWeight: 600,
                    letterSpacing: "0.04em",
                    border: "1px solid rgba(255,255,255,0.15)",
                  }}
                />
              </Stack>

              <Typography
                variant="h3"
                sx={{ color: "#fff", mb: 1.5, fontWeight: 700 }}
              >
                {s.title}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.75 }}
              >
                {s.desc}
              </Typography>
            </Paper>
          );
        })}
      </Box>

      {/* Linha 2 — 3 cards complementares */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2.5 }}>
        {SERVICES_COMPLEMENTARES.map((s) => {
          const { Icon } = s;
          return (
            <Paper
              key={s.title}
              elevation={0}
              sx={{
                flex: {
                  xs: "1 1 100%",
                  sm: "1 1 calc(50% - 10px)",
                  md: "1 1 calc(33.33% - 14px)",
                },
                p: { xs: 3.5, md: 4 },
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
                background: "#fff",
                cursor: "default",
                transition: "all 300ms cubic-bezier(0.4, 0, 0.2, 1)",
                "&:hover": {
                  borderColor: "secondary.main",
                  boxShadow: "0 12px 40px rgba(155,117,64,0.12)",
                  transform: "translateY(-5px)",
                  "& .svc-icon-box": {
                    bgcolor: "secondary.main",
                    "& svg": { color: "#fff" },
                  },
                },
              }}
            >
              <Box
                className="svc-icon-box"
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: 2,
                  bgcolor: "background.default",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 2.5,
                  transition: "all 300ms ease",
                }}
              >
                <Icon
                  sx={{
                    color: "secondary.main",
                    fontSize: "1.55rem",
                    transition: "color 300ms ease",
                  }}
                />
              </Box>

              <Typography variant="h4" sx={{ mb: 0.75 }}>
                {s.title}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", lineHeight: 1.7 }}
              >
                {s.desc}
              </Typography>
            </Paper>
          );
        })}
      </Box>
    </Section>
  );
}
