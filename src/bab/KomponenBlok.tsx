import { useEffect, useId, useRef, useState } from 'react';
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

function BlokBanding({
  kabur,
  jelas,
  alasan,
}: {
  kabur: string;
  jelas: string;
  alasan: string[];
}) {
  const [pilihan, setPilihan] = useState<'kabur' | 'jelas'>('kabur');
  const panelId = useId();
  const isKabur = pilihan === 'kabur';

  return (
    <section className="b-banding" aria-label="Perbandingan perintah kabur dan jelas">
      <div className="b-banding-alih" role="group" aria-label="Pilih contoh perintah">
        <button
          type="button"
          className="b-banding-tombol"
          aria-pressed={isKabur}
          aria-controls={panelId}
          onClick={() => setPilihan('kabur')}
        >
          Kabur
        </button>
        <button
          type="button"
          className="b-banding-tombol"
          aria-pressed={!isKabur}
          aria-controls={panelId}
          onClick={() => setPilihan('jelas')}
        >
          Jelas
        </button>
      </div>

      <div id={panelId} className="b-banding-isi">
        <p className="b-banding-teks">{isKabur ? kabur : jelas}</p>
        <p className="b-banding-keterangan">
          {isKabur
            ? 'Terlalu umum, jadi AI harus menebak banyak hal.'
            : 'Tujuan, konteks, dan batasannya sudah jelas.'}
        </p>
      </div>

      {alasan.length > 0 && (
        <div className="b-banding-alasan">
          <p className="b-banding-alasan-judul">Kenapa versi jelas lebih baik:</p>
          <ul className="b-daftar">
            {alasan.map((butir, i) => (
              <li key={i}>{butir}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export function KomponenBlok({ blok, gambar }: { blok: Blok; gambar: GambarBab }) {
  switch (blok.jenis) {
    case 'paragraf':
      return <p className="b-paragraf">{blok.teks}</p>;

    case 'subjudul':
      return <h2 className="b-subjudul">{blok.teks}</h2>;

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

    case 'banding':
      return (
        <BlokBanding kabur={blok.kabur} jelas={blok.jelas} alasan={blok.alasan} />
      );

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
