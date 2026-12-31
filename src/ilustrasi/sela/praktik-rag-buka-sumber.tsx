import { CeritaLepas } from '../KerangkaCerita';
import { tulisan } from '../huruf';
import { JariJepit, Tangan } from '../potongan';
import './praktik-rag-buka-sumber.css';

/** Jawaban kuning membawa pembaca kembali ke baris yang mendukungnya. */
export default function BukaSumberPraktikRag() {
  return (
    <CeritaLepas
      kelas="prb"
      tinggi={440}
      label="Kartu jawaban kuning menunjuk halaman dua dalam panduan balai. Tangan membukanya dan mencocokkan jam dengan baris aslinya."
      langkah={[
        { judul: 'Ketuk sumber', teks: 'Buka halaman 2.' },
        { judul: 'Cocokkan', teks: 'Cari kalimat asli.' },
        { judul: 'Nilai', teks: 'Jamnya cocok.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V396H0Z" />
      <path className="tanah" d="M0 396H680V440H0Z" />
      {/* Halaman asli */}
      <path className="surat kayu" d="M60 124Q196 92 330 130V354Q196 318 60 350ZM330 130Q464 92 600 124V350Q464 318 330 354Z" />
      <path className="surat" d="M76 142Q196 112 314 146V328Q196 298 76 328ZM346 146Q464 112 584 142V328Q464 298 346 328Z" />
      <path className="ikon" d="M98 174H286M98 198H270M98 222H284M98 246H256M370 174H552M370 198H552M370 222H552" />
      <g className="g-baris">
        <path className="surat aksen" d="M362 242H558V276H362Z" />
        <path className="ikon putih" transform="translate(380 267) scale(.44)" d={tulisan('21.00')} />
      </g>
      {/* Penunjuk jawaban tampil sebelum sumber dibuka. */}
      <path className="kertas g-kartu" d="M224 20H456V98H224Z" />
      <path className="ikon" transform="translate(260 72) scale(.66)" d={tulisan('21.00')} />
      <path className="ikon" d="M244 86H436" />
      <path className="rute g-arah" d="M340 100V132Q340 158 460 240" />
      <g transform="translate(474 304)">
        <g className="g-tangan"><g transform="rotate(-70) scale(.82)"><JariJepit /></g></g>
      </g>
      <g transform="translate(474 304)">
        <g className="g-tangan"><g transform="rotate(-70) scale(.82)"><Tangan pose="jepit" /></g></g>
      </g>
    </CeritaLepas>
  );
}
