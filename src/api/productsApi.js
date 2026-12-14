// API каталога читает файл public/products.json по базовому адресу приложения.
const PRODUCTS_URL = `${import.meta.env.BASE_URL}products.json`;

// Ожидаем ответ fetch через await, проверяем HTTP-статус и читаем JSON.
// Через options можно передать сигнал для отмены запроса.
async function requestJson(url, options = {}) {
  const response = await fetch(url, { cache: 'no-store', ...options });
  if (!response.ok) throw new Error(`Ошибка загрузки: HTTP ${response.status}`);
  return response.json();
}

// Получаем полный список и проверяем, что в JSON пришёл массив.
export async function getProducts(options = {}) {
  const data = await requestJson(PRODUCTS_URL, options);
  if (!Array.isArray(data)) throw new Error('Неверный формат данных товаров.');
  return data;
}

// Ищем товар в том же списке. Идентификатор из URL преобразуем в число.
export async function getProductById(productId, options = {}) {
  const products = await getProducts(options);
  return products.find((product) => product.id === Number(productId)) || null;
}
