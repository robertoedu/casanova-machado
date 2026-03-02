// ============================================================
// ProjectNav — prev / next entre projetos
// ============================================================
import { Box, Stack, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Link } from "react-router-dom";
import { projects } from "../../data/projects";

export default function ProjectNav({ currentSlug }) {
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
        justifyContent: "space-between",
        alignItems: "center",
        gap: 2,
      }}
    >
      {/* Prev */}
      {prev ? (
        <Stack
          component={Link}
          to={`/projetos/${prev.slug}`}
          direction="row"
          alignItems="center"
          spacing={1}
          sx={{
            textDecoration: "none",
            color: "text.secondary",
            transition: "color 200ms",
            "&:hover": { color: "secondary.main" },
          }}
        >
          <ArrowBackIcon sx={{ fontSize: "1rem" }} />
          <Box>
            <Typography
              variant="caption"
              sx={{ display: "block", color: "text.disabled" }}
            >
              Anterior
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {prev.title}
            </Typography>
          </Box>
        </Stack>
      ) : (
        <span />
      )}

      {/* Next */}
      {next ? (
        <Stack
          component={Link}
          to={`/projetos/${next.slug}`}
          direction="row"
          alignItems="center"
          spacing={1}
          sx={{
            textDecoration: "none",
            color: "text.secondary",
            transition: "color 200ms",
            textAlign: "right",
            "&:hover": { color: "secondary.main" },
          }}
        >
          <Box>
            <Typography
              variant="caption"
              sx={{ display: "block", color: "text.disabled" }}
            >
              Próximo
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {next.title}
            </Typography>
          </Box>
          <ArrowForwardIcon sx={{ fontSize: "1rem" }} />
        </Stack>
      ) : (
        <span />
      )}
    </Box>
  );
}
