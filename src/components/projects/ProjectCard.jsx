import { Box, Typography } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { Link } from "react-router-dom";

export default function ProjectCard({ project, priority = false }) {
  return (
    <Box
      component={Link}
      to={`/projetos/${project.slug}`}
      aria-label={`Abrir projeto ${project.title}`}
      sx={{
        display: "block",
        color: "inherit",
        textDecoration: "none",
        "&:hover img": { transform: "scale(1.015)" },
        "&:hover .project-arrow": { transform: "translate(3px, -3px)" },
      }}
    >
      <Box
        sx={{
          overflow: "hidden",
          bgcolor: "background.alt",
          aspectRatio: priority ? { xs: "4 / 3", md: "16 / 11" } : "4 / 3",
        }}
      >
        <Box
          component="img"
          src={project.cover}
          alt={project.title}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 500ms ease",
          }}
        />
      </Box>

      <Box sx={{ pt: 2.25, pb: 1 }}>
        <Typography
          sx={{
            mb: 0.75,
            color: "text.secondary",
            fontSize: "0.8rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {project.category}
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
          <Typography
            component="h2"
            sx={{
              fontFamily: '"Playfair Display", serif',
              fontSize: { xs: "1.55rem", md: priority ? "2rem" : "1.65rem" },
              lineHeight: 1.15,
            }}
          >
            {project.title}
          </Typography>
          <ArrowOutwardIcon
            className="project-arrow"
            sx={{ mt: 0.3, fontSize: "1.2rem", transition: "transform 200ms ease" }}
          />
        </Box>
        <Typography
          sx={{
            mt: 1.1,
            maxWidth: 560,
            color: "text.secondary",
            fontSize: "0.95rem",
            lineHeight: 1.65,
          }}
        >
          {project.short}
        </Typography>
      </Box>
    </Box>
  );
}
