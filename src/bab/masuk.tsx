import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HalamanBab } from './HalamanBab';
import { cariInfoBab } from './daftar';
import './bab.css';

const wadah = document.getElementById('root');
if (!wadah) {
  throw new Error('Elemen #root tidak ditemukan.');
}

const slug =
  document.documentElement.dataset.bab ||
  document.body.dataset.bab ||
  wadah.dataset.bab ||
  '';

const info = cariInfoBab(slug);
if (info) {
  document.documentElement.style.setProperty('--aksen', info.warna);
  document.documentElement.style.setProperty('--aksen-teks', info.warnaTeks);
}

createRoot(wadah).render(
  <StrictMode>
    <HalamanBab slug={slug} />
  </StrictMode>,
);
