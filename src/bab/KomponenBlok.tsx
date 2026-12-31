import { useEffect, useRef, useState } from 'react';
import type { GambarBab } from './muatGambar';
import type { Blok } from './tipe';

async function salinTeks(teks: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(teks);
      return true;
    } catch {
      // Lanjut ke cara cadangan di bawah.
    }
  }

  try {
    const area = document.createElement('textarea');
    area.value = teks;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    area.style.pointerEvents = 'none';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

function BlokPrompt({ judul, isi }: { judul: string; isi: string }) {
  const [status, setStatus] = useState<'diam' | 'tersalin' | 'gagal'>('diam');
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timerRef.current !== undefined) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function saatSalin() {
    const berhasil = await salinTeks(isi);
    setStatus(berhasil ? 'tersalin' : 'gagal');
    if (timerRef.current !== undefined) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setStatus('diam');
    }, 2500);
  }

  const labelTombol =
    status === 'tersalin' ? 'Tersalin' : status === 'gagal' ? 'Gagal menyalin' : 'Salin';

  const pesanLayar =
    status === 'tersalin'
      ? `Perintah ${judul} sudah disalin.`
      : status === 'gagal'
        ? `Perintah ${judul} gagal disalin. Silakan pilih teksnya lalu salin secara manual.`
        : '';

  return (
    <figure className="b-prompt">
      <figcaption className="b-prompt-kepala">
        <span className="b-prompt-judul">{judul}</span>
        <button
          type="button"
          className="b-tombol-salin"
          onClick={saatSalin}
          aria-label={`Salin perintah ${judul}`}
        >
          {labelTombol}
        </button>
      </figcaption>
      <pre className="b-prompt-isi">
        <code>{isi}</code>
      </pre>
      <p className="sr-only" role="status" aria-live="polite">
        {pesanLayar}
      </p>
    </figure>
  );
}

/** Alamat modul di dalam halaman, misalnya `#beri-izin-seperlunya`. */
const idModul = (judul: string) => judul.toLowerCase().replace(/[^a-z0-9]+/g, '-');

/** Daftar isi bab yang tersusun dari modul. Kosong bila babnya tidak memakai modul. */
export function DaftarModul({ isi }: { isi: Blok[] }) {
  // Isi bab dimuat belakangan, jadi alamat seperti #potong perlu dituju ulang setelah tampil.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);
  return (
    <nav className="b-daftar-modul" aria-labelledby="daftar-modul">
      <h2 id="daftar-modul" className="b-subjudul">
        Pilih yang kamu butuhkan
      </h2>
      <ul>
        {isi.map(
          (blok) =>
            blok.jenis === 'modul' && (
              <li key={blok.judul}>
                <a href={`#${idModul(blok.judul)}`}>
                  <b>{blok.judul}</b>
                  <span>{blok.hasil}</span>
                </a>
              </li>
            ),
        )}
      </ul>
    </nav>
  );
}

export function KomponenBlok({ blok, gambar }: { blok: Blok; gambar: GambarBab }) {
  switch (blok.jenis) {
    case 'paragraf':
      return <p className="b-paragraf">{blok.teks}</p>;

    case 'subjudul':
      return <h2 className="b-subjudul">{blok.teks}</h2>;

    case 'modul':
      return (
        <header className="b-modul" id={idModul(blok.judul)} tabIndex={-1}>
          <h2 className="b-subjudul">{blok.judul}</h2>
          <dl>
            {blok.siapkan && (
              <div>
                <dt>Siapkan</dt>
                <dd>{blok.siapkan}</dd>
              </div>
            )}
            <div>
              <dt>Hasilnya</dt>
              <dd>{blok.hasil}</dd>
            </div>
          </dl>
        </header>
      );

    case 'daftar':
      return (
        <ul className="b-daftar">
          {blok.butir.map((butir, i) => (
            <li key={i}>{butir}</li>
          ))}
        </ul>
      );

    case 'langkah':
      return (
        <ol className="b-langkah">
          {blok.butir.map((butir, i) => (
            <li key={i}>
              <strong className="b-langkah-judul">{butir.judul}</strong>
              <p className="b-langkah-teks">{butir.teks}</p>
            </li>
          ))}
        </ol>
      );

    case 'istilah':
      return (
        <dl className="b-istilah">
          <dt>{blok.kata}</dt>
          <dd>{blok.arti}</dd>
        </dl>
      );

    case 'prompt':
      return <BlokPrompt judul={blok.judul} isi={blok.isi} />;

    case 'catatan':
      return (
        <aside className="b-catatan">
          <p>{blok.teks}</p>
        </aside>
      );

    case 'cerita':
      return (
        <blockquote className="b-cerita">
          <p>{blok.teks}</p>
        </blockquote>
      );

    case 'rincian':
      return (
        <details className="b-rincian">
          <summary>{blok.judul}</summary>
          {blok.teks.map((teks, i) => (
            <p key={i}>{teks}</p>
          ))}
        </details>
      );

    case 'adegan': {
      const Adegan = gambar.adegan[blok.nama];
      return Adegan ? <Adegan /> : null;
    }

    case 'geser':
    case 'racik':
    case 'samar':
    case 'pilih':
    case 'urut':
    case 'setuju': {
      const Kendali = gambar.kendali[blok.jenis];
      return Kendali ? <Kendali blok={blok} Gambar={gambar.interaktif[blok.gambar]} /> : null;
    }

    case 'latihan':
      return (
        <section className="b-latihan" aria-label="Latihan">
          <p className="b-latihan-tugas">{blok.tugas}</p>
          {blok.petunjuk.length > 0 && (
            <>
              <p className="b-latihan-subjudul">Petunjuk:</p>
              <ul className="b-daftar">
                {blok.petunjuk.map((butir, i) => (
                  <li key={i}>{butir}</li>
                ))}
              </ul>
            </>
          )}
          <details className="b-latihan-contoh">
            <summary>Lihat contoh jawaban</summary>
            <p className="b-latihan-jawaban">{blok.contoh}</p>
          </details>
        </section>
      );
  }
}
