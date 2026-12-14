import { Container, Box, Typography, Stack } from '@mui/material';
import { Link } from 'react-router-dom';

// Общий подвал страниц с информацией о проекте и ссылкой в каталог.
export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{ bgcolor: 'primary.main', color: '#d9daeb', mt: 8, py: 4 }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          gap={2}
        >
          <Box>
            <Typography color="white" fontWeight={800}>
              Volley.Point
            </Typography>
            <Typography variant="body2">
              Учебный интернет-магазин товаров для волейбола · КР №5
            </Typography>
          </Box>
          <Typography
            component={Link}
            to="/catalog"
            color="inherit"
            sx={{ textDecoration: 'none', alignSelf: 'center' }}
          >
            Перейти в каталог
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
