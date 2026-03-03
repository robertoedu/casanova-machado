// ============================================================
// Section — wrapper semântico com label / título / subtítulo
// Variantes: default | alt | dark
// Aceita prop id para anchor scroll da navbar
// ============================================================
import { Box, Container, Typography } from "@mui/material";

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
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  bgcolor: isDark
                    ? "rgba(255,255,255,0.1)"
                    : "rgba(155,117,64,0.08)",
                  border: "1px solid",
                  borderColor: isDark
                    ? "rgba(255,255,255,0.15)"
                    : "rgba(155,117,64,0.2)",
                  px: 2,
                  py: 0.6,
                  borderRadius: "999px",
                  mb: 2,
                  justifyContent: centered ? "center" : "flex-start",
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: isDark ? "rgba(255,255,255,0.7)" : "secondary.main",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    fontSize: "0.68rem",
                    textTransform: "uppercase",
                  }}
                >
                  {label}
                </Typography>
              </Box>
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
