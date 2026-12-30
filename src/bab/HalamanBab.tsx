import { useEffect, useState } from 'react';
import { KomponenBlok } from './KomponenBlok';
import { cariInfoBab, daftarBab } from './daftar';
import type { Bab } from './tipe';

type ModulBab = { default: Bab };

const pemuatBab = import.meta.glob<ModulBab>('./isi/*.ts');

type StatusMuat =
  | { keadaan: 'memuat' }
  | { keadaan: 'siap'; data: Bab }
  | { keadaan: 'belum-ada' }
  | { keadaan: 'gagal' };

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

    muat()
      .then((modul) => {
        if (!aktif) return;
        setStatus({ keadaan: 'siap', data: modul.default });
      })
      .catch(() => {
        if (!aktif) return;
        setStatus({ keadaan: 'gagal' });
      });

    return () => {
      aktif = false;
    };
  }, [slug]);

  const data = status.keadaan === 'siap' ? status.data : undefined;
  const nomor = data?.nomor ?? info?.nomor;
  const judul = data?.judul ?? info?.judul ?? 'Bab tidak ditemukan';
  const ringkas = data?.ringkas ?? info?.ringkas;

  return (
    <div className="halaman-bab">
      <a className="tautan-lewati" href="#isi-bab">
        Langsung ke isi bab
      </a>

      <header className="kepala-situs">
        <a className="tautan-depan" href="/">
          <span aria-hidden="true">←</span>
          <span>GerakAI</span>
        </a>
      </header>

      <main id="isi-bab" tabIndex={-1}>
        <article className="artikel-bab">
          <header className="kepala-bab">
            {nomor !== undefined && <p className="nomor-bab">Bab {nomor}</p>}
            <h1>{judul}</h1>
            {ringkas && <p className="ringkas-bab">{ringkas}</p>}
            {data && (
              <p className="meta-baca">{data.menitBaca} menit baca</p>
            )}
          </header>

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
              status.data.isi.map((blok, i) => (
                <KomponenBlok key={i} blok={blok} />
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
    </div>
  );
}
