import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Grid,
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Button,
  Alert,
  Divider,
  Box
} from '@mui/material';
import PageIntro from '../components/PageIntro';
import FormField from '../components/FormField';
import LoadState from '../components/LoadState';
import { useProducts } from '../hooks/useProducts';
import { useShop } from '../context/ShopContext';
import {
  cartAmount,
  discountAmount,
  deliveryNames,
  deliveryPrices,
  formatPrice
} from '../utils/shop';
import { validateOrderForm } from '../utils/formValidation';

const DRAFT_KEY = 'volleypoint-kr5-order-draft';
const initial = {
  name: '',
  email: '',
  phone: '',
  product: '',
  comment: '',
  delivery: 'pickup',
  address: '',
  agreement: false
};

// Восстанавливаем черновик и просим подтвердить согласие заново.
function readDraft() {
  try {
    const saved = JSON.parse(localStorage.getItem(DRAFT_KEY));
    return saved && typeof saved === 'object'
      ? { ...initial, ...saved, agreement: false }
      : initial;
  } catch {
    return initial;
  }
}

// Страница учебной заявки с контактами, доставкой и расчётом суммы.
export default function OrderPage() {
  const navigate = useNavigate();
  const { cart, promo, finishOrder } = useShop();
  const { data: products, loading, error, retry } = useProducts();

  // Поля управляемые: их значения берутся из formData, а изменения идут через setFormData.
  // Отдельно храним ошибки и состояние оформления.
  const [formData, setFormData] = useState(readDraft);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Сохраняем черновик в браузере, пока заявка не оформлена.
  useEffect(() => {
    if (!sent)
      localStorage.setItem(
        DRAFT_KEY,
        JSON.stringify({ ...formData, agreement: false })
      );
  }, [formData, sent]);

  // По name определяем поле. Для флажка берём checked, для остальных полей — value.
  // При редактировании убираем прежнюю ошибку этого поля.
  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  }

  // Проверяем поля через validateOrderForm и передаём ошибки в интерфейс.
  // При любой ошибке останавливаем оформление.
  function handleSubmit(event) {
    event.preventDefault();
    const checked = validateOrderForm(formData, cart.length);
    setErrors(checked);
    if (Object.keys(checked).length) return;
    setSubmitting(true); // Учебное оформление проходит без отправки на сервер.
    // При успехе очищаем корзину и черновик, сбрасываем форму и показываем подтверждение.
    finishOrder();
    localStorage.removeItem(DRAFT_KEY);
    setFormData(initial);
    setSent(true);
    setSubmitting(false);
  }

  // Считаем товары, скидку и доставку для блока с итогом заказа.
  const amount = cartAmount(cart, products || []);
  const discount = discountAmount(amount, promo);
  const delivery = deliveryPrices[formData.delivery] || 0;
  const approximate = ['russia', 'post'].includes(formData.delivery);

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <PageIntro
        eyebrow="Заявка / Заказ"
        title="Оформление заказа"
        description="Контактные данные проверяются в браузере. Это учебная демонстрация — заказ на сервер не отправляется."
      />
      <LoadState {...{ loading, error, retry }} />
      {!loading &&
        !error &&
        (sent ? (
          <Paper sx={{ p: 5 }}>
            <Alert severity="success" sx={{ mb: 3 }}>
              Заявка успешно подготовлена! Учебная корзина очищена. Реальной
              отправки заказа нет.
            </Alert>
            <Button component={Link} to="/catalog" variant="contained">
              Вернуться к покупкам
            </Button>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 8 }}>
              <Paper
                component="form"
                onSubmit={handleSubmit}
                noValidate
                sx={{ p: { xs: 2, sm: 4 } }}
              >
                <Typography variant="h6" fontWeight={800} sx={{ mb: 2 }}>
                  Контактные данные
                </Typography>
                <Stack spacing={1}>
                  <FormField
                    required
                    name="name"
                    label="Ваше имя"
                    value={formData.name}
                    onChange={handleChange}
                    error={errors.name}
                  />
                  <FormField
                    required
                    name="email"
                    label="E-mail"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}
                  />
                  <FormField
                    required
                    name="phone"
                    label="Телефон"
                    value={formData.phone}
                    onChange={handleChange}
                    error={errors.phone}
                    placeholder="+7 (999) 123-45-67"
                  />
                  <FormControl error={Boolean(errors.product)} fullWidth>
                    <InputLabel>Товар или тема заявки</InputLabel>
                    <Select
                      name="product"
                      label="Товар или тема заявки"
                      value={formData.product}
                      onChange={handleChange}
                    >
                      <MenuItem value="consultation">
                        Помощь с подбором экипировки
                      </MenuItem>
                      {products.map((p) => (
                        <MenuItem key={p.id} value={String(p.id)}>
                          {p.title}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.product && (
                      <Typography variant="caption" color="error.main">
                        {errors.product}
                      </Typography>
                    )}
                  </FormControl>
                  <FormField
                    name="comment"
                    label="Комментарий (необязательно)"
                    as="textarea"
                    value={formData.comment}
                    onChange={handleChange}
                    error={errors.comment}
                  />
                  <FormControl fullWidth>
                    <InputLabel>Способ доставки</InputLabel>
                    <Select
                      name="delivery"
                      label="Способ доставки"
                      value={formData.delivery}
                      onChange={handleChange}
                    >
                      {Object.entries(deliveryNames).map(([key, label]) => (
                        <MenuItem key={key} value={key}>
                          {label} — {key === 'pickup'
                            ? 'бесплатно'
                            : (key === 'post' || key === 'russia' ? 'от ' : '') +
                              formatPrice(deliveryPrices[key])}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  {formData.delivery !== 'pickup' && (
                    <FormField
                      required
                      name="address"
                      label="Адрес доставки"
                      value={formData.address}
                      onChange={handleChange}
                      error={errors.address}
                      placeholder="Город, улица, дом, квартира"
                    />
                  )}
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="agreement"
                        checked={formData.agreement}
                        onChange={handleChange}
                      />
                    }
                    label="Согласен(на) на обработку данных в рамках учебной демонстрации"
                  />
                  {errors.agreement && (
                    <Typography color="error.main" variant="caption">
                      {errors.agreement}
                    </Typography>
                  )}
                  {errors.cart && (
                    <Alert severity="error">
                      {errors.cart}{' '}
                      <Button size="small" component={Link} to="/catalog">
                        Каталог
                      </Button>
                    </Alert>
                  )}
                  <Button
                    type="submit"
                    size="large"
                    variant="contained"
                    disabled={submitting}
                  >
                    Подготовить заявку
                  </Button>
                  <Typography variant="caption" color="text.secondary">
                    Черновик автоматически сохраняется в этом браузере. Не
                    используйте реальные персональные данные для учебного примера.
                  </Typography>
                </Stack>
              </Paper>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Paper sx={{ p: 3, position: { md: 'sticky' }, top: 96 }}>
                <Typography variant="h6" fontWeight={800}>
                  Сумма заказа
                </Typography>
                <Divider sx={{ my: 2 }} />
                <Stack gap={1}>
                  <Box display="flex" justifyContent="space-between">
                    <Typography>Товары</Typography>
                    <b>{formatPrice(amount)}</b>
                  </Box>
                  {discount > 0 && (
                    <Box display="flex" justifyContent="space-between">
                      <Typography>Скидка</Typography>
                      <Typography color="success.main">
                        −{formatPrice(discount)}
                      </Typography>
                    </Box>
                  )}
                  <Box display="flex" justifyContent="space-between">
                    <Typography>Доставка</Typography>
                    <b>
                      {approximate ? 'от ' : ''}
                      {formatPrice(delivery)}
                    </b>
                  </Box>
                  <Divider />
                  <Box display="flex" justifyContent="space-between">
                    <Typography fontWeight={800}>
                      {approximate ? 'Предварительный итог' : 'Итого'}
                    </Typography>
                    <Typography fontWeight={900} color="primary.main">
                      {approximate ? 'от ' : ''}
                      {formatPrice(amount - discount + delivery)}
                    </Typography>
                  </Box>
                </Stack>
                {approximate && (
                  <Alert severity="info" sx={{ mt: 2 }}>
                    Стоимость доставки уточняется при подтверждении.
                  </Alert>
                )}
              </Paper>
            </Grid>
          </Grid>
        ))}
    </Container>
  );
}
