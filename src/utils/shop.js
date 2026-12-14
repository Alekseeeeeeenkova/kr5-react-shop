// Справочники связывают внутренние ключи категорий и доставки с названиями и ценами.
export const categories = {
  balls: 'Мячи',
  equipment: 'Экипировка',
  shoes: 'Обувь',
  accessories: 'Аксессуары'
};
export const deliveryPrices = { pickup: 0, moscow: 300, russia: 500, post: 250 };
export const deliveryNames = {
  pickup: 'Самовывоз',
  moscow: 'По Москве',
  russia: 'По России',
  post: 'Почтой'
};

export const formatPrice = (value) =>
  new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
export const imageUrl = (path) =>
  path ? import.meta.env.BASE_URL + path.replace(/^\/+/, '') : '';

// Отбираем товары по поиску, категории и наличию, затем сортируем результат.
export function prepareProducts(
  products,
  search = '',
  category = 'all',
  sort = 'default',
  inStock = false
) {
  const query = search.trim().toLocaleLowerCase('ru');
  const result = products.filter(
    (p) =>
      p.title.toLocaleLowerCase('ru').includes(query) &&
      (category === 'all' || p.category === category) &&
      (!inStock || p.isAvailable)
  );

  if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
  if (sort === 'title') result.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);
  return result;
}

// Суммируем цену каждой позиции, умноженную на количество.
export function cartAmount(cart, products) {
  return cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

// Для WTEAM52 считаем 10% от суммы товаров и округляем скидку до рубля.
export function discountAmount(amount, promo) {
  return promo === 'WTEAM52' ? Math.round(amount * 0.1) : 0;
}

// Проверяем наличие товара и допустимость выбранного цвета или размера.
export function validVariant(product, variant) {
  if (!product || !product.isAvailable) return false;
  if (product.colors) return Object.hasOwn(product.colors, variant);
  if (product.sizes) return product.sizes.includes(Number(variant));
  return variant === '';
}

// Если товар с таким вариантом уже есть, увеличиваем количество.
// Иначе добавляем новую позицию с количеством 1.
export function addItem(cart, product, variant = '') {
  if (!validVariant(product, variant)) return cart;
  const existing = cart.find(
    (item) => item.id === product.id && item.variant === variant
  );
  if (existing)
    return cart.map((item) =>
      item === existing
        ? { ...item, quantity: Math.min(99, item.quantity + 1) }
        : item
    );
  return [...cart, { id: product.id, variant, quantity: 1 }];
}

// Меняем количество нужной позиции. После уменьшения до нуля удаляем её из списка.
export function changeQuantity(cart, id, variant, delta) {
  return cart
    .map((item) =>
      item.id === id && item.variant === variant
        ? { ...item, quantity: Math.min(99, item.quantity + delta) }
        : item
    )
    .filter((item) => item.quantity > 0);
}
