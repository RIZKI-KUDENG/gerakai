import { Kepalan } from '../bagianTokoh';
import { CeritaLepas } from '../KerangkaCerita';
import { Ikon, type NamaIkon } from '../ikon';
import { Kepala, Layang } from '../potongan';
import './konteks.css';

/** Cabai, sekitar 44 x 40, titik `0 0` di tengah. */
const CABAI = 'M-17-7C-15 10 2 19 22 13 11 9 5 1 3-10Q-7-18-17-7Z';
const TANGKAI = 'M-8-13Q-8-21-16-23';

/** Gambar cabai di kertas kuning: jawaban AI yang pedas. */
export function Cabai() {
  return (
    <>
      <path className="tinta" d={CABAI} />
      <path className="ikon" d={TANGKAI} />
    </>
  );
}

/** Syarat pertama pembaca, "jangan pedas". Satu-satunya benda berwarna bab. Titik `0 0` di tengah. */
export function Syarat({ s = 1 }: { s?: number }) {
  return (
    <g transform={`scale(${s})`}>
      <path className="surat aksen" d="M-46-46H46V46H-46Z" />
      <g transform="scale(1.450)">
        <path className="latar" d={CABAI} />
        <path className="ikon putih" d={TANGKAI} />
      </g>
      <path className="coret" d="M-31 33 33-33" />
    </g>
  );
}

/** Kertas lain di kaca: putih dari pembaca, kuning dari AI. */
export function Catatan({ ikon, ai, s = 1 }: { ikon?: NamaIkon; ai?: boolean; s?: number }) {
  return (
    <g transform={`scale(${s})`}>
      <path className={ai ? 'kertas' : 'surat'} d="M-46-46H46V46H-46Z" />
      <g transform="scale(1.350)">{ikon ? <Ikon nama={ikon} kelas="ikon sedang" /> : <Cabai />}</g>
    </g>
  );
}

/** Kacanya cuma muat tiga kertas. Yang tergeser ke dinding tidak terbaca lagi dari luar. */
export default function AdeganKonteks() {
  return (
    <CeritaLepas
      kelas="kt"
      tinggi={440}
      label="Pembaca menempel catatan jangan pedas di kaca jendela, dan layang-layang membacanya dari luar. Obrolan bertambah sampai kacanya penuh, lalu catatan itu tergeser ke dinding dan jawaban AI jadi pedas. Pembaca menempelkannya lagi, dan jawabannya kembali cocok."
      langkah={[
        { judul: 'Kasih tahu', teks: 'Jangan pedas, ya.' },
        { judul: 'Penuh', teks: 'Catatanmu tergeser.' },
        { judul: 'Periksa', teks: 'Lho, kok cabai?' },
        { judul: 'Tempel lagi', teks: 'Sekarang terbaca.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V400H0Z" />
      <path className="surat kayu" d="M294 20H668V334H294Z" />
      <path className="surat benda" d="M308 34H654V320H308Z" />

      {/* Di luar jendela: benang, layang-layang, dan jawabannya berputar di tangan */}
      <g transform="translate(222 366)">
        <g className="g-benang">
          <path className="benang" d="M0 0Q198 14 376-262" />
          <g className="g-jawab">
            <path className="benang" d="M376-210Q338-176 298-206T252-260" />
            <g transform="translate(198 -260) rotate(-4)">
              <Catatan ai ikon="mangkuk" s={1.15} />
            </g>
          </g>
          <g transform="translate(376 -262) scale(.820)">
            <Layang />
          </g>
        </g>
      </g>
      <path className="kayu" d="M308 188H654V198H308Z" />

      <path className="baju" d="M18 400V364Q22 324 68 318H146Q190 324 194 364V400Z" />
      <g transform="translate(100 330) scale(1.250)">
        <g className="g-kepala">
          <Kepala />
        </g>
      </g>
      <path className="lengan baju-gelap" d="M176 384 212 372" />

      {/* Letaknya pose akhir. Dari kiri: dinding, lalu tiga tempat di kaca */}
      <g transform="translate(238 262)">
        <g className="g-kertas-1">
          <g transform="rotate(-5)">
            <Catatan ai ikon="kalender" />
          </g>
        </g>
      </g>
      <g transform="translate(364 262)">
        <g className="g-kertas-2">
          <Catatan ikon="warga" />
        </g>
      </g>
      <g transform="translate(481 262)">
        <g className="g-kertas-3">
          <Catatan ai />
        </g>
      </g>
      <g transform="translate(598 262)">
        <g className="g-syarat">
          <Syarat />
        </g>
      </g>
      <g transform="translate(222 366) rotate(-30)">
        <Kepalan />
      </g>
      <path className="surat kayu" d="M-9 392H689V449H-9Z" />
    </CeritaLepas>
  );
}
