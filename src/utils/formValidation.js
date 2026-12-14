// Возвращаем объект с сообщениями об ошибках. Ключ совпадает с именем поля.
export function validateOrderForm(data, cartLength = 1) {
  const errors = {};
  // Проверяем имя и формат почты, затем считаем только цифры номера телефона.
  if (!data.name.trim() || data.name.trim().length < 2)
    errors.name = 'Введите имя не короче 2 символов.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
    errors.email = 'Введите корректный e-mail.';
  const digits = data.phone.replace(/\D/g, '');
  if (digits.length !== 11 || !['7', '8'].includes(digits[0]))
    errors.phone = 'Телефон должен содержать 11 цифр и начинаться с 7 или 8.';
  // Проверяем тему заявки и дополнительные поля по условиям формы.
  if (!data.product) errors.product = 'Выберите товар или тему заявки.';
  if (data.comment.trim() && data.comment.trim().length < 10)
    errors.comment = 'Комментарий должен содержать не менее 10 символов.';
  if (data.delivery !== 'pickup' && data.address.trim().length < 8)
    errors.address = 'Укажите полный адрес доставки.';
  if (!data.agreement)
    errors.agreement = 'Необходимо согласие на обработку данных.';
  // Пустая корзина тоже блокирует оформление заявки.
  if (cartLength === 0)
    errors.cart = 'Для оформления заказа добавьте товар в корзину.';
  return errors;
}
