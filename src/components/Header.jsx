import {
  AppBar,
  Toolbar,
  Container,
  Typography,
  Button,
  IconButton,
  Badge,
  Box
} from '@mui/material';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import MenuBookIcon from '@mui/icons-material/SportsVolleyball';
import { NavLink, Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

// Шапка содержит навигацию и счётчики корзины и избранного из ShopContext.
export default function Header() {
  const { cart, favorites } = useShop();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{ bgcolor: 'primary.main', borderBottom: '1px solid #303363' }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2, flexWrap: 'wrap', py: 1 }}>
          <Box
            component={Link}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              textDecoration: 'none',
              color: '#fff',
              mr: 'auto'
            }}
          >
            <MenuBookIcon sx={{ color: 'secondary.light', fontSize: 31 }} />
            <Typography variant="h6" fontWeight={900}>
              Volley
              <Box component="span" sx={{ color: 'secondary.light' }}>
                .Point
              </Box>
            </Typography>
          </Box>
          <Box
            component="nav"
            sx={{
              display: 'flex',
              gap: { xs: 0, sm: 1 },
              flexWrap: 'wrap',
              alignItems: 'center',
              '& .active': {
                bgcolor: 'secondary.main',
                color: 'secondary.contrastText',
                '&:hover': { bgcolor: 'secondary.dark' }
              }
            }}
          >
            <Button color="inherit" component={NavLink} to="/" end>
              Главная
            </Button>
            <Button color="inherit" component={NavLink} to="/catalog">
              Каталог
            </Button>
            <Button color="inherit" component={NavLink} to="/order">
              Заявка
            </Button>
            <IconButton
              aria-label="Избранное"
              color="inherit"
              component={Link}
              to="/favorites"
            >
              <Badge badgeContent={favorites.length} color="secondary">
                <FavoriteBorderIcon />
              </Badge>
            </IconButton>
            <IconButton
              aria-label="Корзина"
              color="inherit"
              component={Link}
              to="/cart"
            >
              <Badge badgeContent={count} color="secondary">
                <ShoppingBagOutlinedIcon />
              </Badge>
            </IconButton>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
