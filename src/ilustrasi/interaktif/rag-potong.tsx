import type { GambarInteraktif } from '../../bab/tipe';
import { Ikon } from '../ikon';
import '../tokoh.css';

/** Lambang kecil untuk isi dokumen, sekitar 40 x 40, titik `0 0` di tengah. */
export const LAMBANG = {
  kucing: 'M-15-3V-18L-6-11H6L15-18V-3Q15 14 0 14T-15-3ZM-6-2v.1M6-2v.1M-3 5 0 7 3 5',
  kandang: 'M-19-9H19V16H-19ZM-11-9V16M-4-9V16M4-9V16M11-9V16M-7-9V-16H7V-9',
  koper: 'M-17-8H17V16H-17ZM-7-8V-16H7V-8M-9-8V16M9-8V16',
  rokok: 'M-17 4H9V11H-17ZM15 4V11M3 4V11M13-3q5-5 0-10',
  tiket: 'M-18-11H18V-4a4 4 0 0 0 0 8V11H-18V4a4 4 0 0 0 0-8ZM5-11V11',
};

/** Kucing duduk, `0 0` di lantai. */
export function Kucing() {
  return (
    <>
      <path className="garis" d="M-24-6Q-52-4-46-34" />
      <path className="surat" d="M-28 0Q-36-34-16-44H14Q32-30 26 0Z" />
      <path className="surat" d="M-24-54V-84L-9-72H9L24-84V-54Q24-34 0-34T-24-54Z" />
      <path className="ikon tipis" d="M-4-48 0-45 4-48M-14-46-32-43M14-46 32-43M-10 0V-10M10 0V-10" />
      <path className="tinta" d="M-13-57a3 3 0 1 0 6 0a3 3 0 1 0-6 0M7-57a3 3 0 1 0 6 0a3 3 0 1 0-6 0" />
    </>
  );
}

/** Kucing di dalam kandang, `0 0` di lantai. */
export function DiKandang() {
  return (
    <>
      <path className="surat" d="M-60-104H60V0H-60Z" />
      <g transform="translate(4 -6)"><Kucing /></g>
      <path className="garis" d="M-36-104V0M-12-104V0M12-104V0M36-104V0M-20-104V-122H20V-104" />
      <path className="surat kayu" d="M-66-8H66V4H-66ZM-66-110H66V-100H-66Z" />
    </>
  );
}

const TINGGI = 58;
const BARIS = ['jam', 'koper', 'kucing', 'kandang', 'rokok', 'tiket'] as const;

/** Potongan kecil, sedang, besar: jarak antarstrip dan strip mana yang ikut terbawa. */
const UKURAN = [
  { geser: (i: number) => (i - 2.5) * 11, bawa: [2] },
  { geser: (i: number) => (Math.floor(i / 2) - 1) * 24, bawa: [2, 3] },
  { geser: () => 0, bawa: [0, 1, 2, 3, 4, 5] },
];

function Lambang({ nama, kelas }: { nama: (typeof BARIS)[number]; kelas: string }) {
  return nama === 'jam' ? <Ikon nama="jam" kelas={kelas} /> : <path className={kelas} d={LAMBANG[nama]} />;
}

/** Selembar aturan bus yang dipotong menurut ukuran pilihan. Yang terbawa menentukan nasib kucingnya. */
export default function GeserPotong({ aktif, label }: GambarInteraktif) {
  const ke = aktif.filter(Boolean).length;
  const { geser, bawa } = UKURAN[ke];
  return (
    <svg className="panggung kanvas interaktif rp" viewBox="0 0 680 440" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V404H0Z" />
      <path className="tanah" d="M0 404H680V440H0Z" />

      <path key={ke} className="rute" d={`M250 ${ke ? 220 : 185.5}Q310 ${ke ? 220 : 185.5} 372 120`} />

      {BARIS.map((nama, i) => {
        const ikut = bawa.includes(i);
        return (
          <g key={nama} className="g-strip" style={{ transform: `translate(${ikut ? 34 : 14}px, ${220 + (i - 2.5) * TINGGI + geser(i)}px)` }}>
            <path className={ikut ? 'surat aksen' : 'surat'} d={`M0-${TINGGI / 2}H232V${TINGGI / 2}H0Z`} />
            <g transform="translate(38 0)"><Lambang nama={nama} kelas={ikut ? 'ikon sedang putih' : 'ikon sedang'} /></g>
            <path
              className={ikut ? 'ikon sedang putih' : 'ikon sedang'}
              d={nama === 'kucing' ? 'M80 0 90 10 110-12' : nama === 'rokok' ? 'M82-12 106 12M106-12 82 12' : 'M78-8H200M78 9H156'}
            />
          </g>
        );
      })}

      {/* Bus, pintunya terbuka */}
      <path className="surat benda" d="M462 214H700V392H462Z" />
      <path className="siluet" d="M480 234H596V392H480Z" />
      <path className="surat" d="M612 234H700V310H612Z" />
      <path className="tinta" d="M630 392a26 26 0 1 0 52 0a26 26 0 1 0-52 0" />
      <path className="latar" d="M646 392a10 10 0 1 0 20 0a10 10 0 1 0-20 0" />

      {/* Jawaban AI, disusun hanya dari yang terbawa */}
      <path className="kertas" d="M362 26H662V178H362Z" />
      {ke === 0 && (
        <>
          <g transform="translate(462 104) scale(2.300)"><Lambang nama="kucing" kelas="ikon tipis" /></g>
          <path className="ikon" d="M548 104 566 122 602 80" />
          <path className="coret" d="M518 292 558 332M558 292 518 332" style={{ stroke: '#fff' }} />
        </>
      )}
      {ke === 1 && (
        <>
          <g transform="translate(462 158) scale(.900)"><DiKandang /></g>
          <path className="ikon" d="M560 104 578 122 614 80" />
        </>
      )}
      {ke === 2 &&
        BARIS.map((nama, i) => (
          <g key={nama} transform={`translate(${402 + (i % 3) * 96} ${68 + Math.floor(i / 3) * 66})`}>
            <Lambang nama={nama} kelas="ikon sedang" />
            <path className="ikon sedang" d="M28-6H52M28 8H42" />
          </g>
        ))}

      {ke === 1 ? (
        <g transform="translate(538 388) scale(.840)"><DiKandang /></g>
      ) : (
        <g transform="translate(404 404)"><Kucing /></g>
      )}
      {ke === 2 && <g transform="translate(404 288) scale(1.300)"><Ikon nama="tanya" /></g>}
    </svg>
  );
}
