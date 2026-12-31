import { Navigasi } from '../komponen/Navigasi';
import { CeritaHalo } from './CeritaHalo';
import { DaftarBab } from './DaftarBab';
import { KreditPembuat } from '../komponen/KreditPembuat';

export function Beranda() {
  return (
    <>
      <Navigasi />
      <main>
        <h1>
          <span>Kerja bareng AI,</span> <span>kamu yang pegang benangnya</span>
        </h1>
        <p className="pengantar">
          Panduan berbahasa Indonesia untuk mulai bekerja dengan AI, dari nol dan tanpa istilah yang
          bikin pusing.
        </p>

        <CeritaHalo />

        <h2>Dibaca berurutan, dari dasar</h2>
        <DaftarBab />

        <KreditPembuat />
      </main>
    </>
  );
}
