import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { muiTheme } from './theme/muiTheme';
import { ShopProvider } from './context/ShopContext';
import App from './App';
import './index.css';

const base = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;

// BrowserRouter включает навигацию, ThemeProvider передаёт тему,
// а ShopProvider открывает страницам доступ к общему состоянию магазина.
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={base}>
      <ThemeProvider theme={muiTheme}>
        <CssBaseline />
        <ShopProvider>
          <App />
        </ShopProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
