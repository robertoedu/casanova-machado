import { createTheme, alpha } from "@mui/material/styles";

// ============================================================
// PALETA — Concreto Quente + Bronze Estrutural
// Referências: concreto, aço, latão, papel de projeto
// ============================================================
const RAW = {
  // Concreto escuro — primário
  concrete:      "#18161A",   // quase-preto, concreto em sombra
  concreteLight: "#2C2A2F",   // concreto médio
  concreteDark:  "#0C0B0E",   // concreto profundo

  // Bronze estrutural — secundário (latão arquitetônico / cobre envelhecido)
  bronze:        "#9B7540",   // bronze quente
  bronzeLight:   "#B8924F",   // bronze claro / cobre
  bronzeDark:    "#7A5B2E",   // bronze escuro / mogno

  // Fundos — papel de projeto / linho / cimento claro
  linen:         "#F6F4EF",   // papel de projeto, creme quente
  linenDark:     "#EBE8E0",   // linho escuro / concreto claro
  white:         "#FFFFFF",

  // Texto
  ink:           "#1C1A17",   // tinta quente sobre papel

  // WhatsApp
  wa:            "#25D366",
  waDark:        "#1EBE5D",
};

const palette = {
  primary: {
    main: RAW.concrete,
    light: RAW.concreteLight,
    dark: RAW.concreteDark,
    contrastText: "#fff",
  },
  secondary: {
    main: RAW.bronze,
    light: RAW.bronzeLight,
    dark: RAW.bronzeDark,
    contrastText: "#fff",
  },
  background: {
    default: RAW.linen,
    paper: RAW.white,
    alt: RAW.linenDark,
  },
  text: {
    primary: RAW.ink,
    secondary: alpha(RAW.ink, 0.62),
    disabled: alpha(RAW.ink, 0.36),
  },
  whatsapp: {
    main: RAW.wa,
    dark: RAW.waDark,
    contrastText: "#fff",
  },
  divider: alpha(RAW.ink, 0.1),
};

// ============================================================
// TEMA
// ============================================================
const theme = createTheme({
  palette,

  // ── TIPOGRAFIA ──────────────────────────────────────────
  typography: {
    fontFamily: '"Inter", "Montserrat", system-ui, sans-serif',

    h1: {
      fontFamily: '"Playfair Display", Georgia, serif',
      fontWeight: 800,
      fontSize: "clamp(2.2rem, 5.5vw, 3.8rem)",
      lineHeight: 1.08,
      letterSpacing: "-0.025em",
    },
    h2: {
      fontFamily: '"Playfair Display", Georgia, serif',
      fontWeight: 700,
      fontSize: "clamp(1.7rem, 3.8vw, 2.8rem)",
      lineHeight: 1.13,
      letterSpacing: "-0.015em",
    },
    h3: {
      fontFamily: '"Playfair Display", Georgia, serif',
      fontWeight: 600,
      fontSize: "clamp(1.2rem, 2.6vw, 1.8rem)",
      lineHeight: 1.25,
    },
    h4: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 700,
      fontSize: "1.1rem",
      lineHeight: 1.35,
    },
    h5: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 600,
      fontSize: "0.95rem",
    },
    h6: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 600,
      fontSize: "0.875rem",
    },
    subtitle1: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 500,
      fontSize: "0.7rem",
      letterSpacing: "0.14em",
      textTransform: "uppercase",
    },
    body1: {
      fontFamily: '"Inter", sans-serif',
      fontSize: "1rem",
      lineHeight: 1.75,
    },
    body2: {
      fontFamily: '"Inter", sans-serif',
      fontSize: "0.9rem",
      lineHeight: 1.68,
    },
    caption: {
      fontFamily: '"Inter", sans-serif',
      fontSize: "0.75rem",
      letterSpacing: "0.04em",
    },
    button: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 600,
      fontSize: "0.875rem",
      letterSpacing: "0.01em",
      textTransform: "none",
    },
    overline: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 600,
      fontSize: "0.68rem",
      letterSpacing: "0.16em",
      textTransform: "uppercase",
    },
  },

  shape: { borderRadius: 8 },

  // ── OVERRIDES ────────────────────────────────────────────
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "*, *::before, *::after": { boxSizing: "border-box" },
        "html, body": { scrollBehavior: "smooth" },
        img: { maxWidth: "100%", display: "block" },
        "::selection": { background: alpha(RAW.bronze, 0.18) },
        ":focus-visible": {
          outline: `2px solid ${RAW.bronze}`,
          outlineOffset: "3px",
        },
      },
    },

    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 6,
          textTransform: "none",
          fontWeight: 600,
          transition: "all 220ms ease",
          "&:focus-visible": {
            outline: `2px solid ${RAW.bronze}`,
            outlineOffset: "3px",
          },
        },
        sizeLarge: { padding: "12px 28px", fontSize: "0.95rem" },
        sizeMedium: { padding: "9px 22px" },
        sizeSmall: { padding: "6px 14px", fontSize: "0.82rem" },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          transition: "transform 280ms ease, box-shadow 280ms ease",
          backgroundImage: "none",
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none" },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: '"Inter", sans-serif',
          fontWeight: 600,
          fontSize: "0.72rem",
          letterSpacing: "0.02em",
          transition: "all 200ms ease",
        },
      },
    },

    MuiTextField: {
      defaultProps: { variant: "outlined", size: "small" },
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 8,
            backgroundColor: RAW.white,
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: RAW.bronze,
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: RAW.bronze,
              borderWidth: "1px",
            },
            "&.Mui-focused": {
              boxShadow: `0 0 0 3px ${alpha(RAW.bronze, 0.14)}`,
            },
          },
        },
      },
    },

    MuiFab: {
      styleOverrides: {
        root: {
          boxShadow: "0 4px 20px rgba(0,0,0,0.18)",
          "&:focus-visible": {
            outline: `2px solid ${RAW.bronze}`,
            outlineOffset: "3px",
          },
        },
      },
    },

    MuiContainer: {
      defaultProps: { maxWidth: "lg" },
    },

    MuiAppBar: {
      styleOverrides: { root: { backgroundImage: "none" } },
    },
  },
});

export default theme;
