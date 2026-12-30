import type { GambarInteraktif } from '../../bab/tipe';
import { LayangLabel } from '../adegan/model-llm';
import { Ikon } from '../ikon';
import { Muncul } from '../potongan';
import '../tokoh.css';

/** Benang yang terpakai: model kecil, cek, model besar. Isi gulungannya lima, hanya ilustrasi. */
const PAKAI = [1, 0, 3];

/** Tiga patok untuk tiga langkah. Yang terbang memakai benang dari gulungan yang sama. */
export default function UrutLangkah({ urutan = [], label }: GambarInteraktif) {
  const sisa = urutan.reduce((n, i) => n - PAKAI[i], 5);
  const lengkap = urutan.length === 3;
  const sempatDicek = lengkap && urutan[1] === 1;
  const isi = [
    <>
      <path className="benang" d="M0 0Q-20-90 0-176" />
      <g transform="translate(0 -176)">
        <LayangLabel ukuran="S" s={0.7} />
      </g>
    </>,
    <g transform="translate(0 -101)">
      <g transform="scale(3) rotate(45) translate(4 4)">
        <circle className="latar" cx="-4" cy="-4" r="11" />
        <Ikon nama="cari" kelas="ikon tipis" />
      </g>
      <g transform="scale(1.300)">
        <Muncul saat={sempatDicek}>
          <Ikon nama="centang" />
        </Muncul>
        <Muncul saat={lengkap && !sempatDicek}>
          <Ikon nama="tanya" />
        </Muncul>
      </g>
    </g>,
    <>
      <path className="benang" d="M0 0Q-24-120 0-232" />
      <g transform="translate(0 -232)">
        <LayangLabel ukuran="L" s={1.25} />
      </g>
    </>,
  ];
  return (
    <svg className="panggung kanvas interaktif mu" viewBox="0 0 680 400" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V340H0Z" />
      <path className="kayu" d="M0 340H680V400H0Z" />
      <path className="benang" d="M90 334Q160 366 254 344H582" />

      <path className="surat" d="M80 206H100V344H80Z" />
      <g transform="translate(90 276)">
        <g className="g-gulungan" style={{ transform: `scaleX(${(1 + sisa) / 6})` }}>
          <path className="surat benda" vectorEffect="non-scaling-stroke" d="M-50-56H50V56H-50Z" />
          <path
            className="goresan"
            vectorEffect="non-scaling-stroke"
            d="M-50-34 50-42M-50-14 50-22M-50 6 50-2M-50 26 50 18M-50 46 50 38"
          />
        </g>
      </g>
      <path
        className="surat kayu"
        d="M28 208a62 12 0 0 0 124 0a62 12 0 0 0-124 0M28 344a62 12 0 0 0 124 0a62 12 0 0 0-124 0"
      />

      {isi.map((gambar, i) => {
        const ke = urutan.indexOf(i);
        return (
          <g key={i} transform="translate(254 340)">
            <g className="g-patok" style={{ transform: `translateX(${(ke < 0 ? i : ke) * 164}px)` }}>
              <Muncul saat={ke >= 0}>{gambar}</Muncul>
            </g>
          </g>
        );
      })}
      <path className="surat kayu" d="M245 330H263L259 370H249ZM409 330H427L423 370H413ZM573 330H591L587 370H577Z" />
    </svg>
  );
}
