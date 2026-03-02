// ============================================================
// Section — wrapper semântico com label / título / subtítulo
// Variantes: default | alt | dark
// Aceita prop id para anchor scroll da navbar
// ============================================================
import { Box, Container, Typography, Stack } from "@mui/material";

const BG = {
  default: "background.default",
  alt: "background.paper",
  dark: "primary.main",
};

export default function Section({
  id,
  label,
  title,
  subtitle,
  variant = "default",
  children,
  sx = {},
  innerSx = {},
  centered = false,
}) {
  const isDark = variant === "dark";
  const textColor = isDark ? "#fff" : "text.primary";
  const mutedColor = isDark ? "rgba(255,255,255,0.55)" : "text.secondary";
  const labelColor = isDark ? "rgba(255,255,255,0.42)" : "secondary.main";

  return (
    <Box
      id={id}
      component="section"
      sx={{ bgcolor: BG[variant] ?? BG.default, py: { xs: 8, md: 11 }, ...sx }}
    >
      <Container>
        {(label || title || subtitle) && (
          <Box
            sx={{
              mb: { xs: 5, md: 6 },
              textAlign: centered ? "center" : "left",
              maxWidth: centered ? 660 : "none",
              mx: centered ? "auto" : 0,
            }}
          >
            {label && (
              <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                justifyContent={centered ? "center" : "flex-start"}
                sx={{ mb: 1.5 }}
              >
                {!centered && (
                  <Box
                    sx={{
                      width: 22,
                      height: 2,
                      bgcolor: "secondary.main",
                      flexShrink: 0,
                    }}
                  />
                )}
                <Typography variant="subtitle1" sx={{ color: labelColor }}>
                  {label}
                </Typography>
              </Stack>
            )}
            {title && (
              <Typography
                variant="h2"
                sx={{ color: textColor, mb: subtitle ? 1.5 : 0 }}
              >
                {title}
              </Typography>
            )}
            {subtitle && (
              <Typography
                variant="body1"
                sx={{ color: mutedColor, maxWidth: 600, lineHeight: 1.78 }}
              >
                {subtitle}
              </Typography>
            )}
          </Box>
        )}
        <Box sx={innerSx}>{children}</Box>
      </Container>
    </Box>
  );
}
