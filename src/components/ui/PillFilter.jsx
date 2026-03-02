// ============================================================
// PillFilter — Chip de filtro padronizado
// ============================================================
import { Chip } from "@mui/material";

export default function PillFilter({ label, active, onClick }) {
  return (
    <Chip
      label={label}
      onClick={onClick}
      aria-pressed={active}
      variant={active ? "filled" : "outlined"}
      sx={{
        cursor: "pointer",
        borderColor: active ? "secondary.main" : "divider",
        bgcolor: active ? "secondary.main" : "transparent",
        color: active ? "#fff" : "text.secondary",
        fontWeight: 600,
        fontSize: "0.8rem",
        "&:hover": {
          bgcolor: active ? "secondary.dark" : "action.hover",
          borderColor: "secondary.main",
        },
        "&:focus-visible": {
          outline: "2px solid",
          outlineColor: "secondary.main",
          outlineOffset: "2px",
        },
      }}
    />
  );
}
