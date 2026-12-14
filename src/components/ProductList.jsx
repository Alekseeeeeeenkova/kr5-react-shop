import { Grid, Alert } from '@mui/material';
import ProductCard from './ProductCard';

// Получаем массив products через props и создаём карточку ProductCard для каждого товара.
export default function ProductList({ products }) {
  if (!products.length)
    return (
      <Alert severity="info">
        По запросу товары не найдены. Измените условия поиска.
      </Alert>
    );
  return (
    <Grid container spacing={2.5}>
      {products.map((product) => (
        <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4 }}>
          <ProductCard product={product} />
        </Grid>
      ))}
    </Grid>
  );
}
