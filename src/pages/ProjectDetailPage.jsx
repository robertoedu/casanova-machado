import { useEffect } from "react";
import { Box, Container, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Link, useNavigate, useParams } from "react-router-dom";
import ProjectGallery from "../components/projects/ProjectGallery";
import CTASection from "../components/home/CTASection";
import { projects } from "../data/projects";

function ProjectNav({ currentSlug }) {
  const index = projects.findIndex((project) => project.slug === currentSlug);
  const previous = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <Box
      component="nav"
      aria-label="Navegação entre projetos"
      sx={{
        mt: { xs: 7, md: 11 },
        pt: 3,
        borderTop: "1px solid",
        borderColor: "divider",
        display: "flex",
        justifyContent: "space-between",
        gap: 3,
      }}
    >
      {previous ? (
        <Box component={Link} to={`/projetos/${previous.slug}`} sx={navLinkStyle}>
          <ArrowBackIcon fontSize="small" />
          <span>{previous.title}</span>
        </Box>
      ) : (
        <span />
      )}
      {next ? (
        <Box component={Link} to={`/projetos/${next.slug}`} sx={{ ...navLinkStyle, textAlign: "right" }}>
          <span>{next.title}</span>
          <ArrowForwardIcon fontSize="small" />
        </Box>
      ) : (
        <span />
      )}
    </Box>
  );
}

const navLinkStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: 1,
  color: "text.secondary",
  textDecoration: "none",
  fontSize: { xs: "0.82rem", sm: "0.95rem" },
  "&:hover": { color: "text.primary" },
};

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    if (!project) navigate("/projetos", { replace: true });
  }, [navigate, project]);

  if (!project) return null;

  return (
    <Box component="main" sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
      <Container sx={{ pt: { xs: 12, md: 15 }, pb: { xs: 4, md: 6 } }}>
        <Box
          component={Link}
          to="/projetos"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.8,
            mb: { xs: 5, md: 7 },
            color: "text.secondary",
            textDecoration: "none",
            fontSize: "0.9rem",
            "&:hover": { color: "text.primary" },
          }}
        >
          <ArrowBackIcon sx={{ fontSize: "1rem" }} />
          Todos os projetos
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.35fr) minmax(280px, 0.65fr)" },
            gap: { xs: 3, md: 8 },
            alignItems: "end",
          }}
        >
          <Box>
            <Typography
              component="p"
              sx={{
                color: "secondary.main",
                fontSize: "0.8rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                mb: 1.5,
              }}
            >
              {project.category}
            </Typography>
            <Typography
              component="h1"
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontSize: { xs: "2.8rem", md: "4.8rem" },
                lineHeight: 0.98,
                letterSpacing: "-0.045em",
              }}
            >
              {project.title}
            </Typography>
          </Box>
          <Typography sx={{ color: "text.secondary", fontSize: "1.05rem", lineHeight: 1.7 }}>
            {project.short}
          </Typography>
        </Box>
      </Container>

      <Container maxWidth="xl" sx={{ px: { xs: 0, sm: 3 } }}>
        <ProjectGallery images={project.images} title={project.title} />
      </Container>

      <Container sx={{ py: { xs: 7, md: 11 } }}>
        <Box
          component="section"
          aria-labelledby="about-project"
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(200px, 0.45fr) minmax(0, 1fr)" },
            gap: { xs: 2.5, md: 8 },
            maxWidth: 980,
          }}
        >
          <Typography
            id="about-project"
            component="h2"
            sx={{ fontFamily: '"Playfair Display", serif', fontSize: "1.8rem" }}
          >
            Sobre o projeto
          </Typography>
          <Box>
            {project.description.map((paragraph) => (
              <Typography
                key={paragraph}
                component="p"
                sx={{
                  m: 0,
                  mb: 2,
                  color: "text.secondary",
                  fontSize: { xs: "1rem", md: "1.08rem" },
                  lineHeight: 1.82,
                }}
              >
                {paragraph}
              </Typography>
            ))}
          </Box>
        </Box>

        <ProjectNav currentSlug={slug} />
      </Container>

      <CTASection
        title="Vamos conversar sobre o seu espaço?"
        subtitle="Conte o que você pretende construir ou transformar."
      />
    </Box>
  );
}
