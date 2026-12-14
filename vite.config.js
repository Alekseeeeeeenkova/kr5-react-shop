import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Для GitHub Pages: VITE_BASE=/kr5-react-shop/ npm run build
export default defineConfig({ plugins: [react()], base: process.env.VITE_BASE || '/' });
