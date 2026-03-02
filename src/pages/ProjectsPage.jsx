// ============================================================
// ProjectsPage — busca + filtros por categoria + grade flexWrap
// ============================================================
import { useState, useMemo } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Stack,
  InputAdornment,
  IconButton,
  Chip,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import { projects } from "../data/projects";
import ProjectCard from "../components/projects/ProjectCard";

const CATEGORIES = [
  "Todos",
  ...new Set(projects.map((p) => p.category).filter(Boolean)),
];

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Todos");

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        (p.short && p.short.toLowerCase().includes(search.toLowerCase()));
      const matchFilter = filter === "Todos" || p.category === filter;
      return matchSearch && matchFilter;
    });
  }, [search, filter]);

  return (
    <Box
      component="main"
      sx={{ bgcolor: "background.default", minHeight: "100vh" }}
    >
      {/* ── HEADER ──────────────────────────────────────── */}
      <Box
        sx={{
          bgcolor: "primary.main",
          pt: { xs: 10, md: 13 },
          pb: { xs: 5, md: 7 },
        }}
      >
        <Container>
          <Typography
            variant="overline"
            sx={{ color: "rgba(255,255,255,0.35)", display: "block", mb: 1 }}
          >
            Portfólio
          </Typography>
          <Typography
            variant="h2"
            sx={{
              color: "#fff",
              fontFamily: '"Playfair Display", serif',
              mb: 1.5,
            }}
          >
            Nossos projetos
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "rgba(255,255,255,0.5)", maxWidth: 520 }}
          >
            Residências, escritórios e reformas desenvolvidos com rigor técnico
            e identidade própria.
          </Typography>
        </Container>
      </Box>

      <Container sx={{ py: { xs: 5, md: 7 } }}>
        {/* ── TOOLBAR ─────────────────────────────────── */}
        <Box sx={{ mb: 4 }}>
          {/* Busca */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ sm: "center" }}
            spacing={2}
            sx={{ mb: 2.5 }}
          >
            <TextField
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar projetos..."
              size="small"
              sx={{ width: { xs: "100%", sm: 300 } }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon
                      sx={{ fontSize: "1.1rem", color: "text.disabled" }}
                    />
                  </InputAdornment>
                ),
                endAdornment: search ? (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      aria-label="Limpar busca"
                      onClick={() => setSearch("")}
                    >
                      <ClearIcon sx={{ fontSize: "1rem" }} />
                    </IconButton>
                  </InputAdornment>
                ) : null,
              }}
            />
            <Typography
              variant="body2"
              sx={{ color: "text.disabled", whiteSpace: "nowrap" }}
            >
              {filtered.length}{" "}
              {filtered.length === 1 ? "resultado" : "resultados"}
            </Typography>
          </Stack>

          {/* Chips de filtro */}
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {CATEGORIES.map((c) => {
              const isActive = filter === c;
              return (
                <Chip
                  key={c}
                  label={c}
                  onClick={() => setFilter(c)}
                  aria-pressed={isActive}
                  sx={{
                    cursor: "pointer",
                    bgcolor: isActive ? "secondary.main" : "background.paper",
                    color: isActive ? "#fff" : "text.secondary",
                    border: "1px solid",
                    borderColor: isActive ? "secondary.main" : "divider",
                    fontWeight: isActive ? 700 : 500,
                    transition: "all 200ms ease",
                    "&:hover": {
                      bgcolor: isActive ? "secondary.dark" : "background.alt",
                    },
                  }}
                />
              );
            })}
          </Stack>
        </Box>

        {/* ── GRADE ────────────────────────────────────── */}
        {filtered.length > 0 ? (
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 2.5,
            }}
          >
            {filtered.map((p) => (
              <Box
                key={p.slug}
                sx={{
                  flex: {
                    xs: "1 1 100%",
                    sm: "1 1 calc(50% - 10px)",
                    md: "1 1 calc(33.33% - 14px)",
                  },
                  minWidth: 0,
                }}
              >
                <ProjectCard project={p} />
              </Box>
            ))}
          </Box>
        ) : (
          /* Empty state */
          <Box
            sx={{
              py: 10,
              textAlign: "center",
              border: "1px dashed",
              borderColor: "divider",
              borderRadius: 3,
            }}
          >
            <Typography variant="h4" sx={{ mb: 1, color: "text.secondary" }}>
              Nenhum projeto encontrado
            </Typography>
            <Typography variant="body2" sx={{ color: "text.disabled", mb: 3 }}>
              Tente outros termos ou remova os filtros.
            </Typography>
            <Chip
              label="Limpar filtros"
              onClick={() => {
                setSearch("");
                setFilter("Todos");
              }}
              sx={{
                cursor: "pointer",
                bgcolor: "secondary.main",
                color: "#fff",
              }}
            />
          </Box>
        )}
      </Container>
    </Box>
  );
}
