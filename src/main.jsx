import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/instrument-sans';
import './styles/variables.css';
import './styles/global.css';
import './styles/components.css';
import './styles/pages/home.css';
import './styles/pages/shop.css';
import './styles/responsive.css';
import App from './App';
import { CartProvider } from './context/CartContext';

// GitHub Pages serves the project site from `/kitujaba/`, so the router has to
// strip that prefix before matching routes. `BASE_URL` is `/` in development.
const base = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={base}>
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
);
