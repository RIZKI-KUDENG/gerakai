import { CeritaLepas } from '../KerangkaCerita';
import { tulisan } from '../huruf';
import { Tangan } from '../potongan';
import './instruksi-skill-memori-kucing.css';

/** Kucing duduk menghadap depan, kaki di `y` 0. */
function Kucing({ warna }: { warna: string }) {
  return (
    <>
      <path className={`surat ${warna}`} d="M22-2Q68 2 58-50 51-58 46-48 50-14 22-16ZM-32 0Q-38-62 0-64T32 0Z" />
      <path className={`surat ${warna}`} d="M-30-80-29-116-12-102Q0-106 12-102L29-116 30-80Q28-54 0-54T-30-80Z" />
      <path className="ikon sedang" d="M-12-84v.1M12-84v.1M-4-74H4L0-70ZM-40-80-21-76M40-80 21-76M-8 0V-20M8 0V-20" />
    </>
  );
}

/** Mangkuk dari AI, `0 0` di tengah bibirnya. */
function Mangkuk() {
  return (
    <>
      <path className="siluet" d="M-26 2Q0-20 26 2Z" />
      <path className="kertas" d="M-32 0H32L24 24H-24Z" />
    </>
  );
}

const ANAK: [number, string][] = [
  [452, 'benda'],
  [538, 'kosongnya'],
  [624, 'kayu'],
];

/** Catatan AI dari obrolan lama tidak ikut berubah saat keadaannya berubah. Pembaca yang membetulkan. */
export default function SelaKucing() {
  return (
    <CeritaLepas
      kelas="ik"
      tinggi={420}
      label="Mesin makan kucing kuning bertulisan AI membaca catatannya sendiri: 1 kucing. Satu mangkuk keluar untuk satu kucing. Lalu lahir tiga anak kucing, tetapi catatannya tetap 1 dan mangkuknya tetap satu. Pembaca mencoret angka 1 dan menulis 4. Sekarang ada empat mangkuk."
      langkah={[
        { judul: 'AI mencatat', teks: 'Kucingnya satu.' },
        { judul: 'Keadaan berubah', teks: 'Mangkuknya kurang.' },
        { judul: 'Betulkan', teks: 'Satu jadi empat.' },
        { judul: 'Cocok lagi', teks: 'Empat mangkuk.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V326H0Z" />
      <path className="tanah" d="M0 326H680V420H0Z" />

      {/* Catatan milik AI, ditempel di dinding */}
      <g transform="translate(144 20)">
        <g className="g-catatan">
          <path className="kertas" d="M-114 0H114V152H-114Z" />
          <path className="ikon sedang" transform="translate(-88 128) scale(1.050)" d={tulisan('kucing')} />
          <path className="ikon" transform="translate(-70 70) scale(1.450)" d={tulisan('1')} />
        </g>
      </g>
      <g transform="translate(80 64)"><path className="g-coret" d="M-30 26 32-26" /></g>
      <path className="g-empat" transform="translate(150 90) scale(1.450)" d={tulisan('4')} />

      {/* Mesin makan: AI yang memakai catatan itu */}
      <path className="kertas" d="M42 222H222V372H42Z" />
      <path className="surat" d="M50 194H214L200 236H64Z" />
      <path className="ikon" d="M78 208v.1M100 216v.1M122 207v.1M144 216v.1M166 207v.1M188 214v.1M88 226v.1M134 227v.1M176 227v.1" />
      <path className="ikon" transform="translate(106 304) scale(1.200)" d={tulisan('AI')} />
      <path className="siluet" d="M186 330H222V366H186Z" />

      <g transform="translate(330 380)"><Kucing warna="kayu" /></g>
      {ANAK.map(([x, warna], i) => (
        <g key={x} transform={`translate(${x} 380)`}>
          <g className={`g-anak-${i + 1}`}><g transform="scale(.700)"><Kucing warna={warna} /></g></g>
        </g>
      ))}

      {/* Mangkuk: satu dari awal, tiga baru muncul sesudah catatannya dibetulkan */}
      <g transform="translate(330 376)"><g className="g-mangkuk"><Mangkuk /></g></g>
      {ANAK.map(([x], i) => (
        <g key={x} transform={`translate(${x} 378)`}>
          <path className="surat putus kosong g-kurang" d="M-30 0H30L22 22H-22Z" />
          <g className={`g-mangkuk-${i + 1}`}><Mangkuk /></g>
        </g>
      ))}

      {/* Spidol pembaca */}
      <g transform="translate(214 32)">
        <g className="g-spidol">
          <path className="surat aksen" d="M-8 34 14-52 30-48 8 38Z" />
          <path className="tinta" d="M-7 34-14 58 7 38Z" />
          <g transform="scale(-.900 .900) rotate(-14)">
            <Tangan pose="genggam" />
            <path className="baju" d="M-400-29H-760V31H-400Z" />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
