import { CeritaLepas } from '../KerangkaCerita';
import { tulisan } from '../huruf';
import { JariJepit, Tangan } from '../potongan';
import './tool-mcp-obeng.css';

/** Bentuk pangkal mata obeng dan lubang gagangnya, `0 0` di tengah. */
const BENTUK = {
  segitiga: 'M-20 18 0-18 20 18Z',
  kotak: 'M-19 18V-18H19V18Z',
  enam: 'M-12 18-21 0-12-18H12L21 0 12 18Z',
};
type Lama = 'segitiga' | 'kotak';

/** Bentuk lama berganti menjadi segi enam. Semua lubang dan pangkal memakai gerak yang sama. */
function Ganti({ lama, kelas }: { lama: Lama; kelas: string }) {
  return (
    <g transform="translate(0 -20)">
      <path className={`${kelas} g-lama`} d={BENTUK[lama]} />
      <path className={`${kelas} g-baru`} d={BENTUK.enam} />
    </g>
  );
}

/** Gagang obeng kuning: aplikasi AI. Mulut lubangnya di `0 0`, menghadap ke kanan. */
function Gagang({ lama, d }: { lama: Lama; d: string }) {
  return (
    <>
      <path className="surat benda" d="M-66-9H-40V9H-66Z" />
      <path className="surat benda" d="M-44-27H0V27H-44Z" />
      <g transform="rotate(-90)"><Ganti lama={lama} kelas="siluet" /></g>
      <path className="kertas" d={d} />
      <path className="surat benda" d="M-78-25H-65V25H-78Z" />
      <path className="ikon sedang g-alur" d="M-208-29H-112M-208 29H-112" />
      <path className="ikon" transform="translate(-225 9) scale(.600)" d={tulisan('aplikasi AI')} />
    </>
  );
}

const UJUNG = {
  minus: 'M-7 50-15 66V80H15V66L7 50Z',
  plus: 'M-13 50H13V62L4 80H-4L-13 62Z',
};

/** Mata obeng: tool. Pangkalnya di `0 0`, ujungnya di `y` 80. */
function Mata({ lama, ujung = 'minus' }: { lama: Lama; ujung?: keyof typeof UJUNG }) {
  return (
    <>
      <path className="surat aksen" d="M-8-4H8V52H-8Z" />
      <path className="surat aksen" d={UJUNG[ujung]} />
      {ujung === 'plus' && <path className="ikon putih tipis" d="M0 56V74" />}
      <Ganti lama={lama} kelas="surat aksen" />
    </>
  );
}

/** Dua gagang, satu mata obeng. Baru cocok ke keduanya setelah ukuran pangkalnya disepakati. */
export default function SelaToolMcpObeng() {
  return (
    <CeritaLepas
      kelas="to"
      tinggi={440}
      label="Dua gagang obeng bertulisan aplikasi AI, dan sekotak mata obeng bertulisan tool. Mata obeng berpangkal segitiga pas di gagang pertama, tetapi tidak masuk ke gagang kedua yang lubangnya kotak. Setelah semua lubang dan pangkal dibuat segi enam, mata obeng yang sama bisa dipakai di gagang kedua, dan sekrupnya terpasang."
      langkah={[
        { judul: 'Pas di sini', teks: 'Sama-sama segitiga.' },
        { judul: 'Pindah', teks: 'Lubangnya kotak.' },
        { judul: 'Samakan', teks: 'Semua segi enam.' },
        { judul: 'Pakai lagi', teks: 'Dua gagang bisa.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V440H0Z" />

      {/* Sekrup, lalu tiang kayu yang menelan batangnya */}
      {[120, 320].map((y, i) => (
        <g key={y} transform={`translate(386 ${y})`}>
          <g className={`g-sekrup-${i + 1}`}>
            <g transform="rotate(-90)">
              <path className="surat benda" d="M-7 14H7V52H-7ZM-28 0H-15V6H15V0H28L18 16H-18Z" />
              <path className="goresan" d="M-10 28 10 22M-10 38 10 32" />
            </g>
          </g>
        </g>
      ))}
      <path className="surat kayu" d="M402-9H446V449H402Z" />

      {/* Kotak mata obeng: server, bisa berisi beberapa tool */}
      <path className="surat benda" d="M470 96H662V356H470Z" />
      <path className="latar" d="M484 110H648V288H484Z" />
      <g transform="translate(528 180)"><Mata lama="segitiga" ujung="plus" /></g>
      <g transform="translate(604 180)"><Mata lama="kotak" /></g>
      <path className="surat benda" d="M484 192H648V206H484Z" />
      <path className="ikon" transform="translate(529 338) scale(.900)" d={tulisan('tool')} />

      <g transform="translate(240 120)">
        <g className="g-gagang-1"><Gagang lama="segitiga" d="M-72-20C-90-20-96-44-128-44H-194C-222-44-236-28-236 0S-222 44-194 44H-128C-96 44-90 20-72 20Z" /></g>
      </g>
      <g transform="translate(306 320)">
        <g className="g-gagang-2"><Gagang lama="kotak" d="M-72-20H-84Q-92-20-94-32T-106-44H-226Q-236-44-236-34V34Q-236 44-226 44H-106Q-96 44-94 32T-84 20H-72Z" /></g>
      </g>
      <g transform="translate(262 386)"><path className="coret g-coret" d="M-14-14 14 14M14-14-14 14" /></g>

      {/* Mata obeng yang dipindah tangan */}
      <g transform="translate(344 314)"><g className="g-tangan"><g transform="rotate(90) scale(.900)"><JariJepit /></g></g></g>
      <g transform="translate(306 320)"><g className="g-mata"><g transform="rotate(-90)"><Mata lama="segitiga" /></g></g></g>
      <g transform="translate(344 314)"><g className="g-tangan"><g transform="rotate(90) scale(.900)"><Tangan pose="jepit" /></g></g></g>
    </CeritaLepas>
  );
}
