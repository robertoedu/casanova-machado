import { Box, Container, Typography } from "@mui/material";
import ProjectCard from "../components/projects/ProjectCard";
import { projects } from "../data/projects";

export default function ProjectsPage() {
  return (
    <Box component="main" sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
      <Container sx={{ pt: { xs: 13, md: 17 }, pb: { xs: 4, md: 7 } }}>
        <Typography
          component="p"
          sx={{
            color: "secondary.main",
            fontSize: "0.82rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            mb: 2,
          }}
        >
          Projetos selecionados
        </Typography>
        <Typography
          component="h1"
          sx={{
            maxWidth: 780,
            fontFamily: '"Playfair Display", serif',
            fontSize: { xs: "2.7rem", md: "4.7rem" },
            lineHeight: 0.98,
            letterSpacing: "-0.04em",
          }}
        >
          Espaços pensados para o uso cotidiano.
        </Typography>
      </Container>

      <Container sx={{ pb: { xs: 9, md: 14 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
            columnGap: { md: 4 },
            rowGap: { xs: 5, md: 9 },
          }}
        >
          {projects.map((project, index) => (
            <Box
              key={project.slug}
              sx={index === 0 ? { gridColumn: { md: "1 / -1" } } : undefined}
            >
              <ProjectCard project={project} priority={index === 0} />
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
