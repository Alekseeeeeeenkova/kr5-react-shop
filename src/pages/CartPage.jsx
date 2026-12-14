import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Paper,
  Box,
  Typography,
  Button,
  Stack,
  Divider,
  TextField,
  Alert,
  IconButton,
  Chip
} from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import PageIntro from '../components/PageIntro';
import LoadState from '../components/LoadState';
import { useShop } from '../context/ShopContext';
import { useProducts } from '../hooks/useProducts';
import { formatPrice, imageUrl, cartAmount, discountAmount } from '../utils/shop';

// Показываем позиции корзины и итог, даём изменить количество, удалить товар или применить промокод.
export default function CartPage() {
  const { cart, editQuantity, removeItem, promo, applyPromo, clearCart } =
    useShop();
  const { data: products, loading, error, retry } = useProducts();

  // Храним введённый код и сообщение о проверке. Применённый код берём из контекста.
  const [code, setCode] = useState('');
  const [promoMsg, setPromoMsg] = useState('');

  // Находим данные товара по идентификатору позиции. Так получаем актуальные название, цену и фото.
  const validRows = cart
    .map((row) => ({ row, product: products.find((p) => p.id === row.id) }))
    .filter((item) => item.product);
  const sum = cartAmount(cart, products || []);
  const discount = discountAmount(sum, promo);

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <PageIntro
        eyebrow="Покупки"
        title="Корзина"
        description="Изменяй количество товаров, применяй промокод и переходи к оформлению."
      />
      <LoadState {...{ loading, error, retry }} />
      {!loading &&
        !error &&
        (validRows.length === 0 ? (
          <Paper sx={{ p: 5, textAlign: 'center' }}>
            <Typography variant="h6">Корзина пока пустая</Typography>
            <Typography color="text.secondary" sx={{ my: 2 }}>
              Добавьте товары из каталога, чтобы продолжить оформление.
            </Typography>
            <Button component={Link} variant="contained" to="/catalog">
              Выбрать товары
            </Button>
          </Paper>
        ) : (
          <Stack direction={{ xs: 'column', md: 'row' }} gap={3} alignItems="start">
            <Stack sx={{ flex: 2, width: '100%' }} gap={2}>
              {validRows.map(({ row, product }) => (
                <Paper
                  key={`${row.id}-${row.variant}`}
                  sx={{
                    p: 2.5,
                    display: 'flex',
                    gap: 2,
                    alignItems: 'center',
                    flexWrap: 'wrap'
                  }}
                >
                  <Box
                    component="img"
                    src={imageUrl(product.colors?.[row.variant] || product.image)}
                    alt={product.title}
                    sx={{
                      width: 96,
                      height: 96,
                      objectFit: 'contain',
                      bgcolor: 'background.paper',
                      borderRadius: 2,
                      p: 1
                    }}
                  />
                  <Box sx={{ flex: 1, minWidth: 160 }}>
                    <Typography fontWeight={800}>{product.title}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {row.variant ? `Вариант: ${row.variant} · ` : ''}
                      {formatPrice(product.price)} за шт.
                    </Typography>
                    <Typography fontWeight={800} color="primary.main">
                      {formatPrice(product.price * row.quantity)}
                    </Typography>
                  </Box>
                  <Stack direction="row" alignItems="center" gap={1}>
                    <Button
                      aria-label={`Уменьшить ${product.title}`}
                      variant="outlined"
                      size="small"
                      onClick={() => editQuantity(row.id, row.variant, -1)}
                    >
                      −
                    </Button>
                    <Typography fontWeight={800}>{row.quantity}</Typography>
                    <Button
                      aria-label={`Увеличить ${product.title}`}
                      variant="outlined"
                      disabled={row.quantity >= 99}
                      size="small"
                      onClick={() => editQuantity(row.id, row.variant, 1)}
                    >
                      +
                    </Button>
                    <IconButton
                      aria-label={`Удалить ${product.title}`}
                      color="error"
                      onClick={() => removeItem(row.id, row.variant)}
                    >
                      <DeleteOutlineIcon />
                    </IconButton>
                  </Stack>
                </Paper>
              ))}
              <Button onClick={clearCart} color="error" sx={{ alignSelf: 'start' }}>
                Очистить корзину
              </Button>
            </Stack>
            <Paper sx={{ p: 3, flex: 1, width: '100%', minWidth: { md: 300 } }}>
              <Typography variant="h6" fontWeight={800}>
                Ваш заказ
              </Typography>
              <Divider sx={{ my: 2 }} />
              <Stack gap={1}>
                <Box display="flex" justifyContent="space-between">
                  <Typography>Товары</Typography>
                  <b>{formatPrice(sum)}</b>
                </Box>
                {discount > 0 && (
                  <Box display="flex" justifyContent="space-between">
                    <Typography>Скидка 10%</Typography>
                    <Typography color="success.main">
                      −{formatPrice(discount)}
                    </Typography>
                  </Box>
                )}
                <Divider />
                <Box display="flex" justifyContent="space-between">
                  <Typography fontWeight={800}>Итого без доставки</Typography>
                  <Typography fontWeight={900}>
                    {formatPrice(sum - discount)}
                  </Typography>
                </Box>
              </Stack>
              <Stack direction="row" gap={1} sx={{ my: 2 }}>
                <TextField
                  fullWidth
                  size="small"
                  label="Промокод"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
                <Button
                  variant="outlined"
                  onClick={() =>
                    setPromoMsg(
                      applyPromo(code)
                        ? 'Промокод применён: скидка 10%.'
                        : 'Промокод не найден. Попробуйте WTEAM52.'
                    )
                  }
                >
                  ОК
                </Button>
              </Stack>
              {promoMsg && (
                <Alert sx={{ mb: 2 }} severity={promo ? 'success' : 'warning'}>
                  {promoMsg}
                </Alert>
              )}
              <Button
                component={Link}
                to="/order"
                fullWidth
                variant="contained"
                size="large"
              >
                Оформить заказ
              </Button>
            </Paper>
          </Stack>
        ))}
    </Container>
  );
}
