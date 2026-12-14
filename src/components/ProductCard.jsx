import { useState } from 'react';
import {
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Typography,
  Button,
  Chip,
  Box,
  Select,
  MenuItem,
  IconButton,
  Tooltip
} from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { categories, formatPrice, imageUrl } from '../utils/shop';

// Карточка получает один товар через props и берёт действия с корзиной и избранным из контекста.
export default function ProductCard({ product }) {
  const { addToCart, favorites, toggleFavorite } = useShop();
  // Готовим список цветов или размеров и храним выбор для этой карточки.
  const variants = product.colors
    ? Object.keys(product.colors)
    : product.sizes
      ? product.sizes.map(String)
      : [];
  const [variant, setVariant] = useState(variants[0] || '');
  // Если у выбранного цвета есть своё фото, показываем его.
  const activeImage = product.colors?.[variant] || product.image;
  const favorite = favorites.includes(product.id);

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}
    >
      <Box
        sx={{
          position: 'relative',
          bgcolor: 'background.paper',
          isolation: 'isolate',
          height: 218,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 2,
          overflow: 'hidden'
        }}
      >
        <CardMedia
          component="img"
          image={imageUrl(activeImage)}
          alt={product.title}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            mixBlendMode: 'multiply',
            // Выравниваем видимую ширину обуви с учётом полей на исходных фото.
            ...{
              7: { width: '72%', height: 'auto' },
              8: { width: '97%', height: 'auto' },
              9: { width: '82%', height: 'auto' }
            }[product.id]
          }}
        />
        <Tooltip title={favorite ? 'Убрать из избранного' : 'В избранное'}>
          <IconButton
            aria-label={favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
            onClick={() => toggleFavorite(product.id)}
            sx={{
              position: 'absolute',
              top: 10,
              right: 10,
              bgcolor: 'white',
              boxShadow: 1
            }}
          >
            {favorite ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
          </IconButton>
        </Tooltip>
        {product.badge && (
          <Chip
            size="small"
            label={product.badge}
            sx={{
              position: 'absolute',
              top: 12,
              left: 12,
              bgcolor: 'secondary.light',
              fontWeight: 700
            }}
          />
        )}
      </Box>
      <CardContent
        sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1 }}
      >
        <Typography variant="caption" color="primary.main" fontWeight={800}>
          {categories[product.category] || product.category}
        </Typography>
        <Typography
          variant="h6"
          component="h2"
          sx={{ fontWeight: 800, fontSize: 18, lineHeight: 1.28, minHeight: 47 }}
        >
          {product.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
          {product.description}
        </Typography>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Typography variant="h6" fontWeight={900}>
            {formatPrice(product.price)}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            ★ {product.rating}
          </Typography>
        </Box>
        <Chip
          size="small"
          sx={{ alignSelf: 'start' }}
          color={product.isAvailable ? 'success' : 'default'}
          label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
          variant="outlined"
        />
        {variants.length > 0 && (
          <Select
            size="small"
            aria-label={product.colors ? 'Цвет' : 'Размер'}
            value={variant}
            onChange={(e) => setVariant(e.target.value)}
          >
            {variants.map((v) => (
              <MenuItem key={v} value={v}>
                {product.colors ? `Цвет: ${v}` : `Размер: ${v}`}
              </MenuItem>
            ))}
          </Select>
        )}
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
        <Button
          fullWidth
          size="small"
          variant="outlined"
          component={Link}
          to={`/catalog/${product.id}`}
        >
          Подробнее
        </Button>
        <Button
          fullWidth
          size="small"
          variant="contained"
          disabled={!product.isAvailable}
          startIcon={<AddShoppingCartIcon />}
          onClick={() => addToCart(product, variant)}
        >
          В корзину
        </Button>
      </CardActions>
    </Card>
  );
}
