import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Container,
  Grid,
  Box,
  Typography,
  Paper,
  Chip,
  Button,
  Stack,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Divider,
  Alert
} from '@mui/material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useProducts } from '../hooks/useProducts';
import { useShop } from '../context/ShopContext';
import LoadState from '../components/LoadState';
import { categories, formatPrice, imageUrl } from '../utils/shop';

// Получаем товар через props и показываем фото, характеристики и действия с ним.
function ProductDetails({ product }) {
  const { addToCart, favorites, toggleFavorite } = useShop();
  // Берём доступные цвета или размеры из товара и храним выбранный вариант в состоянии.
  const variants = product.colors
    ? Object.keys(product.colors)
    : product.sizes
      ? product.sizes.map(String)
      : [];
  const [variant, setVariant] = useState(variants[0] || '');
  const img = product.colors?.[variant] || product.image;

  return (
    <Grid container spacing={4}>
      <Grid size={{ xs: 12, md: 6 }}>
        <Paper
          sx={{
            height: { xs: 340, md: 480 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            p: 4,
            bgcolor: 'background.paper',
            border: '1px solid',
            borderColor: 'divider',
            isolation: 'isolate',
            overflow: 'hidden'
          }}
        >
          <Box
            component="img"
            src={imageUrl(img)}
            alt={product.title}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              mixBlendMode: 'multiply',
              // Если фото выходит за границы блока, скрываем пустые поля вокруг обуви.
              ...{
                7: { width: '98%', height: 'auto' },
                8: {
                  width: '132%',
                  height: 'auto',
                  maxWidth: 'none',
                  flexShrink: 0
                },
                9: {
                  width: '111%',
                  height: 'auto',
                  maxWidth: 'none',
                  flexShrink: 0
                }
              }[product.id]
            }}
          />
        </Paper>
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <Stack spacing={2}>
          <Typography variant="overline" color="primary.main" fontWeight={800}>
            {categories[product.category] || product.category}
          </Typography>
          <Typography
            variant="h3"
            component="h1"
            sx={{ fontWeight: 900, fontSize: { xs: 30, sm: 42 } }}
          >
            {product.title}
          </Typography>
          <Stack direction="row" gap={1}>
            <Chip
              label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
              color={product.isAvailable ? 'success' : 'default'}
            />
            <Chip label={`★ ${product.rating}`} variant="outlined" />
          </Stack>
          <Typography variant="h4" color="primary.main" fontWeight={900}>
            {formatPrice(product.price)}
          </Typography>
          <Typography color="text.secondary">{product.description}</Typography>
          {variants.length > 0 && (
            <FormControl size="small" sx={{ maxWidth: 260 }}>
              <InputLabel>{product.colors ? 'Цвет' : 'Размер'}</InputLabel>
              <Select
                label={product.colors ? 'Цвет' : 'Размер'}
                value={variant}
                onChange={(e) => setVariant(e.target.value)}
              >
                {variants.map((v) => (
                  <MenuItem key={v} value={v}>
                    {v}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
          <Stack direction="row" gap={1} flexWrap="wrap">
            <Button
              disabled={!product.isAvailable}
              variant="contained"
              startIcon={<AddShoppingCartIcon />}
              onClick={() => addToCart(product, variant)}
            >
              Добавить в корзину
            </Button>
            <Button
              variant="outlined"
              startIcon={
                favorites.includes(product.id) ? (
                  <FavoriteIcon />
                ) : (
                  <FavoriteBorderIcon />
                )
              }
              onClick={() => toggleFavorite(product.id)}
            >
              {favorites.includes(product.id) ? 'В избранном' : 'В избранное'}
            </Button>
          </Stack>
          <Divider />
          <Typography variant="h6" fontWeight={800}>
            Характеристики
          </Typography>
          <Box
            component="dl"
            sx={{
              m: 0,
              display: 'grid',
              gridTemplateColumns: 'minmax(120px,1fr) 1.4fr',
              gap: 1.5
            }}
          >
            {Object.entries(product.specifications || {}).map(([key, value]) => (
              <Box key={key} sx={{ display: 'contents' }}>
                <Typography component="dt" color="text.secondary">
                  {key}
                </Typography>
                <Typography component="dd" sx={{ m: 0, fontWeight: 700 }}>
                  {value}
                </Typography>
              </Box>
            ))}
          </Box>
          <Box>
            <Button component={Link} to="/catalog" sx={{ mt: 2 }}>
              ← Вернуться в каталог
            </Button>
          </Box>
        </Stack>
      </Grid>
    </Grid>
  );
}

// Страница динамического маршрута /catalog/:productId.
export default function ProductPage() {
  // useParams читает productId из текущего URL. По нему загружаем один товар.
  const { productId } = useParams();
  const { data: product, loading, error, retry } = useProducts(productId);

  // Если запрос завершился без ошибки, но товара нет, показываем предупреждение на этой странице.
  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <LoadState {...{ loading, error, retry }} />
      {!loading &&
        !error &&
        (product ? (
          <ProductDetails key={product.id} product={product} />
        ) : (
          <Alert
            severity="warning"
            action={
              <Button component={Link} to="/catalog">
                Каталог
              </Button>
            }
          >
            Товар не найден.
          </Alert>
        ))}
    </Container>
  );
}
