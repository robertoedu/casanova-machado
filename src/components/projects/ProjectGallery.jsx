import { Box } from "@mui/material";

export default function ProjectGallery({ images = [], title = "" }) {
  if (!images.length) return null;

  return (
    <Box
      component="section"
      aria-label={`Imagens do projeto ${title}`}
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
        gap: { xs: 1.5, md: 2 },
      }}
    >
      {images.map((src, index) => (
        <Box
          key={src}
          component="figure"
          sx={{
            m: 0,
            overflow: "hidden",
            bgcolor: "background.alt",
            gridColumn: index === 0 ? { md: "1 / -1" } : undefined,
            aspectRatio: index === 0 ? { xs: "4 / 3", md: "16 / 9" } : "4 / 3",
          }}
        >
          <Box
            component="img"
            src={src}
            alt={`${title}, vista ${index + 1}`}
            loading={index === 0 ? "eager" : "lazy"}
            sx={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </Box>
      ))}
    </Box>
  );
}
