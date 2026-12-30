import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './depan/depan.css';
import { Beranda } from './beranda/Beranda';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Beranda />
  </StrictMode>,
);
