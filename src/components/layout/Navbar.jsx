// ============================================================
// Navbar — sticky, blur, âncoras de scroll, seção ativa,
//          Drawer mobile personalizado (dark editorial)
// ============================================================
import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Button,
  IconButton,
  Drawer,
  Divider,
  Stack,
  Typography,
  useScrollTrigger,
  alpha,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { WHATSAPP_URL } from "../../constants";

const ANCHOR_LINKS = [
  { label: "Serviços", href: "/#servicos", id: "servicos" },
  { label: "Quem somos", href: "/#quem-somos", id: "quem-somos" },
  { label: "Manifesto", href: "/#manifesto", id: "manifesto" },
  { label: "Contato", href: "/#contato", id: "contato" },
];

const MOBILE_NAV = [
  { label: "Início", to: "/", isRoute: true },
  { label: "Projetos", to: "/projetos", isRoute: true },
  ...ANCHOR_LINKS.map(({ label, href }) => ({ label, href })),
];

// Hook: retorna id da seção visível no viewport
function useActiveSection() {
  const [active, setActive] = useState("");
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname !== "/") return;

    const ids = ANCHOR_LINKS.map((l) => l.id);
    const observers = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [pathname]);

  // Deriva o valor: fora da home nenhuma seção está ativa
  return pathname === "/" ? active : "";
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 30 });
  const activeSection = useActiveSection();

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          borderTop: "3px solid",
          borderTopColor: "secondary.main",
          bgcolor: scrolled ? alpha("#F6F4EF", 0.95) : alpha("#F6F4EF", 0.99),
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: "1px solid",
          borderBottomColor: "divider",
          transition: "background 350ms ease, box-shadow 350ms ease",
          boxShadow: scrolled ? "0 2px 24px rgba(28,26,23,0.07)" : "none",
          color: "text.primary",
        }}
      >
        <Container>
          <Toolbar
            disableGutters
            sx={{ minHeight: { xs: 62, md: 70 }, gap: 0.5 }}
          >
            {/* LOGO */}
            <Box
              component={Link}
              to="/"
              sx={{ textDecoration: "none", mr: "auto", flexShrink: 0 }}
            >
              <Typography
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  fontWeight: 800,
                  fontSize: { xs: "0.97rem", md: "1.05rem" },
                  color: "primary.main",
                  lineHeight: 1.1,
                }}
              >
                Casanova Machado
              </Typography>
              <Typography
                sx={{
                  display: "block",
                  fontSize: "0.56rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "text.disabled",
                  fontFamily: '"Inter", sans-serif',
                  fontWeight: 500,
                  mt: "2px",
                }}
              >
                Arquitetura &amp; Engenharia
              </Typography>
            </Box>

            {/* LINKS DESKTOP */}
            <Stack
              direction="row"
              alignItems="center"
              sx={{ display: { xs: "none", md: "flex" } }}
            >
              <Button
                component={NavLink}
                to="/projetos"
                sx={{
                  color: "text.secondary",
                  fontWeight: 500,
                  fontSize: "0.875rem",
                  px: 1.5,
                  borderRadius: 1,
                  textTransform: "none",
                  "&:hover": { color: "primary.main", bgcolor: "transparent" },
                  "&.active": { color: "primary.main", fontWeight: 700 },
                }}
              >
                Projetos
              </Button>

              {ANCHOR_LINKS.map(({ label, href, id }) => {
                const isActive = activeSection === id;
                return (
                  <Box key={id} sx={{ position: "relative" }}>
                    <Button
                      component="a"
                      href={href}
                      sx={{
                        color: isActive ? "primary.main" : "text.secondary",
                        fontWeight: isActive ? 700 : 500,
                        fontSize: "0.875rem",
                        px: 1.5,
                        borderRadius: 1,
                        textTransform: "none",
                        transition: "color 250ms ease",
                        "&:hover": {
                          color: "primary.main",
                          bgcolor: "transparent",
                        },
                      }}
                    >
                      {label}
                    </Button>
                    {/* Indicador sublinear animado */}
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: 4,
                        left: "50%",
                        transform: isActive
                          ? "translateX(-50%) scaleX(1)"
                          : "translateX(-50%) scaleX(0)",
                        transformOrigin: "center",
                        width: "60%",
                        height: "2px",
                        borderRadius: "1px",
                        bgcolor: "secondary.main",
                        transition:
                          "transform 320ms cubic-bezier(0.4, 0, 0.2, 1)",
                      }}
                    />
                  </Box>
                );
              })}
            </Stack>

            {/* BOTÃO WHATSAPP DESKTOP */}
            <Button
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              component="a"
              startIcon={<WhatsAppIcon sx={{ fontSize: "1rem !important" }} />}
              disableElevation
              sx={{
                display: { xs: "none", md: "inline-flex" },
                ml: 2,
                bgcolor: "#25D366",
                color: "#fff",
                fontWeight: 600,
                fontSize: "0.82rem",
                px: 2,
                py: "8px",
                borderRadius: "6px",
                textTransform: "none",
                flexShrink: 0,
                transition: "all 220ms ease",
                "&:hover": {
                  bgcolor: "#1EBE5D",
                  boxShadow: "0 4px 16px rgba(37,211,102,0.32)",
                  transform: "translateY(-1px)",
                },
              }}
            >
              Solicitar orçamento
            </Button>

            {/* HAMBÚRGUER MOBILE */}
            <IconButton
              aria-label="Abrir menu"
              onClick={() => setOpen(true)}
              sx={{ display: { md: "none" }, ml: 0.5, color: "primary.main" }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* DRAWER MOBILE dark editorial */}
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        transitionDuration={{ enter: 380, exit: 280 }}
        PaperProps={{
          sx: {
            width: 300,
            bgcolor: "#18161A",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            borderLeft: "3px solid",
            borderColor: "secondary.main",
          },
        }}
      >
        {/* HEADER */}
        <Box
          sx={{
            px: 3,
            pt: 3,
            pb: 2.5,
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <Box>
            <Typography
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontWeight: 800,
                fontSize: "1.1rem",
                color: "#fff",
                lineHeight: 1.15,
              }}
            >
              Casanova Machado
            </Typography>
            <Typography
              sx={{
                fontSize: "0.6rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "secondary.main",
                fontWeight: 600,
                mt: "4px",
              }}
            >
              Arquitetura &amp; Engenharia
            </Typography>
          </Box>
          <IconButton
            aria-label="Fechar menu"
            onClick={() => setOpen(false)}
            size="small"
            sx={{
              color: "rgba(255,255,255,0.4)",
              mt: "-2px",
              "&:hover": { color: "#fff", bgcolor: "rgba(255,255,255,0.06)" },
            }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        {/* LABEL NAVEGAÇÃO */}
        <Box sx={{ px: 3, pt: 3 }}>
          <Typography
            sx={{
              fontSize: "0.6rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.22)",
              fontWeight: 600,
              mb: 1.5,
            }}
          >
            Navegação
          </Typography>
        </Box>

        {/* LINKS */}
        <Box sx={{ px: 2, flex: 1 }}>
          {MOBILE_NAV.map(({ label, to, href, isRoute }) => {
            const id = ANCHOR_LINKS.find((a) => a.href === href)?.id;
            const isActive = id ? activeSection === id : false;
            return (
              <Box
                key={href || to}
                component={isRoute ? NavLink : "a"}
                to={isRoute ? to : undefined}
                href={!isRoute ? href : undefined}
                onClick={() => setOpen(false)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  px: 2,
                  py: 1.4,
                  mb: 0.5,
                  borderRadius: 2,
                  textDecoration: "none",
                  cursor: "pointer",
                  bgcolor: isActive ? alpha("#9B7540", 0.15) : "transparent",
                  border: "1px solid",
                  borderColor: isActive
                    ? alpha("#9B7540", 0.35)
                    : "transparent",
                  transition: "all 220ms ease",
                  "&:hover": {
                    bgcolor: "rgba(255,255,255,0.05)",
                    borderColor: "rgba(255,255,255,0.08)",
                  },
                  "&.active": {
                    bgcolor: alpha("#9B7540", 0.15),
                    borderColor: alpha("#9B7540", 0.35),
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.97rem",
                    fontWeight: isActive ? 700 : 400,
                    color: isActive
                      ? "secondary.light"
                      : "rgba(255,255,255,0.72)",
                    fontFamily: '"Inter", sans-serif',
                    transition: "color 220ms ease",
                  }}
                >
                  {label}
                </Typography>
                <ArrowForwardIcon
                  sx={{
                    fontSize: "0.85rem",
                    color: isActive
                      ? "secondary.main"
                      : "rgba(255,255,255,0.2)",
                    transition: "all 220ms ease",
                    transform: isActive ? "translateX(2px)" : "none",
                  }}
                />
              </Box>
            );
          })}
        </Box>

        {/* RODAPÉ */}
        <Box sx={{ px: 2.5, pt: 2, pb: 3 }}>
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", mb: 3 }} />
          <Typography
            sx={{
              fontSize: "0.72rem",
              color: "rgba(255,255,255,0.22)",
              fontStyle: "italic",
              fontFamily: '"Playfair Display", serif',
              lineHeight: 1.6,
              px: 0.5,
            }}
          >
            "Do conceito ao acabamento, com arquitetura e engenharia
            integradas."
          </Typography>
        </Box>
      </Drawer>
    </>
  );
}
