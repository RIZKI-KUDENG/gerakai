import { Navigasi } from '../komponen/Navigasi';
import { Fragment, useEffect, useState, type ComponentType } from 'react';
import { KreditPembuat } from '../komponen/KreditPembuat';
import { DaftarModul, KomponenBlok } from './KomponenBlok';
import { cariInfoBab, daftarBab } from './daftar';
import type { GambarBab } from './muatGambar';
import type { Bab, Blok } from './tipe';

type ModulBab = { default: Bab };
type ModulAdegan = { default: ComponentType };

const pemuatBab = import.meta.glob<ModulBab>('./isi/*.ts');
const pemuatAdegan = import.meta.glob<ModulAdegan>('../ilustrasi/adegan/*.tsx');

type StatusMuat =
  | { keadaan: 'memuat' }
  | { keadaan: 'siap'; data: Bab; gambar: GambarBab; Adegan?: ComponentType }
  | { keadaan: 'belum-ada' }
  | { keadaan: 'gagal' };

/** Pemuat gambar hanya diambil oleh bab yang isinya memuat adegan atau interaksi. */
async function gambarUntuk(isi: Blok[]): Promise<GambarBab> {
  if (!isi.some((blok) => blok.jenis === 'adegan' || 'gambar' in blok)) {
    return { adegan: {}, interaktif: {}, kendali: {} };
  }
  return (await import('./muatGambar')).muatGambar(isi);
}

export function HalamanBab({ slug }: { slug: string }) {
  const info = cariInfoBab(slug);
  const urutan = daftarBab.findIndex((b) => b.slug === slug);
  const sebelumnya = urutan > 0 ? daftarBab[urutan - 1] : undefined;
  const berikutnya =
    urutan >= 0 && urutan < daftarBab.length - 1 ? daftarBab[urutan + 1] : undefined;

  const [status, setStatus] = useState<StatusMuat>(() => {
    const kunci = `./isi/${slug}.ts`;
    return kunci in pemuatBab ? { keadaan: 'memuat' } : { keadaan: 'belum-ada' };
  });

  useEffect(() => {
    const kunci = `./isi/${slug}.ts`;
    const muat = pemuatBab[kunci];
    if (!muat) {
      setStatus({ keadaan: 'belum-ada' });
      return;
    }

    let aktif = true;
    setStatus({ keadaan: 'memuat' });

    // Dimuat bersama supaya halaman tidak melompat. Tanpa ilustrasi pun, isi bab tetap tampil.
    const adegan = pemuatAdegan[`../ilustrasi/adegan/${slug}.tsx`]?.().catch(() => undefined);

    muat()
      .then(async (modul) => {
        const [modulAdegan, gambar] = await Promise.all([adegan, gambarUntuk(modul.default.isi)]);
        if (!aktif) return;
        setStatus({
          keadaan: 'siap',
          data: modul.default,
          gambar,
          Adegan: modulAdegan?.default,
        });
      })
      .catch(() => {
        if (!aktif) return;
        setStatus({ keadaan: 'gagal' });
      });

    return () => {
      aktif = false;
    };
  }, [slug]);

  const siap = status.keadaan === 'siap' ? status : undefined;
  const data = siap?.data;
  const Adegan = siap?.Adegan;

  return (
    <>
      <a className="tautan-lewati" href="#isi-bab">
        Langsung ke isi bab
      </a>

      <Navigasi slug={slug} />

      <div className="halaman-bab">
        <main id="isi-bab" tabIndex={-1}>
        <article className="artikel-bab">
          <header className="kepala-bab">
            {/* Hanya dari daftar.ts, supaya kepala bab tidak berubah saat isi selesai dimuat */}
            {info && <p className="nomor-bab">Bab {info.nomor}</p>}
            <h1>{info?.judul ?? 'Bab tidak ditemukan'}</h1>
            {info && <p className="ringkas-bab">{info.ringkas}</p>}
            {(data || status.keadaan === 'memuat') && (
              <p className="meta-baca">{data ? `${data.menitBaca} menit baca` : '\u00a0'}</p>
            )}
          </header>

          {Adegan && <Adegan />}

          <div className="isi-bab">
            {status.keadaan === 'memuat' && (
              <p className="status-bab">Memuat isi bab...</p>
            )}

            {status.keadaan === 'belum-ada' && (
              <p className="status-bab">Bab ini masih disiapkan.</p>
            )}

            {status.keadaan === 'gagal' && (
              <p className="status-bab">
                Maaf, isi bab gagal dimuat. Silakan muat ulang halaman ini.
              </p>
            )}

            {status.keadaan === 'siap' &&
              status.data.isi.map((blok, i, isi) => (
                <Fragment key={i}>
                  {i === isi.findIndex((b) => b.jenis === 'modul') && <DaftarModul isi={isi} />}
                  <KomponenBlok blok={blok} gambar={status.gambar} />
                </Fragment>
              ))}
          </div>
        </article>

        {(sebelumnya || berikutnya) && (
          <nav className="nav-bab" aria-label="Navigasi antarbab">
            <div className="nav-bab-slot nav-bab-sebelum">
              {sebelumnya && (
                <a href={`/bab/${sebelumnya.slug}/`}>
                  <span className="nav-bab-arah">
                    <span aria-hidden="true">← </span>Bab {sebelumnya.nomor}
                  </span>
                  <span className="nav-bab-judul">{sebelumnya.judul}</span>
                </a>
              )}
            </div>
            <div className="nav-bab-slot nav-bab-berikut">
              {berikutnya && (
                <a href={`/bab/${berikutnya.slug}/`}>
                  <span className="nav-bab-arah">
                    Bab {berikutnya.nomor}
                    <span aria-hidden="true"> →</span>
                  </span>
                  <span className="nav-bab-judul">{berikutnya.judul}</span>
                </a>
              )}
            </div>
          </nav>
        )}
      </main>

      <KreditPembuat />
      </div>
    </>
  );
}
