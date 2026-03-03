// ============================================================
// PageIntro — tela de abertura cinematográfica
//
// Sequência:
//  200ms  → logo desliza para cima (overflow hidden)
//  750ms  → linha bronze expande do centro
//  1300ms → tagline aparece
//  2400ms → painel superior sobe, inferior desce (split reveal)
//  3200ms → onDone() — componente é desmontado
// ============================================================
import { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";

export default function PageIntro({ onDone }) {
  const [logoUp, setLogoUp] = useState(false); // logo sobe
  const [lineOn, setLineOn] = useState(false); // linha expande
  const [tagOn, setTagOn] = useState(false); // tagline aparece
  const [exiting, setExiting] = useState(false); // painéis saem

  useEffect(() => {
    // Bloqueia scroll enquanto a intro está ativa
    document.body.style.overflow = "hidden";

    const t1 = setTimeout(() => setLogoUp(true), 200);
    const t2 = setTimeout(() => setLineOn(true), 750);
    const t3 = setTimeout(() => setTagOn(true), 1300);
    const t4 = setTimeout(() => setExiting(true), 2400);
    const t5 = setTimeout(() => {
      document.body.style.overflow = "";
      onDone();
    }, 3200);

    return () => {
      [t1, t2, t3, t4, t5].forEach(clearTimeout);
      document.body.style.overflow = "";
    };
  }, [onDone]);

  // Easing de saída cinematográfico
  const splitTransition = "transform 750ms cubic-bezier(0.76, 0, 0.24, 1)";

  return (
    <>
      {/* ── PAINEL SUPERIOR ──────────────────────────── */}
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "50%",
          bgcolor: "#18161A",
          zIndex: 9999,
          transform: exiting ? "translateY(-100%)" : "translateY(0)",
          transition: splitTransition,
        }}
      />

      {/* ── PAINEL INFERIOR ──────────────────────────── */}
      <Box
        sx={{
          position: "fixed",
          bottom: 0,
          left: 0,
          width: "100%",
          height: "50%",
          bgcolor: "#18161A",
          zIndex: 9999,
          transform: exiting ? "translateY(100%)" : "translateY(0)",
          transition: splitTransition,
        }}
      />

      {/* ── CONTEÚDO CENTRAL ─────────────────────────── */}
      <Box
        sx={{
          position: "fixed",
          inset: 0,
          zIndex: 10000,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          opacity: exiting ? 0 : 1,
          transition: "opacity 350ms ease",
          gap: 0,
        }}
      >
        {/* Clipe: esconde o texto abaixo da linha de corte */}
        <Box sx={{ overflow: "hidden", pb: "4px" }}>
          <Typography
            sx={{
              fontFamily: '"Playfair Display", serif',
              fontWeight: 800,
              fontSize: { xs: "clamp(1.6rem, 7vw, 3.2rem)" },
              color: "#fff",
              letterSpacing: "0.02em",
              lineHeight: 1,
              transform: logoUp ? "translateY(0)" : "translateY(110%)",
              transition: "transform 780ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            Casanova Machado
          </Typography>
        </Box>

        {/* Linha bronze */}
        <Box
          sx={{
            height: "2px",
            borderRadius: "1px",
            bgcolor: "#9B7540",
            mt: "16px",
            mb: "16px",
            width: lineOn ? { xs: "200px", md: "320px" } : "0px",
            transition: "width 600ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />

        {/* Tagline */}
        <Box sx={{ overflow: "hidden" }}>
          <Typography
            sx={{
              fontFamily: '"Inter", sans-serif',
              fontWeight: 400,
              fontSize: { xs: "0.65rem", md: "0.75rem" },
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.45)",
              transform: tagOn ? "translateY(0)" : "translateY(120%)",
              transition: "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            Arquitetura &amp; Engenharia
          </Typography>
        </Box>
      </Box>
    </>
  );
}
