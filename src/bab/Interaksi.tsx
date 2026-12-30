import { useId, useState, type ComponentType, type CSSProperties, type ReactNode } from 'react';
import { tahanGiliran } from '../ilustrasi/giliran';
import type { BlokInteraksi, GambarInteraktif } from './tipe';
import './interaksi.css';

export type Isi<J extends BlokInteraksi['jenis']> = Extract<BlokInteraksi, { jenis: J }>;
type Gambar = ComponentType<GambarInteraktif> | undefined;
export type PropsKendali<J extends BlokInteraksi['jenis']> = { blok: Isi<J>; Gambar: Gambar };

/**
 * Bagian yang bisa dicoba. Semua hasil sudah disiapkan di data bab; tidak ada AI yang dipanggil.
 * Jenis yang jarang dipakai ada di folder `interaksi/`, supaya bab lain tidak ikut memuatnya.
 */
export default function Interaksi({ blok, Gambar }: PropsKendali<'geser' | 'racik' | 'samar'>) {
  switch (blok.jenis) {
    case 'geser':
      return <Geser blok={blok} Gambar={Gambar} />;
    case 'racik':
      return <Racik blok={blok} Gambar={Gambar} />;
    case 'samar':
      return <Samar blok={blok} Gambar={Gambar} />;
  }
}

export function Wadah({
  judul,
  Gambar,
  aktif,
  urutan,
  akibat,
  children,
}: {
  judul: string;
  Gambar: Gambar;
  aktif: boolean[];
  urutan?: number[];
  /** Balasan singkat, dibacakan pembaca layar setiap kali berubah. */
  akibat: string;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <section className="b-coba" aria-labelledby={id}>
      <h3 id={id} className="b-coba-judul">
        {judul}
      </h3>
      {Gambar && <Gambar aktif={aktif} urutan={urutan} label={akibat} />}
      <p className="b-coba-akibat" role="status">
        {akibat}
      </p>
      {children}
    </section>
  );
}

/** Teks perintah di atas kertas surat. Ruangnya disiapkan untuk teks terpanjang supaya halaman tidak melompat. */
export function Kertas({ terpanjang, children }: { terpanjang: ReactNode; children: ReactNode }) {
  return (
    <div className="b-kertas">
      <p>{children}</p>
      <p aria-hidden="true">{terpanjang}</p>
    </div>
  );
}

/** Deret tombol sama lebar; di ponsel dua kolom. */
export function Tombol({ banyak, children }: { banyak: number; children: ReactNode }) {
  return (
    <div className="b-racik" style={{ '--tombol': banyak } as CSSProperties}>
      {children}
    </div>
  );
}

/** Nyalakan atau matikan satu hal. */
function usePilihan(jumlah: number) {
  const [aktif, setAktif] = useState<boolean[]>(() => Array(jumlah).fill(false));
  const [terakhir, setTerakhir] = useState(-1);
  const alih = (ke: number) => {
    tahanGiliran();
    setAktif((lama) => lama.map((a, i) => (i === ke ? !a : a)));
    setTerakhir(aktif[ke] ? -1 : ke);
  };
  return { aktif, terakhir, alih, lengkap: aktif.every(Boolean), banyak: aktif.filter(Boolean).length };
}

function Geser({ blok, Gambar }: { blok: Isi<'geser'>; Gambar: Gambar }) {
  const [ke, setKe] = useState(0);
  const { perintah, akibat } = blok.tahap[ke];
  const akhir = blok.tahap.length - 1;
  const [kiri, kanan] = blok.ujung ?? ['Kabur', 'Jelas'];
  return (
    <Wadah
      judul={blok.judul}
      Gambar={Gambar}
      aktif={blok.tahap.slice(1).map((_, i) => i < ke)}
      akibat={akibat}
    >
      <label className="b-geser">
        <span>{kiri}</span>
        <input
          type="range"
          min={0}
          max={akhir}
          value={ke}
          aria-label={blok.kendali ?? 'Kejelasan perintah'}
          aria-valuetext={`tahap ${ke + 1} dari ${akhir + 1}`}
          onChange={(e) => {
            tahanGiliran();
            setKe(Number(e.target.value));
          }}
        />
        <span>{kanan}</span>
      </label>
      <Kertas terpanjang={blok.tahap[akhir].perintah}>{perintah}</Kertas>
    </Wadah>
  );
}

function Racik({ blok, Gambar }: { blok: Isi<'racik'>; Gambar: Gambar }) {
  const { aktif, terakhir, alih, lengkap, banyak } = usePilihan(blok.bahan.length);
  const tulis = (semua: boolean) => (
    <>
      {blok.awal}
      {blok.bahan.map(({ nama, isi }, i) => (semua || aktif[i]) && <mark key={nama}> {isi}</mark>)}
    </>
  );
  const akibat = lengkap
    ? blok.lengkap
    : terakhir >= 0
      ? blok.bahan[terakhir].akibat
      : (blok.sisa ?? `${banyak} dari ${aktif.length} bahan. AI masih menebak sisanya.`);
  return (
    <Wadah judul={blok.judul} Gambar={Gambar} aktif={aktif} akibat={akibat}>
      <Tombol banyak={blok.bahan.length}>
        {blok.bahan.map(({ nama }, i) => (
          <button key={nama} type="button" aria-pressed={aktif[i]} onClick={() => alih(i)}>
            {nama}
          </button>
        ))}
      </Tombol>
      <Kertas terpanjang={tulis(true)}>{tulis(false)}</Kertas>
    </Wadah>
  );
}

/** Tanda baca sesudah kata samar ikut satu baris dengan katanya. */
const TANDA = /^[.,?]+/;

function Samar({ blok, Gambar }: { blok: Isi<'samar'>; Gambar: Gambar }) {
  const kata = blok.kalimat.filter((k) => typeof k !== 'string');
  const { aktif, terakhir, alih, lengkap, banyak } = usePilihan(kata.length);
  const akibat = lengkap
    ? blok.lengkap
    : terakhir >= 0
      ? (kata[terakhir].akibat ??
        `"${kata[terakhir].samar}" sekarang jelas. Tinggal ${kata.length - banyak}.`)
      : (blok.sisa ?? `${kata.length - banyak} kata hanya kamu yang tahu maksudnya.`);
  return (
    <Wadah judul={blok.judul} Gambar={Gambar} aktif={aktif} akibat={akibat}>
      <p className="b-samar">
        {blok.kalimat.map((k, i) => {
          if (typeof k === 'string') return i ? k.replace(TANDA, '') : k;
          const ke = kata.indexOf(k);
          const sesudah = blok.kalimat[i + 1];
          return (
            <span key={i}>
              <button type="button" aria-pressed={aktif[ke]} onClick={() => alih(ke)}>
                {aktif[ke] ? k.jelas : k.samar}
              </button>
              {typeof sesudah === 'string' && sesudah.match(TANDA)?.[0]}
            </span>
          );
        })}
      </p>
    </Wadah>
  );
}
