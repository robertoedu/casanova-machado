// ============================================================
// Navbar — sticky, blur, âncoras de scroll, Drawer mobile
// ============================================================
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Divider,
  Stack,
  Typography,
  useScrollTrigger,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { WHATSAPP_URL } from "../../constants";

const ROUTE_LINKS = [{ label: "Projetos", to: "/projetos" }];

const ANCHOR_LINKS = [
  { label: "Serviços", href: "/#servicos" },
  { label: "Quem somos", href: "/#quem-somos" },
  { label: "Manifesto", href: "/#manifesto" },
  { label: "Contato", href: "/#contato" },
];

const ALL_MOBILE = [
  { label: "Início", to: "/", isRoute: true },
  { label: "Projetos", to: "/projetos", isRoute: true },
  { label: "Serviços", href: "/#servicos" },
  { label: "Quem somos", href: "/#quem-somos" },
  { label: "Manifesto", href: "/#manifesto" },
  { label: "Contato", href: "/#contato" },
];

const linkSx = {
  color: "text.secondary",
  fontWeight: 500,
  fontSize: "0.875rem",
  px: 1.5,
  minWidth: 0,
  borderRadius: 1,
  textTransform: "none",
  "&:hover": { color: "primary.main", bgcolor: "transparent" },
  "&.active": {
    color: "primary.main",
    fontWeight: 700,
    "&::after": {
      content: '""',
      display: "block",
      height: "2px",
      bgcolor: "secondary.main",
      borderRadius: "1px",
      mt: "1px",
    },
  },
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 30 });

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          borderTop: "3px solid",
          borderTopColor: "secondary.main",
          bgcolor: scrolled
            ? "rgba(245,243,238,0.94)"
            : "rgba(245,243,238,0.98)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderBottom: "1px solid",
          borderBottomColor: "divider",
          transition: "background 300ms ease",
          color: "text.primary",
        }}
      >
        <Container>
          <Toolbar
            disableGutters
            sx={{ minHeight: { xs: 62, md: 70 }, gap: 0.5 }}
          >
            {/* ── LOGO ─────────────────── */}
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

            {/* ── LINKS DESKTOP ─────────── */}
            <Stack
              direction="row"
              alignItems="center"
              sx={{ display: { xs: "none", md: "flex" } }}
            >
              {ROUTE_LINKS.map(({ label, to }) => (
                <Button
                  key={to}
                  component={NavLink}
                  to={to}
                  sx={linkSx}
                >
                  {label}
                </Button>
              ))}
              {ANCHOR_LINKS.map(({ label, href }) => (
                <Button
                  key={href}
                  component="a"
                  href={href}
                  sx={linkSx}
                >
                  {label}
                </Button>
              ))}
            </Stack>

            {/* ── BOTÃO WA DESKTOP ─────── */}
            <Button
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              component="a"
              startIcon={<WhatsAppIcon sx={{ fontSize: "1rem !important" }} />}
              disableElevation
              aria-label="Solicitar orçamento pelo WhatsApp"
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

            {/* ── HAMBÚRGUER MOBILE ─────── */}
            <IconButton
              aria-label="Abrir menu de navegação"
              onClick={() => setOpen(true)}
              sx={{ display: { md: "none" }, ml: 0.5, color: "primary.main" }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* ── DRAWER MOBILE ─────────────────────────────────── */}
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{
          sx: { width: 290, bgcolor: "background.default" },
        }}
      >
        {/* Header */}
        <Box
          sx={{
            px: 2.5,
            py: 1.75,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          <Typography
            sx={{
              fontFamily: '"Playfair Display", serif',
              fontWeight: 800,
              fontSize: "1rem",
              color: "primary.main",
            }}
          >
            Casanova Machado
          </Typography>
          <IconButton
            aria-label="Fechar menu"
            onClick={() => setOpen(false)}
            size="small"
            sx={{ color: "text.secondary" }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        {/* Links */}
        <List sx={{ pt: 1.5, px: 1 }}>
          {ALL_MOBILE.map(({ label, to, href, isRoute }) => (
            <ListItemButton
              key={href || to}
              component={isRoute ? NavLink : "a"}
              to={isRoute ? to : undefined}
              href={!isRoute ? href : undefined}
              onClick={() => setOpen(false)}
              sx={{
                borderRadius: 1.5,
                mb: 0.25,
                "&.active": { color: "secondary.main", bgcolor: "rgba(47,93,80,0.07)" },
              }}
            >
              <ListItemText
                primary={label}
                primaryTypographyProps={{
                  fontSize: "0.97rem",
                  fontWeight: 500,
                  fontFamily: '"Inter", sans-serif',
                }}
              />
            </ListItemButton>
          ))}
        </List>

        <Divider sx={{ mx: 2.5, my: 1 }} />

        <Box sx={{ px: 2.5, pb: 3 }}>
          <Button
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            component="a"
            fullWidth
            startIcon={<WhatsAppIcon />}
            disableElevation
            sx={{
              bgcolor: "#25D366",
              color: "#fff",
              fontWeight: 600,
              textTransform: "none",
              borderRadius: "6px",
              py: 1.25,
              "&:hover": { bgcolor: "#1EBE5D" },
            }}
          >
            Solicitar orçamento
          </Button>
        </Box>
      </Drawer>
    </>
  );
}
