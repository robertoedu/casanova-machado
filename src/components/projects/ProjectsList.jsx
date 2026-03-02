// ============================================================
// ProjectsList — grade flexWrap xs/sm/md de ProjectCards
// ============================================================
import { Box, Typography } from "@mui/material";
import ProjectCard from "./ProjectCard";

export default function ProjectsList({ projects }) {
  if (!projects.length) {
    return (
      <Typography
        variant="body1"
        sx={{ color: "text.secondary", py: 6, textAlign: "center" }}
      >
        Nenhum projeto encontrado para os filtros selecionados.
      </Typography>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 2.5,
      }}
    >
      {projects.map((p) => (
        <Box
          key={p.slug}
          sx={{
            flex: {
              xs: "1 1 100%",
              sm: "1 1 calc(50% - 10px)",
              md: "1 1 calc(33.33% - 14px)",
            },
            minWidth: 0,
          }}
        >
          <ProjectCard project={p} />
        </Box>
      ))}
    </Box>
  );
}
