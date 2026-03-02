// ============================================================
// ServicesSection — 5 cards com ícone circular, hover lift
// ============================================================
import { Box, Typography, Paper, Stack } from "@mui/material";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import EngineeringIcon from "@mui/icons-material/Engineering";
import ConstructionIcon from "@mui/icons-material/Construction";
import WeekendIcon from "@mui/icons-material/Weekend";
import HandymanIcon from "@mui/icons-material/Handyman";
import Section from "../ui/Section";

const SERVICES = [
  {
    n: "01",
    Icon: HomeWorkIcon,
    title: "Projeto arquitetônico",
    desc: "Do estudo preliminar ao executivo completo — plantas, cortes, fachadas e detalhamentos.",
  },
  {
    n: "02",
    Icon: EngineeringIcon,
    title: "Projeto estrutural",
    desc: "Cálculo e dimensionamento com segurança técnica integrada ao projeto arquitetônico.",
  },
  {
    n: "03",
    Icon: ConstructionIcon,
    title: "Reformas",
    desc: "Transformamos ambientes existentes com planejamento rigoroso e gestão de obra.",
  },
  {
    n: "04",
    Icon: WeekendIcon,
    title: "Design de interiores",
    desc: "Ambientação, especificação de materiais, mobiliários e acabamentos sob medida.",
  },
  {
    n: "05",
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
      title="Serviços"
      subtitle="Soluções completas de arquitetura e engenharia, do projeto à execução."
    >
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
        {SERVICES.map((s) => {
          const { Icon } = s;
          return (
            <Paper
              key={s.n}
              elevation={0}
              sx={{
                flex: {
                  xs: "1 1 100%",
                  sm: "1 1 calc(50% - 8px)",
                  md: "1 1 calc(20% - 13px)",
                },
                minWidth: { md: 140 },
                p: { xs: 3, md: 3.5 },
                border: "1px solid",
                borderColor: "divider",
                borderBottom: "3px solid transparent",
                borderRadius: 3,
                cursor: "default",
                transition: "all 260ms ease",
                "&:hover": {
                  borderBottomColor: "secondary.main",
                  boxShadow: "0 12px 36px rgba(0,0,0,0.08)",
                  transform: "translateY(-5px)",
                },
              }}
            >
              {/* Número */}
              <Typography
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize: "1.8rem",
                  fontWeight: 800,
                  color: "divider",
                  lineHeight: 1,
                  mb: 1.5,
                  userSelect: "none",
                }}
              >
                {s.n}
              </Typography>

              {/* Ícone */}
              <Stack
                alignItems="center"
                justifyContent="center"
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  bgcolor: "background.default",
                  mb: 1.75,
                }}
              >
                <Icon sx={{ color: "secondary.main", fontSize: "1.3rem" }} />
              </Stack>

              <Typography variant="h4" sx={{ mb: 0.75 }}>
                {s.title}
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {s.desc}
              </Typography>
            </Paper>
          );
        })}
      </Box>
    </Section>
  );
}
