import { tulisan } from '../huruf';
import { CeritaLepas } from '../KerangkaCerita';
import { Tangan } from '../potongan';
import './token-batas.css';

/** Spanduk yang kainnya habis di tengah kata. Kain sambungan dari pembaca membuatnya selesai. */
export default function SelaTokenBatas() {
  return (
    <CeritaLepas
      kelas="tt"
      tinggi={420}
      label="Kuas kuning menulis Selamat Datang di spanduk, tetapi kainnya habis setelah Selamat Dat dan catnya menetes. Pembaca menarik kain sambungan sampai tiang berikutnya, lalu kuas melanjutkan ang."
      langkah={[
        { judul: 'AI menulis', teks: 'Satu spanduk.' },
        { judul: 'Berhenti', teks: 'Kainnya habis.' },
        { judul: 'Sambung', teks: 'Kamu beri kain lagi.' },
        { judul: 'Lanjutkan', teks: 'Dari huruf terakhir.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V372H0Z" />
      <path className="tanah" d="M0 372H680V420H0Z" />
      <g transform="translate(0 26)">
      <path className="surat kayu" d="M18 34H34V366H18ZM500 34H516V366H500ZM650 34H666V366H650Z" />

      {/* Tulisannya sudah lengkap di kain; penutup sewarna kain bergeser bersama kuas */}
      <path className="tinta" d="M26 64H508V176H26Z" />
      <path className="rute cat" d={tulisan('SELAMAT DAT')} transform="translate(46 142) scale(1.220)" />
      <g transform="translate(508 0)">
        <path className="tinta g-tutup-1" d="M-470 66H0V174H-470Z" />
      </g>
      <g transform="translate(508 0)">
        <g className="g-kain">
          <path className="tinta" d="M0 64H150V176H0Z" />
          <path className="rute cat" d={tulisan('ANG')} transform="translate(17 142) scale(1.220)" />
          <g transform="translate(147 0)">
            <path className="tinta g-tutup-2" d="M-138 66H0V174H-138Z" />
          </g>
          <path className="batas tepi" d="M3 67H147V173H3Z" />
        </g>
      </g>
      </g>

      <g transform="translate(548 200)">
        <path className="kertas g-tetes" d="M0-14q-13 21 0 28 13-7 0-28Z" />
      </g>

      <g transform="translate(658 154)">
        <g className="g-tangan">
          <g transform="scale(-.800 .800) rotate(-38)">
            <Tangan pose="jepit" />
          </g>
        </g>
      </g>

      {/* Kuas, titik 0 0 di ujung bulunya; awal dan akhirnya berdiri di kaleng */}
      <g transform="translate(420 350)">
        <g className="g-kuas">
          <g className="g-ayun">
            <g transform="rotate(36)">
              <path className="kertas" d="M0 0Q-15-12-13-36H13Q13-12 0 0ZM-7-58H7L5-138Q0-146-5-138Z" />
              <path className="surat" d="M-14-58H14V-36H-14Z" />
            </g>
          </g>
        </g>
      </g>
      <path className="surat benda" d="M382 312H452V388H382Z" />
      <path className="kertas" d="M384 314H450V324q-8 0-8 12t-8 0-8-10H384Z" />
    </CeritaLepas>
  );
}
