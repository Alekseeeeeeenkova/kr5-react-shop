import {
  Container,
  Box,
  Typography,
  Button,
  Grid,
  Paper,
  Stack,
  Chip
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SportsVolleyballIcon from '@mui/icons-material/SportsVolleyball';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import { Link } from 'react-router-dom';
import { imageUrl } from '../utils/shop';

const perks = [
  {
    icon: <SportsVolleyballIcon />,
    heading: 'Для волейбола',
    text: 'Мячи, обувь и экипировка'
  },
  {
    icon: <LocalShippingIcon />,
    heading: 'Удобная доставка',
    text: 'Самовывоз, Москва и регионы'
  },
  {
    icon: <VerifiedOutlinedIcon />,
    heading: 'Учебный проект',
    text: 'React SPA на основе КР №4'
  }
];

// Главная страница знакомит с магазином и ведёт в каталог и к форме заявки.
export default function HomePage() {
  return (
    <>
      <Box
        sx={{
          background: 'linear-gradient(112deg, #101344 0%, #24295e 100%)',
          color: 'white',
          overflow: 'hidden'
        }}
      >
        <Container maxWidth="lg">
          <Grid
            container
            spacing={4}
            alignItems="center"
            sx={{ py: { xs: 6, md: 10 } }}
          >
            <Grid size={{ xs: 12, md: 6 }}>
              <Chip
                label="VOLLEY.POINT / 2026"
                sx={{ bgcolor: 'rgba(255,255,255,.13)', color: '#ffe6b7', mb: 3 }}
              />
              <Typography
                component="h1"
                variant="h2"
                sx={{
                  fontSize: { xs: 43, md: 66 },
                  fontWeight: 900,
                  lineHeight: 1.04
                }}
              >
                Всё для игры.
                <br />
                <Box component="span" sx={{ color: 'secondary.light' }}>
                  Всё для победы.
                </Box>
              </Typography>
              <Typography
                sx={{ fontSize: 18, color: '#e6e7f2', maxWidth: 500, my: 3 }}
              >
                Волейбольный магазин: от матчевых мячей до обуви и защиты. Выбирай
                свою экипировку и выходи на площадку.
              </Typography>
              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Button
                  size="large"
                  component={Link}
                  to="/catalog"
                  variant="contained"
                  color="secondary"
                  endIcon={<ArrowForwardIcon />}
                >
                  Смотреть каталог
                </Button>
                <Button
                  size="large"
                  component={Link}
                  to="/order"
                  variant="outlined"
                  sx={{ borderColor: '#c3c6df', color: 'white' }}
                >
                  Оставить заявку
                </Button>
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  bgcolor: 'background.default',
                  border: '1px solid',
                  borderColor: 'divider',
                  isolation: 'isolate',
                  borderRadius: 7,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  p: 5,
                  height: { xs: 280, md: 420 }
                }}
              >
                <Box
                  component="img"
                  src={imageUrl('images/mach-v200w.jpg')}
                  alt="Волейбольный мяч Mikasa"
                  sx={{
                    height: '100%',
                    maxWidth: '100%',
                    objectFit: 'contain',
                    mixBlendMode: 'multiply'
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Container maxWidth="lg" sx={{ py: 7 }}>
        <Typography variant="overline" color="primary.main" fontWeight={800}>
          VOLLEY.POINT
        </Typography>
        <Typography variant="h4" sx={{ mb: 3 }}>
          Магазин для тех, кто в игре
        </Typography>
        <Grid container spacing={2.5}>
          {perks.map((item) => (
            <Grid key={item.heading} size={{ xs: 12, md: 4 }}>
              <Paper sx={{ p: 3, height: '100%' }}>
                <Box color="primary.main">{item.icon}</Box>
                <Typography variant="h6" fontWeight={800} sx={{ mt: 1 }}>
                  {item.heading}
                </Typography>
                <Typography color="text.secondary">{item.text}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
        <Box sx={{ mt: 6, p: 4, borderRadius: 4, bgcolor: '#f6ead2' }}>
          <Typography variant="h5" fontWeight={800}>
            Готовы подобрать форму для игры?
          </Typography>
          <Typography color="text.secondary" sx={{ my: 1 }}>
            В каталоге 12 товаров из исходной КР №4. Работают поиск, фильтры,
            сортировка, избранное и корзина.
          </Typography>
          <Button component={Link} to="/catalog" variant="contained" sx={{ mt: 1 }}>
            Перейти к товарам
          </Button>
        </Box>
      </Container>
    </>
  );
}
