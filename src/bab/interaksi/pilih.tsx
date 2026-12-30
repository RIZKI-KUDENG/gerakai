import { useState } from 'react';
import { tahanGiliran } from '../../ilustrasi/giliran';
import { Kertas, Tombol, Wadah, type PropsKendali } from '../Interaksi';

/** Tepat satu pilihan aktif, sehingga selalu ada akibat yang terlihat. */
export default function Pilih({ blok, Gambar }: PropsKendali<'pilih'>) {
  const [ke, setKe] = useState(0);
  const { pilihan } = blok;
  return (
    <Wadah
      judul={blok.judul}
      Gambar={Gambar}
      aktif={pilihan.map((_, i) => i === ke)}
      akibat={pilihan[ke].akibat}
    >
      <Tombol banyak={pilihan.length}>
        {pilihan.map(({ nama }, i) => (
          <button
            key={nama}
            type="button"
            aria-pressed={i === ke}
            onClick={() => {
              tahanGiliran();
              setKe(i);
            }}
          >
            {nama}
          </button>
        ))}
      </Tombol>
      <Kertas terpanjang={pilihan.reduce((a, b) => (b.isi.length > a.isi.length ? b : a)).isi}>
        {pilihan[ke].isi}
      </Kertas>
    </Wadah>
  );
}
