import { CeritaLepas } from '../KerangkaCerita';
import { tulisan } from '../huruf';
import { Kepala, Tangan } from '../potongan';
import './instruksi-skill-memori.css';

export const TETES = 'M0-18C9-5 13 1 13 7a13 13 0 0 1-26 0C-13 1-9-5 0-18Z';

/** Tetes air dicoret: "jangan disiram". Sekitar 44 x 44, `0 0` di tengah. */
export const PANTANG = TETES + 'M-21 16 21-15';

/** Penyiram kuning milik AI, corong ke kiri. `nama` menandai obrolan yang sedang jalan. */
export function Penyiram({ ke }: { ke?: string }) {
  return (
    <>
      <path className="rute gembor" d="M58-34Q104-40 104 2T58 40" />
      <path className="kertas" d="M-62-46H62V50H-62ZM-60 44-106-14-116-6-128-24-96-46-88-28-60 4Z" />
      {ke && (
        <>
          <path className="ikon sedang" transform="translate(-51 -8) scale(.620)" d={tulisan('obrolan')} />
          <path className="ikon" transform="translate(-9 34) scale(.860)" d={tulisan(ke)} />
        </>
      )}
    </>
  );
}

/** Air dari corong, `0 0` di mulut corong. */
export function Air() {
  return <path className="tetes" d="M-14 0V12M6 6V20M-6 30V44M14 36V50M-16 58V72M4 66V80" />;
}

/** Kaktus dalam pot, `0 0` di tengah bibir pot. `miring` dalam derajat, untuk gambar interaktif. */
export function Kaktus({ miring }: { miring?: number }) {
  return (
    <>
      <g className="g-kaktus" style={miring === undefined ? undefined : { transform: `rotate(${miring}deg)` }}>
        <path className="surat benda" d="M-23 8V-88a23 23 0 0 1 46 0V-34H34V-56a10 10 0 0 1 20 0V-30Q54-14 38-14H23V8ZM-23-22H-38Q-54-22-54-38V-62a10 10 0 0 1 20 0V-42H-23" />
        <path className="goresan" d="M-8-84V-74M8-66V-56M-8-46V-36M8-26V-16" />
      </g>
      <path className="surat kayu" d="M-46 0H46L36 56H-36ZM-52-8H52V8H-52Z" />
    </>
  );
}

/** Tanaman berdaun yang memang perlu air, `0 0` di tengah bibir pot. */
export function Daun() {
  return (
    <>
      <path className="surat benda" d="M0 0V-92M0-20Q-44-20-46-54-8-54 0-20ZM0-34Q44-34 46-68 8-68 0-34ZM0-66Q-34-66-36-96-6-96 0-66ZM0-74Q20-86 14-116-10-104 0-74Z" />
      <path className="surat kayu" d="M-42 0H42L33 56H-33ZM-48-8H48V8H-48Z" />
    </>
  );
}

/** Papan bertiang yang berdiri di rak, `0 0` di kaki tiang. */
export function Papan() {
  return (
    <>
      <path className="surat kayu" d="M-5-96H5V-8H26V0H-26V-8H-5Z" />
      <path className="surat aksen" d="M-40-166H40V-92H-40Z" />
      <path className="ikon putih" transform="translate(0 -127) scale(1.150)" d={PANTANG} />
    </>
  );
}

/** Tiap obrolan baru, penyiramnya baru lagi. Pantangan yang tadinya diucapkan ditulis di papan. */
export default function AdeganInstruksi() {
  return (
    <CeritaLepas
      kelas="im"
      tinggi={440}
      label="Penyiram kuning obrolan 1 menyiram kaktus, lalu pembaca bilang jangan. Penyiram obrolan 2 mengulangnya, dan pembaca bilang lagi. Pembaca menaruh papan pantangan. Penyiram obrolan 3 melewati kaktus."
      langkah={[
        { judul: 'Obrolan 1', teks: 'Kaktus ikut disiram.' },
        { judul: 'Obrolan 2', teks: 'Harus bilang lagi.' },
        { judul: 'Tulis di papan', teks: 'Sekali saja.' },
        { judul: 'Obrolan 3', teks: 'Kaktusnya dilewati.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V404H0Z" />
      <path className="tanah" d="M0 404H680V440H0Z" />

      {/* Pembaca, menghadap rak */}
      <path className="baju" d="M14 404V346Q20 306 64 300H128Q178 306 184 346V404Z" />
      <g transform="translate(92 312) scale(1.250)">
        <g className="g-kepala"><Kepala /></g>
      </g>

      {/* Rak tanaman */}
      <path className="surat kayu" d="M226 344H700V362H226ZM250 362H266V404H250Z" />
      <g transform="translate(376 288)"><Kaktus /></g>
      <g transform="translate(494 288)"><Daun /></g>
      <g transform="translate(618 288)"><Daun /></g>

      {/* Ucapan yang sama, dua kali */}
      <g transform="translate(196 88)">
        <g className="g-ucap">
          <path className="surat" d="M-46-46H46V40H-14L-36 64-34 40H-46Z" />
          <path className="ikon" transform="scale(1.350)" d={PANTANG} />
        </g>
      </g>

      {/* Papan: pantangannya sekarang tertulis */}
      <g transform="translate(266 344)">
        <g className="g-papan"><Papan /></g>
      </g>
      <g transform="translate(266 300)">
        <g className="g-tangan"><g transform="rotate(-26) scale(.900)"><Tangan pose="genggam" /></g></g>
      </g>

      {/* Tiga obrolan, tiga penyiram yang mulai dari nol */}
      {['1', '2', '3'].map((ke) => (
        <g key={ke} transform="translate(568 70)">
          <g className={`g-siram-${ke}`}>
            <g transform="rotate(-16)"><Penyiram ke={ke} /></g>
            <g transform="translate(-118 26)"><g className="g-air"><Air /></g></g>
          </g>
        </g>
      ))}
    </CeritaLepas>
  );
}
