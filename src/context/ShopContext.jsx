import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { addItem, changeQuantity, validVariant } from '../utils/shop';

// Через контекст страницы получают одно общее состояние магазина и действия с ним.
const ShopContext = createContext(null);
const CART_KEY = 'volleypoint-kr5-cart';
const FAVORITES_KEY = 'volleypoint-kr5-favorites';

// Читаем сохранённый массив. Если его нет или чтение не удалось, берём запасное значение.
function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

// При восстановлении проверяем типы полей, допустимые количества и число позиций.
function normalizeCart(value) {
  return value
    .filter(
      (item) =>
        Number.isInteger(item.id) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        item.quantity <= 99 &&
        typeof item.variant === 'string'
    )
    .slice(0, 100);
}

// Провайдер хранит корзину, избранное, текущий промокод и текст уведомления.
export function ShopProvider({ children }) {
  // Начальные значения корзины и избранного читаем из localStorage.
  const [cart, setCart] = useState(() => normalizeCart(readStorage(CART_KEY, [])));
  const [favorites, setFavorites] = useState(() =>
    readStorage(FAVORITES_KEY, []).filter(Number.isInteger)
  );
  const [promo, setPromo] = useState('');
  const [notice, setNotice] = useState('');

  // После изменения корзины или избранного сохраняем соответствующий список в браузере.
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  // useMemo сохраняет тот же объект контекста, пока его данные не изменились.
  const actions = useMemo(
    () => ({
      cart,
      favorites,
      promo,
      notice,
      setNotice,
      // Проверяем вариант и лимит, затем передаём предыдущую корзину в addItem.
      addToCart: (product, variant = '') => {
        if (!validVariant(product, String(variant))) return false;
        if (
          cart.some(
            (row) =>
              row.id === product.id &&
              row.variant === String(variant) &&
              row.quantity >= 99
          )
        ) {
          setNotice('Нельзя добавить больше 99 единиц.');
          return false;
        }
        setCart((prev) => addItem(prev, product, String(variant)));
        setNotice(`${product.title} добавлен в корзину`);
        return true;
      },
      // Меняем количество на delta для выбранного товара и варианта.
      editQuantity: (id, variant, delta) =>
        setCart((prev) => changeQuantity(prev, id, variant, delta)),
      // Удаляем позицию по паре из идентификатора товара и выбранного варианта.
      removeItem: (id, variant) =>
        setCart((prev) =>
          prev.filter((row) => row.id !== id || row.variant !== variant)
        ),
      toggleFavorite: (id) =>
        setFavorites((prev) =>
          prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        ),
      // Убираем пробелы по краям и проверяем код без учёта регистра.
      // При неверном вводе сбрасываем применённый промокод.
      applyPromo: (code) => {
        const ok = code.trim().toUpperCase() === 'WTEAM52';
        setPromo(ok ? 'WTEAM52' : '');
        return ok;
      },
      // После успешной заявки очищаем корзину и сбрасываем промокод.
      finishOrder: () => {
        setCart([]);
        setPromo('');
      },
      clearCart: () => setCart([])
    }),
    [cart, favorites, promo, notice]
  );

  return <ShopContext.Provider value={actions}>{children}</ShopContext.Provider>;
}

// Хук useShop вызывает useContext и читает ближайший ShopProvider.
// Так компонент может получить нужные данные и действия без передачи через props.
export function useShop() {
  const shop = useContext(ShopContext);
  if (!shop) throw new Error('ShopProvider missing');
  return shop;
}
