import { CeritaLepas } from '../KerangkaCerita';
import { Ikon } from '../ikon';
import { JariJepit, Tangan } from '../potongan';
import './embedding-cari.css';

/** Bantal dan mata yang terbuka: tidak bisa tidur. */
function Melek({ dicari }: { dicari?: boolean }) {
  return (
    <>
      <path className={dicari ? 'surat aksen' : 'surat'} d="M-50-50H50V50H-50Z" />
      {dicari ? (
        <path className="ikon sedang putih" d="M-36 16Q-4-16 28 16-4 48-36 16ZM-13 16a9 9 0 1 0 18 0a9 9 0 1 0-18 0M22-40a14 14 0 1 0 16 20 13 13 0 0 1-16-20Z" />
      ) : (
        <>
          <g transform="translate(17 -18) scale(1.050)"><Ikon nama="bulan" kelas="ikon sedang" /></g>
          <path className="ikon sedang" d="M-34 4V38M-34 28H34V38M-34 16H-14V28M-10 18H28Q34 18 34 28" />
        </>
      )}
    </>
  );
}

const TETANGGA = [
  { nama: 'mangkuk', x: 112, y: 104, pita: 'M0 0 -188 -146' },
  { nama: 'keranjang', x: 118, y: 318, pita: 'M0 0 -182 68' },
  { nama: 'uang', x: 578, y: 326, pita: 'M0 0 278 76' },
] as const;

/** Pertanyaan ikut ditaruh di tikar, lalu diukur mana tetangga yang paling dekat. */
export default function SelaEmbeddingCari() {
  return (
    <CeritaLepas
      kelas="ec"
      tinggi={420}
      label="Empat catatan terhampar di atas tikar: resep, belanja, uang, dan soal insomnia. Pembaca menaruh pertanyaan soal susah tidur di antaranya. AI mengukur jarak ke semua catatan, memilih yang terdekat yaitu catatan insomnia, lalu pembaca mengambil dan membacanya."
      langkah={[
        { judul: 'Taruh', teks: 'Susah tidur, nih.' },
        { judul: 'Ukur', teks: 'Jarak ke tetangga.' },
        { judul: 'Pilih', teks: 'Yang paling dekat.' },
        { judul: 'Baca', teks: 'Cocok, soal tidur.' },
      ]}
    >
      {/* Tikar dilihat dari atas */}
      <path className="dinding" d="M0 0H680V420H0Z" />
      <path className="surat kayu" d="M36 18H644V402H36Z" />
      <path className="garis-tipis" d="M36 34H18M644 34H662M36 56H18M644 56H662M36 78H18M644 78H662M36 100H18M644 100H662M36 122H18M644 122H662M36 144H18M644 144H662M36 166H18M644 166H662M36 188H18M644 188H662M36 210H18M644 210H662M36 232H18M644 232H662M36 254H18M644 254H662M36 276H18M644 276H662M36 298H18M644 298H662M36 320H18M644 320H662M36 342H18M644 342H662M36 364H18M644 364H662M36 386H18M644 386H662M56 38H624V382H56Z" />

      {/* Pita ukur kuning, semuanya berpangkal di pertanyaan */}
      <g transform="translate(300 250)">
        {TETANGGA.map((t, i) => (
          <path key={t.nama} className={`rute tipis g-ukur-${i + 1}`} d={t.pita} />
        ))}
        <path className="rute g-dekat" d="M0 0 152-92" />
      </g>

      {TETANGGA.map((t) => (
        <g key={t.nama} transform={`translate(${t.x} ${t.y})`}>
          <path className="surat" d="M-46-46H46V46H-46Z" />
          <g transform="scale(1.400)"><Ikon nama={t.nama} kelas="ikon sedang" /></g>
        </g>
      ))}

      {/* Tangan datang dua kali: menaruh pertanyaan, lalu mengambil catatan */}
      <g transform="translate(482 226)">
        <g className="g-tangan"><g transform="rotate(-80)"><JariJepit /></g></g>
      </g>
      <g transform="translate(452 144)">
        <g className="g-catatan"><g transform="scale(1.300)"><Melek /></g></g>
      </g>
      <g transform="translate(300 250)">
        <g className="g-tanya"><Melek dicari /></g>
      </g>
      <g transform="translate(482 226)">
        <g className="g-tangan"><g transform="rotate(-80)"><Tangan pose="jepit" /></g></g>
      </g>
    </CeritaLepas>
  );
}
