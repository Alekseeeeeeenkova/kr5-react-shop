import { useEffect, useState } from 'react';
import { getProducts, getProductById } from '../api/productsApi';

// Хук загружает весь каталог или один товар, если передан productId.
export function useProducts(productId = null) {
  // Храним данные, состояние загрузки, текст ошибки и счётчик повторных запросов.
  const [data, setData] = useState(productId === null ? [] : null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  // Запускаем запрос при первом открытии, смене товара или повторной попытке.
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');

    const request =
      productId === null ? getProducts : (opts) => getProductById(productId, opts);
    request({ signal: controller.signal })
      .then(setData)
      .catch((err) => {
        if (err.name !== 'AbortError')
          setError(err.message || 'Не удалось загрузить товары.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    // Отменяем старый запрос при уходе со страницы или перед новым запуском эффекта.
    // Отмена не выводится пользователю как ошибка.
    return () => controller.abort();
  }, [productId, reloadKey]);

  // retry меняет счётчик, поэтому эффект запускает запрос ещё раз.
  return { data, loading, error, retry: () => setReloadKey((n) => n + 1) };
}
