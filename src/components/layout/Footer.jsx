// ============================================================
// Footer — endereço, redes sociais, copyright
// ============================================================
import {
  Box,
  Container,
  Typography,
  Stack,
  IconButton,
  Divider,
} from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import { Link } from "react-router-dom";
import { WHATSAPP_URL, INSTAGRAM_URL, INSTAGRAM_HANDLE } from "../../constants";

const LINKS = [
  { label: "Início", to: "/" },
  { label: "Projetos", to: "/projetos" },
  { label: "Serviços", href: "/#servicos" },
  { label: "Quem somos", href: "/#quem-somos" },
  { label: "Manifesto", href: "/#manifesto" },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "primary.main",
        color: "rgba(255,255,255,0.55)",
        pt: 6,
        pb: 4,
      }}
    >
      <Container>
        {/* ── TOPO ───────────────────────────────────────── */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: { xs: 4, md: 0 },
            pb: 5,
          }}
        >
          {/* Identidade */}
          <Box sx={{ flex: { xs: "1 1 100%", md: "0 0 35%" }, pr: { md: 6 } }}>
            <Typography
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontWeight: 800,
                fontSize: "1.15rem",
                color: "#fff",
                mb: 0.5,
              }}
            >
              Casanova Machado
            </Typography>
            <Typography
              variant="caption"
              sx={{
                display: "block",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.3)",
                mb: 2.5,
              }}
            >
              Arquitetura &amp; Engenharia
            </Typography>

            <Stack
              direction="row"
              alignItems="flex-start"
              spacing={1}
              sx={{ mb: 2 }}
            >
              <LocationOnOutlinedIcon
                sx={{
                  fontSize: "1rem",
                  mt: "1px",
                  flexShrink: 0,
                  color: "secondary.light",
                }}
              />
              <Typography
                variant="body2"
                sx={{ color: "rgba(255,255,255,0.45)", lineHeight: 1.6 }}
              >
                Porto Alegre, RS
                <br />
                Atendemos RS e SC
              </Typography>
            </Stack>

            {/* Redes */}
            <Stack direction="row" spacing={0.5} sx={{ mt: 1 }}>
              <IconButton
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${INSTAGRAM_HANDLE}`}
                size="small"
                sx={{
                  color: "rgba(255,255,255,0.45)",
                  "&:hover": {
                    color: "#fff",
                    bgcolor: "rgba(255,255,255,0.07)",
                  },
                }}
              >
                <InstagramIcon fontSize="small" />
              </IconButton>
              <IconButton
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                size="small"
                sx={{
                  color: "rgba(255,255,255,0.45)",
                  "&:hover": {
                    color: "#25D366",
                    bgcolor: "rgba(37,211,102,0.1)",
                  },
                }}
              >
                <WhatsAppIcon fontSize="small" />
              </IconButton>
            </Stack>
          </Box>

          {/* Links de navegação */}
          <Box sx={{ flex: { xs: "1 1 44%", md: "0 0 25%" } }}>
            <Typography
              variant="subtitle1"
              sx={{
                color: "rgba(255,255,255,0.3)",
                mb: 2,
                fontSize: "0.65rem",
              }}
            >
              Navegação
            </Typography>
            <Stack spacing={1.25}>
              {LINKS.map(({ label, to, href }) => (
                <Typography
                  key={label}
                  component={to ? Link : "a"}
                  to={to}
                  href={href}
                  variant="body2"
                  sx={{
                    color: "rgba(255,255,255,0.5)",
                    textDecoration: "none",
                    display: "block",
                    transition: "color 200ms",
                    "&:hover": { color: "#fff" },
                  }}
                >
                  {label}
                </Typography>
              ))}
            </Stack>
          </Box>

          {/* Contato */}
          <Box sx={{ flex: { xs: "1 1 44%", md: "1 1 0" } }}>
            <Typography
              variant="subtitle1"
              sx={{
                color: "rgba(255,255,255,0.3)",
                mb: 2,
                fontSize: "0.65rem",
              }}
            >
              Contato
            </Typography>
            <Typography
              variant="body2"
              sx={{ mb: 1, color: "rgba(255,255,255,0.5)" }}
            >
              {INSTAGRAM_HANDLE}
            </Typography>
            <Typography
              component="a"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="body2"
              sx={{
                color: "#25D366",
                textDecoration: "none",
                display: "block",
                transition: "opacity 200ms",
                "&:hover": { opacity: 0.75 },
              }}
            >
              Falar no WhatsApp →
            </Typography>
          </Box>
        </Box>

        {/* ── RODAPÉ ─────────────────────────────────────── */}
        <Divider sx={{ borderColor: "rgba(255,255,255,0.07)", mb: 3 }} />
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ sm: "center" }}
          spacing={1}
        >
          <Typography
            variant="caption"
            sx={{ color: "rgba(255,255,255,0.22)" }}
          >
            © {new Date().getFullYear()} Casanova Machado Arquitetura &amp;
            Engenharia · Todos os direitos reservados
          </Typography>
          <Typography
            variant="caption"
            sx={{ color: "rgba(255,255,255,0.18)" }}
          >
            Porto Alegre · RS
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
