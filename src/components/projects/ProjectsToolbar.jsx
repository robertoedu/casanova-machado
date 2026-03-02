// ============================================================
// ProjectsToolbar — busca + filtros por categoria + contador
// ============================================================
import {
  Box,
  TextField,
  Typography,
  Stack,
  InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import PillFilter from "../ui/PillFilter";

export default function ProjectsToolbar({
  search,
  setSearch,
  filter,
  setFilter,
  categories,
  total,
}) {
  return (
    <Box
      sx={{
        mb: 4,
        pb: 3,
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      {/* Linha superior: busca + contador */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ sm: "center" }}
        justifyContent="space-between"
        spacing={2}
        sx={{ mb: 2.5 }}
      >
        <TextField
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar projetos..."
          size="small"
          sx={{ width: { xs: "100%", sm: 280 } }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon
                  sx={{ fontSize: "1.1rem", color: "text.disabled" }}
                />
              </InputAdornment>
            ),
          }}
        />
        <Typography
          variant="body2"
          sx={{ color: "text.disabled", whiteSpace: "nowrap" }}
        >
          {total} {total === 1 ? "projeto" : "projetos"}
        </Typography>
      </Stack>

      {/* Filtros por categoria */}
      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        <PillFilter
          label="Todos"
          active={filter === ""}
          onClick={() => setFilter("")}
        />
        {categories.map((c) => (
          <PillFilter
            key={c}
            label={c}
            active={filter === c}
            onClick={() => setFilter(c)}
          />
        ))}
      </Stack>
    </Box>
  );
}
