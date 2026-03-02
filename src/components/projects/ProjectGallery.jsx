// ============================================================
// ProjectGallery — imagem cover + thumbs em overflow-x
// ============================================================
import { Box, Stack } from "@mui/material";
import { useState } from "react";

export default function ProjectGallery({ images = [], title = "" }) {
  const [active, setActive] = useState(0);

  if (!images.length) return null;

  return (
    <Box>
      {/* Imagem principal */}
      <Box
        component="img"
        src={images[active]}
        alt={`${title} — foto ${active + 1}`}
        sx={{
          width: "100%",
          height: { xs: 260, sm: 380, md: 480 },
          objectFit: "cover",
          borderRadius: 3,
          mb: 1.5,
          display: "block",
        }}
      />

      {/* Thumbs (scrollável no mobile) */}
      {images.length > 1 && (
        <Stack
          direction="row"
          spacing={1}
          sx={{
            overflowX: "auto",
            pb: 0.5,
            /* esconde scrollbar no webkit */
            "&::-webkit-scrollbar": { height: 4 },
            "&::-webkit-scrollbar-thumb": {
              bgcolor: "divider",
              borderRadius: 2,
            },
          }}
        >
          {images.map((src, i) => (
            <Box
              key={src}
              component="img"
              src={src}
              alt={`${title} — thumb ${i + 1}`}
              onClick={() => setActive(i)}
              sx={{
                width: 80,
                height: 60,
                objectFit: "cover",
                borderRadius: 1.5,
                flexShrink: 0,
                cursor: "pointer",
                border: "2px solid",
                borderColor: i === active ? "secondary.main" : "transparent",
                opacity: i === active ? 1 : 0.65,
                transition: "opacity 200ms, border-color 200ms",
                "&:hover": { opacity: 1 },
              }}
            />
          ))}
        </Stack>
      )}
    </Box>
  );
}
