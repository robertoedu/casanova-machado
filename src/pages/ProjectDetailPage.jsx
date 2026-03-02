// ============================================================
// ProjectDetailPage — header + galeria + conteúdo + sidebar sticky
// ============================================================
import { useParams, useNavigate, Link } from "react-router-dom";
import { useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Chip,
  Stack,
  Paper,
  Breadcrumbs,
  Divider,
  Avatar,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import PrimaryButton from "../components/ui/PrimaryButton";
import ProjectGallery from "../components/projects/ProjectGallery";
import CTASection from "../components/home/CTASection";
import { projects } from "../data/projects";
import { WHATSAPP_URL } from "../constants";

// ── Sidebar ──────────────────────────────────────────────────
function Sidebar({ project }) {
  const specs = [
    { label: "Categoria", value: project.category },
    {
      label: "Área total",
      value: project.areaM2 ? `${project.areaM2} m²` : null,
    },
    { label: "Localização", value: project.location },
    { label: "Ano", value: project.year },
  ].filter((s) => s.value);

  return (
    <Box sx={{ position: { md: "sticky" }, top: 90 }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, md: 3.5 },
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        {/* Escopo */}
        {project.scope?.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography
              variant="subtitle1"
              sx={{
                color: "text.disabled",
                mb: 1.5,
                fontSize: "0.64rem",
                letterSpacing: "0.14em",
              }}
            >
              ESCOPO DO PROJETO
            </Typography>
            <Stack spacing={1}>
              {project.scope.map((s) => (
                <Stack
                  key={s}
                  direction="row"
                  spacing={1}
                  alignItems="flex-start"
                >
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      bgcolor: "secondary.main",
                      mt: "7px",
                      flexShrink: 0,
                    }}
                  />
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {s}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Box>
        )}

        {project.scope?.length > 0 && specs.length > 0 && (
          <Divider sx={{ mb: 3 }} />
        )}

        {/* Ficha técnica */}
        {specs.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography
              variant="subtitle1"
              sx={{
                color: "text.disabled",
                mb: 1.5,
                fontSize: "0.64rem",
                letterSpacing: "0.14em",
              }}
            >
              FICHA TÉCNICA
            </Typography>
            <Stack spacing={1.5} divider={<Divider />}>
              {specs.map((s) => (
                <Box key={s.label}>
                  <Typography
                    variant="caption"
                    sx={{ color: "text.disabled", display: "block" }}
                  >
                    {s.label}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 600, mt: "2px" }}
                  >
                    {s.value}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>
        )}

        <Divider sx={{ mb: 3 }} />

        <PrimaryButton
          href={WHATSAPP_URL}
          variant="whatsapp"
          fullWidth
          size="medium"
          startIcon={<WhatsAppIcon />}
        >
          Quero um projeto assim
        </PrimaryButton>
        <Typography
          variant="caption"
          sx={{
            display: "block",
            textAlign: "center",
            mt: 1,
            color: "text.disabled",
          }}
        >
          Resposta em até 1 dia útil
        </Typography>
      </Paper>
    </Box>
  );
}

// ── Navegação anterior/próximo (mini cards) ──────────────────
function ProjectNav({ currentSlug }) {
  const idx = projects.findIndex((p) => p.slug === currentSlug);
  const prev = idx > 0 ? projects[idx - 1] : null;
  const next = idx < projects.length - 1 ? projects[idx + 1] : null;

  if (!prev && !next) return null;

  return (
    <Box
      sx={{
        mt: 6,
        pt: 4,
        borderTop: "1px solid",
        borderColor: "divider",
        display: "flex",
        gap: 2,
        flexWrap: "wrap",
      }}
    >
      {/* Prev */}
      {prev ? (
        <Paper
          component={Link}
          to={`/projetos/${prev.slug}`}
          elevation={0}
          sx={{
            flex: "1 1 200px",
            p: 2,
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 2.5,
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            transition: "all 220ms ease",
            "&:hover": {
              borderColor: "secondary.main",
              boxShadow: "0 6px 20px rgba(0,0,0,0.07)",
              transform: "translateX(-2px)",
            },
          }}
        >
          <Avatar
            sx={{
              width: 32,
              height: 32,
              bgcolor: "background.default",
              color: "text.secondary",
            }}
          >
            <ArrowBackIcon sx={{ fontSize: "1rem" }} />
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="caption"
              sx={{ color: "text.disabled", display: "block" }}
            >
              Anterior
            </Typography>
            <Typography
              variant="h5"
              sx={{
                color: "text.primary",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {prev.title}
            </Typography>
            {prev.category && (
              <Chip
                label={prev.category}
                size="small"
                sx={{
                  height: 18,
                  mt: 0.5,
                  fontSize: "0.62rem",
                  bgcolor: "background.default",
                }}
              />
            )}
          </Box>
        </Paper>
      ) : (
        <Box sx={{ flex: "1 1 200px" }} />
      )}

      {/* Next */}
      {next ? (
        <Paper
          component={Link}
          to={`/projetos/${next.slug}`}
          elevation={0}
          sx={{
            flex: "1 1 200px",
            p: 2,
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 2.5,
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: 1.5,
            transition: "all 220ms ease",
            "&:hover": {
              borderColor: "secondary.main",
              boxShadow: "0 6px 20px rgba(0,0,0,0.07)",
              transform: "translateX(2px)",
            },
          }}
        >
          <Box sx={{ minWidth: 0, textAlign: "right" }}>
            <Typography
              variant="caption"
              sx={{ color: "text.disabled", display: "block" }}
            >
              Próximo
            </Typography>
            <Typography
              variant="h5"
              sx={{
                color: "text.primary",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {next.title}
            </Typography>
            {next.category && (
              <Chip
                label={next.category}
                size="small"
                sx={{
                  height: 18,
                  mt: 0.5,
                  fontSize: "0.62rem",
                  bgcolor: "background.default",
                  float: "right",
                }}
              />
            )}
          </Box>
          <Avatar
            sx={{
              width: 32,
              height: 32,
              bgcolor: "background.default",
              color: "text.secondary",
              flexShrink: 0,
            }}
          >
            <ArrowForwardIcon sx={{ fontSize: "1rem" }} />
          </Avatar>
        </Paper>
      ) : (
        <Box sx={{ flex: "1 1 200px" }} />
      )}
    </Box>
  );
}

// ── Página principal ─────────────────────────────────────────
export default function ProjectDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    if (!project) navigate("/projetos", { replace: true });
  }, [project, navigate]);

  if (!project) return null;

  return (
    <Box
      component="main"
      sx={{ bgcolor: "background.default", minHeight: "100vh" }}
    >
      {/* ── HEADER ────────────────────────────────────────── */}
      <Box
        sx={{
          bgcolor: "primary.main",
          pt: { xs: 10, md: 13 },
          pb: { xs: 4, md: 6 },
        }}
      >
        <Container>
          {/* Breadcrumb */}
          <Breadcrumbs
            sx={{
              mb: 2.5,
              "& .MuiBreadcrumbs-separator": { color: "rgba(255,255,255,0.2)" },
            }}
          >
            {[
              { label: "Início", to: "/" },
              { label: "Projetos", to: "/projetos" },
              { label: project.title },
            ].map(({ label, to }) =>
              to ? (
                <Typography
                  key={to}
                  component={Link}
                  to={to}
                  variant="caption"
                  sx={{
                    color: "rgba(255,255,255,0.35)",
                    textDecoration: "none",
                    "&:hover": { color: "rgba(255,255,255,0.7)" },
                  }}
                >
                  {label}
                </Typography>
              ) : (
                <Typography
                  key={label}
                  variant="caption"
                  sx={{ color: "rgba(255,255,255,0.55)" }}
                >
                  {label}
                </Typography>
              ),
            )}
          </Breadcrumbs>

          {/* Chips */}
          <Stack direction="row" spacing={1} sx={{ mb: 2 }} flexWrap="wrap">
            {project.category && (
              <Chip
                label={project.category}
                size="small"
                sx={{
                  bgcolor: "secondary.main",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "0.7rem",
                }}
              />
            )}
            {project.areaM2 && (
              <Chip
                label={`${project.areaM2} m²`}
                size="small"
                variant="outlined"
                sx={{
                  color: "rgba(255,255,255,0.55)",
                  borderColor: "rgba(255,255,255,0.18)",
                  fontSize: "0.7rem",
                }}
              />
            )}
            {project.year && (
              <Chip
                label={project.year}
                size="small"
                variant="outlined"
                sx={{
                  color: "rgba(255,255,255,0.55)",
                  borderColor: "rgba(255,255,255,0.18)",
                  fontSize: "0.7rem",
                }}
              />
            )}
          </Stack>

          <Typography
            variant="h2"
            sx={{
              color: "#fff",
              fontFamily: '"Playfair Display", serif',
              mb: 1.5,
              maxWidth: 680,
            }}
          >
            {project.title}
          </Typography>

          {project.short && (
            <Typography
              variant="body1"
              sx={{ color: "rgba(255,255,255,0.52)", maxWidth: 580 }}
            >
              {project.short}
            </Typography>
          )}

          {project.location && (
            <Typography
              variant="caption"
              sx={{
                display: "block",
                mt: 1.5,
                color: "rgba(255,255,255,0.3)",
                letterSpacing: "0.05em",
              }}
            >
              {project.location}
            </Typography>
          )}
        </Container>
      </Box>

      {/* ── CONTEÚDO ──────────────────────────────────────── */}
      <Container sx={{ py: { xs: 5, md: 7 } }}>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: { xs: 4, md: 6 },
            alignItems: "flex-start",
          }}
        >
          {/* Coluna principal */}
          <Box sx={{ flex: "1 1 320px", minWidth: 0 }}>
            <ProjectGallery images={project.images} title={project.title} />

            {project.description && (
              <Box sx={{ mt: 4.5 }}>
                <Typography variant="h4" sx={{ mb: 2 }}>
                  Sobre o projeto
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: "text.secondary",
                    lineHeight: 1.88,
                    whiteSpace: "pre-line",
                  }}
                >
                  {project.description}
                </Typography>
              </Box>
            )}

            <ProjectNav currentSlug={slug} />
          </Box>

          {/* Sidebar */}
          <Box sx={{ flex: "0 0 280px", width: { xs: "100%", md: 280 } }}>
            <Sidebar project={project} />
          </Box>
        </Box>
      </Container>

      {/* ── CTA ───────────────────────────────────────────── */}
      <CTASection
        title="Quer um projeto como esse?"
        subtitle="Fale com a gente e receba uma proposta para o seu espaço."
      />
    </Box>
  );
}
