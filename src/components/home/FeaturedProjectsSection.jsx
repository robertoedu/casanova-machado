// ============================================================
// FeaturedProjectsSection — cards overlay com zoom e gradient
// ============================================================
import { Box, Typography, Chip, Stack, Container } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import { Link } from "react-router-dom";
import PrimaryButton from "../ui/PrimaryButton";
import Section from "../ui/Section";
import { projects } from "../../data/projects";

const featured = projects.slice(0, 3);

// Card sobreposição: imagem de fundo + gradient escuro + conteúdo no rodapé
function OverlayCard({ project, tall = false }) {
  return (
    <Box
      component={Link}
      to={`/projetos/${project.slug}`}
      aria-label={`Ver projeto: ${project.title}`}
      sx={{
        position: "relative",
        borderRadius: 4,
        overflow: "hidden",
        height: tall ? { xs: 300, md: 540 } : { xs: 260, md: 260 },
        display: "block",
        textDecoration: "none",
        bgcolor: "primary.main",
        cursor: "pointer",
        /* zoom na imagem */
        "& .img-inner": {
          transition: "transform 600ms cubic-bezier(0.25,0.46,0.45,0.94)",
        },
        "&:hover .img-inner": { transform: "scale(1.06)" },
        "&:hover .arrow-icon": { transform: "translate(3px, -3px)" },
        "&:hover": { boxShadow: "0 24px 60px rgba(0,0,0,0.22)" },
        transition: "box-shadow 300ms ease",
      }}
    >
      {/* Imagem / placeholder */}
      <Box
        className="img-inner"
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: project.cover ? `url(${project.cover})` : "none",
          backgroundSize: "cover",
          backgroundPosition: "center",
          bgcolor: project.cover ? "transparent" : "primary.light",
        }}
      />

      {/* Gradient overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(7,10,14,0.90) 0%, rgba(7,10,14,0.30) 55%, transparent 100%)",
        }}
      />

      {/* Badge categoria */}
      {project.category && (
        <Chip
          label={project.category}
          size="small"
          sx={{
            position: "absolute",
            top: 16,
            left: 16,
            bgcolor: "secondary.main",
            color: "#fff",
            fontWeight: 700,
            fontSize: "0.66rem",
            height: 22,
            backdropFilter: "blur(8px)",
          }}
        />
      )}

      {/* Conteúdo rodapé */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          p: { xs: 2.5, md: 3 },
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-end"
        >
          <Box>
            {project.areaM2 && (
              <Typography
                variant="caption"
                sx={{
                  color: "rgba(255,255,255,0.45)",
                  display: "block",
                  mb: 0.5,
                  letterSpacing: "0.05em",
                }}
              >
                {project.areaM2} m²
              </Typography>
            )}
            <Typography
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontWeight: 700,
                fontSize: { xs: "1.05rem", md: "1.2rem" },
                color: "#fff",
                lineHeight: 1.25,
                maxWidth: 220,
              }}
            >
              {project.title}
            </Typography>
          </Box>
          <Box
            className="arrow-icon"
            sx={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              bgcolor: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "transform 250ms ease",
              flexShrink: 0,
            }}
          >
            <NorthEastIcon sx={{ color: "#fff", fontSize: "0.95rem" }} />
          </Box>
        </Stack>
      </Box>
    </Box>
  );
}

export default function FeaturedProjectsSection() {
  return (
    <Section
      variant="alt"
      label="Portfólio"
      title="Projetos em destaque"
      subtitle="Uma seleção do trabalho que mais nos orgulha — residências, escritórios e reformas com identidade própria."
    >
      {/* Layout assimétrico: 1 grande à esquerda + 2 menores empilhados à direita */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.4fr 1fr" },
          gridTemplateRows: { md: "auto auto" },
          gap: 2,
          mb: 5,
        }}
      >
        <Box sx={{ gridRow: { md: "1 / 3" } }}>
          <OverlayCard project={featured[0]} tall />
        </Box>
        {featured.slice(1).map((p) => (
          <OverlayCard key={p.slug} project={p} />
        ))}
      </Box>

      {/* Botão ver todos */}
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <PrimaryButton
          component={Link}
          to="/projetos"
          variant="outline"
          size="large"
          endIcon={<ArrowForwardIcon />}
        >
          Ver todos os projetos
        </PrimaryButton>
      </Box>
    </Section>
  );
}
