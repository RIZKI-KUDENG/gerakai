import { CeritaLepas } from '../KerangkaCerita';
import { tulisan } from '../huruf';
import { LAMBANG } from '../interaktif/rag-potong';
import { Tangan } from '../potongan';
import './rag-koper.css';

/** Koper pembaca, `0 0` di tengah alasnya. */
function Koper() {
  return (
    <>
      <path className="surat" d="M-26-96V-124H26V-96H18V-116H-18V-96Z" />
      <path className="surat benda" d="M-50-96H50V-6H-50Z" />
      <path className="garis" d="M-26-96V-6M26-96V-6" />
      <path className="tinta" d="M-40-3a5 5 0 1 0 10 0a5 5 0 1 0-10 0M30-3a5 5 0 1 0 10 0a5 5 0 1 0-10 0" />
    </>
  );
}

/** Sumbernya menulis satu koper, AI menyebut dua. Baru ketahuan setelah lembarnya dibuka. */
export default function SelaRagKoper() {
  return (
    <CeritaLepas
      kelas="rk"
      tinggi={420}
      label="AI menjawab dua koper boleh dibawa dan menunjuk sumbernya. Pembaca membuka lembar sumber itu; di sana tertulis satu koper. Satu koper masuk bagasi, yang satu lagi dibawa pulang."
      langkah={[
        { judul: 'AI menjawab', teks: 'Dua koper boleh.' },
        { judul: 'Buka', teks: 'Lihat sumbernya.' },
        { judul: 'Bandingkan', teks: 'Di sini cuma satu.' },
        { judul: 'Betulkan', teks: 'Bawa satu saja.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V380H0Z" />
      <path className="tanah" d="M0 380H680V420H0Z" />

      {/* Bagasi bus */}
      <path className="surat benda" d="M462 120H700V360H462Z" />
      <path className="surat" d="M482 136H584V196H482ZM598 136H700V196H598Z" />
      <path className="siluet" d="M486 222H660V346H486Z" />
      <path className="surat benda" d="M474 206H672V222H474Z" />

      {/* Jawaban AI, pitanya menunjuk ke sumbernya */}
      <g transform="translate(150 130)"><path className="rute g-pita" d="M0 0V100" /></g>
      <g transform="translate(150 80)">
        <g className="g-jawab">
          <path className="kertas" d="M-116-56H116V56H-116Z" />
          <path className="ikon" transform="translate(-84 20) scale(1.350)" d={tulisan('2')} />
          <path className="ikon sedang" transform="translate(2 0) scale(1.500)" d={LAMBANG.koper} />
          <path className="ikon sedang" transform="translate(68 0) scale(1.500)" d={LAMBANG.koper} />
        </g>
      </g>

      {/* Lembar sumber, terlipat lalu dibuka */}
      <g transform="translate(66 210)">
        <path className="surat aksen" d="M0 0H168V126H0Z" />
        <g transform="translate(84 64)">
          <g className="g-satu">
            <path className="ikon putih" transform="translate(-50 24) scale(1.350)" d={tulisan('1')} />
            <path className="ikon putih sedang" transform="translate(26 0) scale(1.500)" d={LAMBANG.koper} />
          </g>
        </g>
        <path className="surat g-sampul" d="M0 0-54-16V110L0 126Z" />
        <g className="g-lipat">
          <path className="surat" d="M0 0H168V126H0Z" />
          <path className="garis-tipis" d="M24 34H144M24 58H144M24 82H100" />
        </g>
        <g transform="translate(130 122)">
          <g className="g-buka"><g transform="rotate(-84) scale(.900)"><Tangan pose="jepit" /></g></g>
        </g>
      </g>

      {/* Satu koper masuk bagasi, satunya dibawa pulang */}
      <g transform="translate(574 346)"><g className="g-koper-2"><Koper /></g></g>
      <g transform="translate(300 370)"><g className="g-koper-1"><Koper /></g></g>
      <g transform="translate(300 248)">
        <g className="g-tangan"><g transform="rotate(90) scale(.900)"><Tangan pose="genggam" /></g></g>
      </g>
    </CeritaLepas>
  );
}
