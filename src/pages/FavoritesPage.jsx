import { Container, Button, Alert } from '@mui/material';
import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro';
import LoadState from '../components/LoadState';
import ProductList from '../components/ProductList';
import { useShop } from '../context/ShopContext';
import { useProducts } from '../hooks/useProducts';

// Сопоставляем сохранённые идентификаторы избранного с товарами каталога и выводим карточки.
export default function FavoritesPage() {
  const { favorites } = useShop();
  const { data, loading, error, retry } = useProducts();

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <PageIntro
        eyebrow="Мои товары"
        title="Избранное"
        description="Сохраняй понравившиеся товары — список останется после перезагрузки."
      />
      <LoadState {...{ loading, error, retry }} />
      {!loading &&
        !error &&
        (favorites.length ? (
          <ProductList products={data.filter((p) => favorites.includes(p.id))} />
        ) : (
          <>
            <Alert severity="info">Вы пока ничего не добавили в избранное.</Alert>
            <Button component={Link} to="/catalog" sx={{ mt: 2 }}>
              Перейти в каталог
            </Button>
          </>
        ))}
    </Container>
  );
}
