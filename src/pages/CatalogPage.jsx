import { useState } from 'react';
import { Container, Typography, Box } from '@mui/material';
import PageIntro from '../components/PageIntro';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import LoadState from '../components/LoadState';
import { useProducts } from '../hooks/useProducts';
import { prepareProducts } from '../utils/shop';

// Каталог загружает товары, применяет фильтры и передаёт результат в ProductList.
export default function CatalogPage() {
  const { data: products, loading, error, retry } = useProducts();
  // Храним текст поиска, категорию, порядок сортировки и настройку наличия.
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('default');
  const [inStock, setInStock] = useState(false);

  // Из списка товаров и текущих настроек получаем список для показа.
  const visible = prepareProducts(products || [], search, category, sort, inStock);

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <PageIntro
        eyebrow="Каталог / Volley.Point"
        title="Товары для волейбола"
        description="Найди нужную экипировку: используй поиск по названию, категории и сортировку."
      />
      <CatalogControls
        {...{
          search,
          setSearch,
          category,
          setCategory,
          sort,
          setSort,
          inStock,
          setInStock
        }}
      />
      <LoadState {...{ loading, error, retry }} />
      {!loading && !error && (
        <>
          <Box sx={{ mb: 2 }}>
            <Typography color="text.secondary">
              Найдено товаров: <b>{visible.length}</b>
            </Typography>
          </Box>
          <ProductList products={visible} />
        </>
      )}
    </Container>
  );
}
