import { CeritaLepas } from '../KerangkaCerita';
import { Ikon } from '../ikon';
import { JariJepit, Kepala, Tangan } from '../potongan';
import './tool-mcp.css';

/** Lambang awan hujan untuk kertas, sekitar 44 x 40, titik `0 0` di tengah. */
export const HUJAN = 'M-13 6a8 8 0 0 1 0-16a11 11 0 0 1 21-3a9.500 9.500 0 0 1 4 19ZM-9 12-12 19M1 12-2 19M11 12 8 19';

/** Awan besar di langit, `0 0` di tengah. */
export function Awan() {
  return <path className="surat benda" d="M-70 34a32 32 0 0 1-4-64a46 46 0 0 1 86-16a38 38 0 0 1 60 26a27 27 0 0 1 2 54Z" />;
}

/** Tool bab ini. Poros di `0 0`, lensa ke kanan. */
export function Teropong() {
  return (
    <>
      <path className="surat" d="M-66-11H-48V11H-66Z" />
      <path className="surat aksen" d="M-50-15H16V-22H66V22H16V15H-50Z" />
      <path className="ikon putih" d="M16-14V14" />
    </>
  );
}

const KERUPUK = [
  [-74, -2],
  [-30, -14],
  [-26, 12],
  [22, -10],
  [28, 14],
  [72, 0],
];

/** Tampah berisi kerupuk, `0 0` di tengah. */
function Tampah() {
  return (
    <>
      <path className="surat kayu" d="M-116 0a116 32 0 1 0 232 0a116 32 0 1 0-232 0" />
      <path className="surat" d={KERUPUK.map(([x, y]) => `M${x - 21} ${y}a21 9 0 1 0 42 0a21 9 0 1 0-42 0`).join('')} />
    </>
  );
}

/** Kerupuk dijemur. AI menebak cerah karena tidak bisa melihat langit; teropong yang melihatnya. */
export default function AdeganToolMcp() {
  return (
    <CeritaLepas
      kelas="tm"
      tinggi={440}
      label="Kerupuk dijemur di halaman. Pembaca bertanya apakah nanti hujan. AI menebak cerah, padahal awan hujan mulai datang. Sebuah teropong diarahkan ke langit, dan jawaban AI berganti menjadi hujan. Saat hujan turun, kerupuknya sudah dipindah ke teras."
      langkah={[
        { judul: 'Tanya', teks: 'Nanti hujan, tidak?' },
        { judul: 'AI menebak', teks: 'Cerah, katanya.' },
        { judul: 'Cek langit', teks: 'Ada awan hujan.' },
        { judul: 'Angkat', teks: 'Kerupuknya selamat.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V404H0Z" />
      <path className="tanah" d="M0 404H680V440H0Z" />

      {/* Awan datang dari kiri, lalu hujan */}
      <g transform="translate(116 84)">
        <g className="g-awan"><Awan /></g>
      </g>
      <path className="ikon sedang g-hujan" d="M50 140 36 176M96 140 82 176M142 140 128 176M188 140 174 176M36 206 22 242M82 206 68 242M128 206 114 242M174 206 160 242M220 206 206 242M44 272 34 298M104 272 94 298M164 272 154 298M224 272 214 298" />

      {/* Para-para penjemur */}
      <path className="bangku" d="M44 316H284M66 316 52 404M262 316 276 404" />

      {/* Teras */}
      <path className="surat kayu" d="M396 40H700V74H380Z" />
      <path className="surat kayu" d="M404 74H420V404H404Z" />

      {/* Teropong, tool yang melihat langit */}
      <g transform="translate(340 292)">
        <g className="g-teropong">
          <path className="bangku" d="M0 0-34 112M0 0 34 112M0 0V112" />
          <g className="g-tabung"><Teropong /></g>
        </g>
      </g>

      {/* Pertanyaan pembaca, lalu jawaban AI */}
      <g transform="translate(296 130)">
        <g className="g-tanya">
          <path className="surat" d="M-76-50H76V50H-76Z" />
          <path className="ikon sedang" transform="translate(-34 0) scale(1.700)" d={HUJAN} />
          <g transform="translate(40 0) scale(1.400)"><Ikon nama="tanya" /></g>
        </g>
      </g>
      <g transform="translate(310 130)">
        <g className="g-jawab">
          <path className="kertas" d="M-56-50H56V50H-56Z" />
          <g transform="scale(1.900)">
            <g className="g-cerah"><Ikon nama="matahari" kelas="ikon sedang" /></g>
            <path className="ikon sedang g-mendung" d={HUJAN} />
          </g>
        </g>
      </g>

      {/* Pembaca di teras, menghadap halaman */}
      <path className="baju" d="M478 404V356Q486 316 530 310H602Q650 316 654 356V404Z" />
      <g transform="translate(570 322) scale(-1.250 1.250)">
        <g className="g-kepala"><Kepala /></g>
      </g>

      {/* Tampah dan tangannya, di depan teropong dan tiang */}
      <g transform="translate(548 392)"><g className="g-tangan"><g transform="rotate(-84) scale(.900)"><JariJepit /></g></g></g>
      <g transform="translate(548 362)"><g className="g-tampah"><Tampah /></g></g>
      <g transform="translate(548 392)"><g className="g-tangan"><g transform="rotate(-84) scale(.900)"><Tangan pose="jepit" /></g></g></g>
    </CeritaLepas>
  );
}
