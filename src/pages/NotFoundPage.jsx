import { Container, Box, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

// Страница 404 для адресов, которых нет в списке маршрутов приложения.
export default function NotFoundPage() {
  return (
    <Container maxWidth="md" sx={{ py: 12, textAlign: 'center' }}>
      <Typography
        variant="h1"
        color="primary.main"
        sx={{ fontSize: 110, fontWeight: 900 }}
      >
        404
      </Typography>
      <Typography variant="h4" fontWeight={800}>
        Страница не найдена
      </Typography>
      <Typography color="text.secondary" sx={{ my: 3 }}>
        Похоже, такого адреса нет в Volley.Point. Проверьте ссылку или вернитесь к
        товарам.
      </Typography>
      <Button variant="contained" component={Link} to="/catalog">
        Перейти в каталог
      </Button>
    </Container>
  );
}
