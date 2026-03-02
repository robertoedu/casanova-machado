// ============================================================
// ProjectSidebar — Paper sticky com ficha técnica + CTA
// ============================================================
import { Box, Paper, Typography, Divider, Stack } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import PrimaryButton from "../ui/PrimaryButton";
import { WHATSAPP_URL } from "../../constants";

export default function ProjectSidebar({ project }) {
  const specs = [
    { label: "Categoria", value: project.category },
    { label: "Área", value: project.areaM2 ? `${project.areaM2} m²` : null },
    { label: "Localização", value: project.location },
    { label: "Ano", value: project.year },
    { label: "Status", value: project.status },
  ].filter((s) => s.value);

  return (
    <Box sx={{ position: { md: "sticky" }, top: 100 }}>
      <Paper
        elevation={2}
        sx={{
          p: { xs: 3, md: 3.5 },
          borderRadius: 3,
        }}
      >
        <Typography
          variant="subtitle1"
          sx={{
            color: "text.disabled",
            fontSize: "0.7rem",
            letterSpacing: "0.12em",
            mb: 2,
          }}
        >
          FICHA TÉCNICA
        </Typography>

        <Stack spacing={1.5} divider={<Divider />} sx={{ mb: 3 }}>
          {specs.map((s) => (
            <Box key={s.label}>
              <Typography variant="caption" sx={{ color: "text.disabled" }}>
                {s.label}
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {s.value}
              </Typography>
            </Box>
          ))}
        </Stack>

        <PrimaryButton
          href={WHATSAPP_URL}
          variant="whatsapp"
          size="medium"
          fullWidth
          startIcon={<WhatsAppIcon />}
          sx={{ mb: 1.5 }}
        >
          Solicitar projeto similar
        </PrimaryButton>

        <Typography
          variant="caption"
          sx={{ display: "block", textAlign: "center", color: "text.disabled" }}
        >
          Resposta em até 1 dia útil
        </Typography>
      </Paper>
    </Box>
  );
}
