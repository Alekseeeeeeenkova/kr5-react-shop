import {
  Paper,
  Stack,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Switch
} from '@mui/material';
import { categories } from '../utils/shop';

// Получаем настройки каталога и функции их изменения через props.
// Сами значения фильтров хранятся на странице каталога.
export default function CatalogControls({
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort,
  inStock,
  setInStock
}) {
  return (
    <Paper sx={{ p: 2.5, mb: 3 }}>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        alignItems={{ md: 'center' }}
      >
        <TextField
          fullWidth
          size="small"
          label="Поиск по названию"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <FormControl size="small" sx={{ minWidth: 190 }}>
          <InputLabel>Категория</InputLabel>
          <Select
            label="Категория"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <MenuItem value="all">Все категории</MenuItem>
            {Object.entries(categories).map(([id, label]) => (
              <MenuItem key={id} value={id}>
                {label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 195 }}>
          <InputLabel>Сортировка</InputLabel>
          <Select
            label="Сортировка"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <MenuItem value="default">По умолчанию</MenuItem>
            <MenuItem value="price-asc">Сначала дешевле</MenuItem>
            <MenuItem value="price-desc">Сначала дороже</MenuItem>
            <MenuItem value="title">По названию</MenuItem>
            <MenuItem value="rating">По рейтингу</MenuItem>
          </Select>
        </FormControl>
        <FormControlLabel
          control={
            <Switch
              checked={inStock}
              onChange={(e) => setInStock(e.target.checked)}
            />
          }
          label="В наличии"
          sx={{ whiteSpace: 'nowrap' }}
        />
      </Stack>
    </Paper>
  );
}
