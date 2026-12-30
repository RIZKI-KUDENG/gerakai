import { useId, useState, type ComponentType, type ReactNode } from 'react';
import { tahanGiliran } from '../ilustrasi/giliran';
import type { BlokInteraksi, GambarInteraktif } from './tipe';
import './interaksi.css';

type Isi<J extends BlokInteraksi['jenis']> = Extract<BlokInteraksi, { jenis: J }>;
type Gambar = ComponentType<GambarInteraktif> | undefined;

/** Bagian yang bisa dicoba. Semua hasil sudah disiapkan di data bab; tidak ada AI yang dipanggil. */
export function Interaksi({ blok, Gambar }: { blok: BlokInteraksi; Gambar: Gambar }) {
  switch (blok.jenis) {
    case 'geser':
      return <Geser blok={blok} Gambar={Gambar} />;
    case 'racik':
      return <Racik blok={blok} Gambar={Gambar} />;
    case 'samar':
      return <Samar blok={blok} Gambar={Gambar} />;
  }
}

function Wadah({
  judul,
  Gambar,
  aktif,
  akibat,
  children,
}: {
  judul: string;
  Gambar: Gambar;
  aktif: boolean[];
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
      {Gambar && <Gambar aktif={aktif} label={akibat} />}
      <p className="b-coba-akibat" role="status">
        {akibat}
      </p>
      {children}
    </section>
  );
}

/** Teks perintah di atas kertas surat. Ruangnya disiapkan untuk teks terpanjang supaya halaman tidak melompat. */
function Kertas({ terpanjang, children }: { terpanjang: ReactNode; children: ReactNode }) {
  return (
    <div className="b-kertas">
      <p>{children}</p>
      <p aria-hidden="true">{terpanjang}</p>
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
  return (
    <Wadah
      judul={blok.judul}
      Gambar={Gambar}
      aktif={blok.tahap.slice(1).map((_, i) => i < ke)}
      akibat={akibat}
    >
      <label className="b-geser">
        <span>Kabur</span>
        <input
          type="range"
          min={0}
          max={akhir}
          value={ke}
          aria-label="Kejelasan perintah"
          aria-valuetext={`${ke} dari ${akhir} keterangan`}
          onChange={(e) => {
            tahanGiliran();
            setKe(Number(e.target.value));
          }}
        />
        <span>Jelas</span>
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
      : `${banyak} dari ${aktif.length} bahan. AI masih menebak sisanya.`;
  return (
    <Wadah judul={blok.judul} Gambar={Gambar} aktif={aktif} akibat={akibat}>
      <div className="b-racik">
        {blok.bahan.map(({ nama }, i) => (
          <button key={nama} type="button" aria-pressed={aktif[i]} onClick={() => alih(i)}>
            {nama}
          </button>
        ))}
      </div>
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
      ? `"${kata[terakhir].samar}" sekarang jelas. Tinggal ${kata.length - banyak}.`
      : `${kata.length - banyak} kata hanya kamu yang tahu maksudnya.`;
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
