// ============================================================
// Reveal — anima a entrada de um bloco quando ele entra no
//          viewport (fade + slide-up via IntersectionObserver)
//
// Props:
//   delay    — atraso em ms antes da transição iniciar (default 0)
//   distance — deslocamento vertical inicial em px        (default 40)
//   duration — duração da transição em ms                (default 680)
//   sx       — sx extra passado ao Box wrapper
// ============================================================
import { useRef, useState, useEffect } from "react";
import { Box } from "@mui/material";

export default function Reveal({
  children,
  delay = 0,
  distance = 40,
  duration = 680,
  sx = {},
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Aciona ao entrar e reverte ao sair do viewport
    const obs = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.08 },
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <Box
      ref={ref}
      sx={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : `translateY(${distance}px)`,
        transition: `opacity ${duration}ms ease ${delay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        willChange: "opacity, transform",
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}
