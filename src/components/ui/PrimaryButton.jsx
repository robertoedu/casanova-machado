// ============================================================
// PrimaryButton — CTA padronizado com 5 variantes
// ============================================================
import { Button } from "@mui/material";

/**
 * @param {"primary"|"secondary"|"whatsapp"|"outline"|"outline-white"} variant
 */
export default function PrimaryButton({
  children,
  variant = "primary",
  size = "large",
  href,
  component,
  startIcon,
  endIcon,
  fullWidth,
  sx = {},
  ...props
}) {
  const styles = {
    primary: {
      bgcolor: "secondary.main",
      color: "#fff",
      "&:hover": { bgcolor: "secondary.dark", transform: "translateY(-1px)" },
    },
    secondary: {
      bgcolor: "primary.main",
      color: "#fff",
      "&:hover": { bgcolor: "primary.light", transform: "translateY(-1px)" },
    },
    whatsapp: {
      bgcolor: "#25D366",
      color: "#fff",
      "&:hover": {
        bgcolor: "#1EBE5D",
        boxShadow: "0 6px 20px rgba(37,211,102,0.35)",
        transform: "translateY(-1px)",
      },
    },
    outline: {
      bgcolor: "transparent",
      color: "secondary.main",
      border: "1.5px solid",
      borderColor: "secondary.main",
      "&:hover": {
        bgcolor: "secondary.main",
        color: "#fff",
        transform: "translateY(-1px)",
      },
    },
    "outline-white": {
      bgcolor: "transparent",
      color: "#fff",
      border: "1.5px solid rgba(255,255,255,0.55)",
      "&:hover": {
        bgcolor: "#fff",
        color: "primary.main",
        borderColor: "#fff",
        transform: "translateY(-1px)",
      },
    },
  };

  return (
    <Button
      component={component ?? (href ? "a" : undefined)}
      href={href}
      target={href ? "_blank" : undefined}
      rel={href ? "noopener noreferrer" : undefined}
      size={size}
      startIcon={startIcon}
      endIcon={endIcon}
      fullWidth={fullWidth}
      disableElevation
      sx={{
        ...styles[variant],
        borderRadius: "6px",
        fontWeight: 600,
        transition: "all 220ms ease",
        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );
}
