import { CeritaLepas } from '../KerangkaCerita';
import { lebarTulisan, tulisan } from '../huruf';
import { Ikon } from '../ikon';
import { JariJepit, Tangan } from '../potongan';
import './loop-pengaman-batas.css';

/** Pemindai kuning AI, mulut sorot di bawah `0 0`. */
function PemindaiAI() {
  return (
    <>
      <path className="kertas" d="M-50-66H50L64-14H-64ZM-16-108H16V-66H-16Z" />
      <path className="tinta" d="M-52-14H52V-4H-52Z" />
      <path className="ikon sedang" transform="translate(-18 -26) scale(.720)" d={tulisan('AI')} />
    </>
  );
}

/** Label barang memang sobek; batas 3 percobaan menghentikan AI supaya tidak memindai selamanya. */
export default function SelaLoopBatas() {
  return (
    <CeritaLepas
      kelas="lb"
      tinggi={420}
      label="Di meja ada kotak barang yang stiker kode batangnya sobek separuh, serta papan hijau zaitun bertulisan batas 3. Pemindai kuning AI mencoba membaca kode itu tiga kali dari sudut berbeda dan ketiganya gagal. Begitu kotak ketiga pada papan batas 3 terisi tanda silang, pemindai berhenti dan menyodorkan kartu laporan label sobek ke tangan pembaca."
      langkah={[
        { judul: 'Coba 1', teks: 'Labelnya sobek.' },
        { judul: 'Coba 2', teks: 'Miring juga gagal.' },
        { judul: 'Coba 3, batas', teks: 'Hitungan habis.' },
        { judul: 'Berhenti, lapor', teks: 'Serahkan ke kamu.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V342H0Z" />
      <path className="surat kayu" d="M-9 342H689V426H-9Z" />

      {/* Papan penghitung batas berhenti milik pembaca */}
      <path className="surat aksen" d="M20 24H238V166H20Z" />
      <path
        className="ikon putih sedang"
        transform="translate(129 62) scale(.680)"
        d={tulisan('batas 3', -lebarTulisan('batas 3') / 2)}
      />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${61 + i * 68} 118)`}>
          <path className="surat" d="M-25-25H25V25H-25Z" />
          <g className={`g-silang-${i + 1}`}>
            <g transform="scale(.840)"><Ikon nama="silang" /></g>
          </g>
        </g>
      ))}

      {/* Kotak barang dengan kode batang yang sobek separuh */}
      <path className="surat benda" d="M256 202H426V342H256Z" />
      <path className="surat" d="M276 232H342L328 258 344 282 326 312H276Z" />
      <path className="ikon sedang" d="M292 246V298M306 246V298M318 246V298" />
      {/* Sobekan separuh labelnya jatuh di meja */}
      <path className="surat" d="M438 318 482 304 492 338 444 342Z" />
      <path className="ikon sedang" d="M458 316 462 334M474 312 478 332" />

      {/* Pemindai AI dan sorotannya: parkir rapi di atas kotak tanpa menyentuh papan batas 3 */}
      <g transform="translate(342 132)">
        <g className="g-pemindai">
          <PemindaiAI />
          <path className="garis putus g-sorot" d="M-40 4-58 96M0 4V96M40 4 58 96" />
        </g>
      </g>

      {/* Kartu laporan masalah dari AI ke tangan pembaca: jempol di tepi kartu, tidak menutupi ? */}
      <g transform="translate(602 222)">
        <g className="g-tangan">
          <g transform="scale(-.850 .850)">
            <JariJepit />
          </g>
        </g>
      </g>
      <g transform="translate(534 216)">
        <g className="g-lapor">
          <path className="kertas" d="M-64-66H64V66H-64Z" />
          <path className="surat" d="M-48-40H-8L-18-16-6 2-20 24H-48Z" />
          <path className="ikon tipis" d="M-36-28V12M-26-28V12" />
          <g transform="translate(16 -6) scale(1.080)"><Ikon nama="tanya" /></g>
        </g>
      </g>
      <g transform="translate(602 222)">
        <g className="g-tangan">
          <g transform="scale(-.850 .850)">
            <Tangan pose="jepit" />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
