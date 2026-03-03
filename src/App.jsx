import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider, CssBaseline, Fab, Tooltip } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import LandingPage from "./pages/LandingPage";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import PageIntro from "./components/ui/PageIntro";
import theme from "./theme/theme";
import { WHATSAPP_URL } from "./constants";

export default function App() {
  // Mostra a intro apenas uma vez por sessão de navegador
  const [introDone, setIntroDone] = useState(
    () => sessionStorage.getItem("cm_intro") === "1",
  );

  function handleIntroDone() {
    sessionStorage.setItem("cm_intro", "1");
    setIntroDone(true);
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {!introDone && <PageIntro onDone={handleIntroDone} />}
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/projetos" element={<ProjectsPage />} />
          <Route path="/projetos/:slug" element={<ProjectDetailPage />} />
        </Routes>
        <Footer />
        <Analytics />

        {/* FAB WhatsApp flutuante — fixo bottom-right */}
        <Tooltip title="Solicitar orçamento" placement="left">
          <Fab
            component="a"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Solicitar orçamento pelo WhatsApp"
            sx={{
              position: "fixed",
              bottom: { xs: 20, md: 28 },
              right: { xs: 20, md: 28 },
              bgcolor: "#25D366",
              color: "#fff",
              zIndex: 1500,
              boxShadow: "0 6px 24px rgba(37,211,102,0.50)",
              transition:
                "transform 220ms ease, background-color 220ms ease, box-shadow 220ms ease",
              "&:hover": {
                bgcolor: "#1EBE5D",
                transform: "scale(1.1)",
                boxShadow: "0 10px 32px rgba(37,211,102,0.55)",
              },
            }}
          >
            <WhatsAppIcon />
          </Fab>
        </Tooltip>
      </BrowserRouter>
    </ThemeProvider>
  );
}
