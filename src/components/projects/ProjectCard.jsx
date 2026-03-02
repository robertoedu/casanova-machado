// ============================================================
// ProjectCard — card MUI com CardMedia + badge de categoria
// ============================================================
import {
  Card,
  CardMedia,
  CardContent,
  CardActionArea,
  Typography,
  Chip,
  Stack,
} from "@mui/material";
import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  const cover = project.images?.[0] || "";

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 3,
        overflow: "hidden",
        transition: "transform 280ms ease, box-shadow 280ms ease",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: 8,
        },
      }}
    >
      <CardActionArea
        component={Link}
        to={`/projetos/${project.slug}`}
        sx={{ flexGrow: 1 }}
      >
        {cover ? (
          <CardMedia
            component="img"
            image={cover}
            alt={project.title}
            sx={{ height: 220, objectFit: "cover" }}
          />
        ) : (
          /* placeholder quando não há imagem real */
          <Stack
            alignItems="center"
            justifyContent="center"
            sx={{
              height: 220,
              bgcolor: "primary.main",
            }}
          >
            <Typography
              variant="caption"
              sx={{ color: "rgba(255,255,255,0.18)", letterSpacing: "0.08em" }}
            >
              IMAGEM EM BREVE
            </Typography>
          </Stack>
        )}

        <CardContent sx={{ pt: 2, pb: "16px !important" }}>
          <Stack direction="row" spacing={1} sx={{ mb: 1.5 }} flexWrap="wrap">
            {project.category && (
              <Chip
                label={project.category}
                size="small"
                sx={{
                  bgcolor: "secondary.main",
                  color: "#fff",
                  fontSize: "0.68rem",
                  fontWeight: 600,
                  height: 20,
                }}
              />
            )}
            {project.areaM2 && (
              <Chip
                label={`${project.areaM2} m²`}
                size="small"
                variant="outlined"
                sx={{ fontSize: "0.68rem", height: 20 }}
              />
            )}
          </Stack>

          <Typography
            variant="h4"
            sx={{ mb: 0.75, fontFamily: '"Playfair Display", serif' }}
          >
            {project.title}
          </Typography>

          {project.short && (
            <Typography
              variant="body2"
              sx={{ color: "text.secondary", lineHeight: 1.55 }}
            >
              {project.short}
            </Typography>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
