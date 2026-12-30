import { useState } from 'react';
import { tahanGiliran } from '../../ilustrasi/giliran';
import { Kertas, Tombol, Wadah, type PropsKendali } from '../Interaksi';

/** Setelah disetujui, drafnya terkunci sampai diulangi: pesan yang terkirim tidak bisa ditarik. */
export default function Setuju({ blok, Gambar }: PropsKendali<'setuju'>) {
  const [dibetulkan, setDibetulkan] = useState(false);
  const [disetujui, setDisetujui] = useState(false);
  const [sebelum, keliru, sesudah] = blok.draf;
  const akibat = disetujui
    ? dibetulkan
      ? blok.terkirimBenar
      : blok.terkirimSalah
    : dibetulkan
      ? blok.diperbaiki
      : blok.awal;
  const tulis = (betul: boolean) => (
    <>
      {sebelum}
      {betul ? <mark>{blok.betul}</mark> : keliru}
      {sesudah}
    </>
  );
  return (
    <Wadah judul={blok.judul} Gambar={Gambar} aktif={[dibetulkan, disetujui]} akibat={akibat}>
      <Tombol banyak={2}>
        <button
          type="button"
          aria-pressed={dibetulkan}
          disabled={disetujui}
          onClick={() => {
            tahanGiliran();
            setDibetulkan(!dibetulkan);
          }}
        >
          Betulkan
        </button>
        <button
          type="button"
          onClick={() => {
            tahanGiliran();
            setDisetujui(!disetujui);
            if (disetujui) setDibetulkan(false);
          }}
        >
          {disetujui ? 'Ulangi' : 'Setujui'}
        </button>
      </Tombol>
      <Kertas terpanjang={tulis(blok.betul.length > keliru.length)}>{tulis(dibetulkan)}</Kertas>
    </Wadah>
  );
}
