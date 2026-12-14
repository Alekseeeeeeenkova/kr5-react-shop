import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Container, Snackbar, Alert, Box } from '@mui/material';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import OrderPage from './pages/OrderPage';
import FavoritesPage from './pages/FavoritesPage';
import NotFoundPage from './pages/NotFoundPage';
import { useShop } from './context/ShopContext';

// Общая оболочка страниц: шапка, основной раздел, подвал и уведомления.
export default function App() {
  const { notice, setNotice } = useShop();

  // React Router выбирает страницу по адресу. :productId — изменяемая часть адреса товара.
  // Маршрут * показывает страницу 404, если адрес не подошёл ни к одному маршруту.
  return (
    <>
      <Header />
      <Box component="main" sx={{ minHeight: '75vh' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/catalog/:productId" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Box>
      <Footer />
      <Snackbar
        open={Boolean(notice)}
        autoHideDuration={2800}
        onClose={() => setNotice('')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity="success" variant="filled" onClose={() => setNotice('')}>
          {notice}
        </Alert>
      </Snackbar>
    </>
  );
}
