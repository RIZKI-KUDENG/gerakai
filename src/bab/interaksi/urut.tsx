import { useState } from 'react';
import { tahanGiliran } from '../../ilustrasi/giliran';
import { Kertas, Tombol, Wadah, type PropsKendali } from '../Interaksi';

/** Ketuk untuk memasang di tempat kosong pertama, ketuk lagi untuk melepas. */
export default function Urut({ blok, Gambar }: PropsKendali<'urut'>) {
  const [urutan, setUrutan] = useState<number[]>([]);
  const { potongan } = blok;
  const akibat =
    urutan.length === potongan.length
      ? blok.selesai[urutan.join('')]
      : urutan.length
        ? potongan[urutan[urutan.length - 1]].akibat
        : blok.awal;
  return (
    <Wadah
      judul={blok.judul}
      Gambar={Gambar}
      aktif={potongan.map((_, i) => urutan.includes(i))}
      urutan={urutan}
      akibat={akibat}
    >
      <Tombol banyak={potongan.length}>
        {potongan.map(({ nama }, i) => {
          const ke = urutan.indexOf(i);
          return (
            <button
              key={nama}
              type="button"
              aria-pressed={ke >= 0}
              onClick={() => {
                tahanGiliran();
                setUrutan((lama) => (lama.includes(i) ? lama.filter((k) => k !== i) : [...lama, i]));
              }}
            >
              {ke >= 0 && `${ke + 1}. `}
              {nama}
            </button>
          );
        })}
      </Tombol>
      <Kertas terpanjang={potongan.map(({ isi }) => isi).join(' ')}>
        {urutan.map((i) => potongan[i].isi).join(' ')}
      </Kertas>
    </Wadah>
  );
}
