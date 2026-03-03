// ============================================================
// AboutSection — equipe (Vanessa/Xande) + como trabalhamos
// ============================================================
import {
  Box,
  Paper,
  Typography,
  Avatar,
  Chip,
  Stack,
  Divider,
} from "@mui/material";
import Section from "../ui/Section";

const TEAM = [
  {
    initials: "V",
    name: "Vanessa",
    role: "Arquiteta e Urbanista",
    bio: "Responsável pela concepção estética, funcionalidade dos espaços e toda a experiência visual do projeto. Cuida do que o cliente vê — e do que sente ao entrar no ambiente.",
    chips: ["Projetos residenciais", "Interiores", "3D e visualização"],
    bg: "#9B7540",
  },
  {
    initials: "X",
    name: "Xande",
    role: "Engenheiro Civil",
    bio: "Garante que cada projeto seja estruturalmente viável e executável com melhor custo-benefício. Integra a solução técnica à visão arquitetônica desde o início, evitando retrabalho, gastos desnecessários e surpresas na obra.",
    chips: [
      "Projetos estruturais",
      "Viabilidade técnica",
      "Obras e fiscalização",
    ],
    bg: "#0B0F14",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Conversa inicial",
    desc: "Entendemos seu programa, orçamento e expectativas antes de qualquer linha no papel.",
  },
  {
    num: "02",
    title: "Estudo e anteprojeto",
    desc: "Desenvolvemos o conceito em 3D para você visualizar o resultado antes de aprovar.",
  },
  {
    num: "03",
    title: "Executivo e obra",
    desc: "Entregamos o projeto completo e acompanhamos a execução para garantir fidelidade.",
  },
];

export default function AboutSection() {
  return (
    <Section
      id="quem-somos"
      variant="alt"
      label="Quem somos"
      title="Arquitetura e Engenharia no mesmo time"
      subtitle="Duas expertises integradas desde o conceito — reduzindo custos, eliminando retrabalhos e garantindo que o projeto seja viável tecnicamente antes mesmo de ir para a obra. Economia e assertividade em cada decisão."
    >
      {/* Box de destaque: por que arquitetura + engenharia */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, md: 4 },
          mb: 4,
          borderRadius: 3,
          bgcolor: "secondary.main",
          color: "#fff",
          border: "none",
          position: "relative",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: -40,
            right: -40,
            width: 180,
            height: 180,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.06)",
            pointerEvents: "none",
          },
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={3}
          alignItems={{ md: "center" }}
          sx={{ position: "relative", zIndex: 1 }}
        >
          <Box sx={{ flex: "1 1 60%" }}>
            <Typography
              variant="h4"
              sx={{ fontWeight: 700, mb: 1.5, color: "#fff" }}
            >
              Por que arquitetura + engenharia juntas?
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.85)", lineHeight: 1.7 }}
            >
              Projetos mais assertivos, menos retrabalho e{" "}
              <strong>economia real</strong> — porque problemas estruturais são
              resolvidos ainda no papel, não na obra. Você paga uma vez, recebe
              duas expertises integradas.
            </Typography>
          </Box>
          <Box
            sx={{
              flex: "1 1 40%",
              display: "flex",
              flexDirection: "column",
              gap: 1.5,
            }}
          >
            {[
              "✓ Menos refações e retrabalhos",
              "✓ Orçamentos mais realistas",
              "✓ Prazos mais assertivos",
            ].map((item) => (
              <Typography
                key={item}
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,0.95)",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                {item}
              </Typography>
            ))}
          </Box>
        </Stack>
      </Paper>

      {/* Cards da equipe */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2.5, mb: 5 }}>
        {TEAM.map((p) => (
          <Paper
            key={p.name}
            elevation={0}
            sx={{
              flex: { xs: "1 1 100%", sm: "1 1 calc(50% - 10px)" },
              p: { xs: 3, md: 4 },
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
              borderLeft: "4px solid",
              borderLeftColor: "secondary.main",
              transition: "box-shadow 260ms ease, transform 260ms ease",
              "&:hover": {
                boxShadow: "0 14px 40px rgba(0,0,0,0.07)",
                transform: "translateY(-3px)",
              },
            }}
          >
            <Avatar
              sx={{
                width: 54,
                height: 54,
                bgcolor: p.bg,
                fontFamily: '"Playfair Display", serif',
                fontWeight: 800,
                fontSize: "1.3rem",
                mb: 2.5,
              }}
            >
              {p.initials}
            </Avatar>

            <Typography variant="h3" sx={{ mb: 0.25 }}>
              {p.name}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "secondary.main", mb: 1.75, fontWeight: 600 }}
            >
              {p.role}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary", mb: 2.5, lineHeight: 1.7 }}
            >
              {p.bio}
            </Typography>

            <Stack direction="row" flexWrap="wrap" gap={1}>
              {p.chips.map((c) => (
                <Chip
                  key={c}
                  label={c}
                  size="small"
                  sx={{
                    bgcolor: "background.default",
                    color: "text.secondary",
                    fontSize: "0.7rem",
                    height: 24,
                  }}
                />
              ))}
            </Stack>
          </Paper>
        ))}
      </Box>

      {/* Como trabalhamos */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, md: 4.5 },
          borderRadius: 3,
          bgcolor: "background.default",
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
          <Box sx={{ width: 18, height: 2, bgcolor: "secondary.main" }} />
          <Typography variant="subtitle1" sx={{ color: "secondary.main" }}>
            Como trabalhamos
          </Typography>
        </Stack>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: { xs: 0, md: 0 },
          }}
        >
          {STEPS.map((s, i) => (
            <Stack
              key={s.num}
              direction="row"
              spacing={2}
              sx={{
                flex: { xs: "1 1 100%", md: "1 1 0" },
                pr: { md: 3 },
                mr: { md: 3 },
                pb: { xs: 3, md: 0 },
                mb: { xs: i < STEPS.length - 1 ? 3 : 0, md: 0 },
                borderBottom: {
                  xs: i < STEPS.length - 1 ? "1px solid" : "none",
                  md: "none",
                },
                borderRight: {
                  md: i < STEPS.length - 1 ? "1px solid" : "none",
                },
                borderColor: "divider",
              }}
            >
              <Typography
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize: "1.6rem",
                  fontWeight: 800,
                  color: "divider",
                  lineHeight: 1,
                  flexShrink: 0,
                  userSelect: "none",
                }}
              >
                {s.num}
              </Typography>
              <Box>
                <Typography variant="h5" sx={{ mb: 0.5 }}>
                  {s.title}
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  {s.desc}
                </Typography>
              </Box>
            </Stack>
          ))}
        </Box>
      </Paper>
    </Section>
  );
}
