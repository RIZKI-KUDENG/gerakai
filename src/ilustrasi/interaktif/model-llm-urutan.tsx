import type { GambarInteraktif } from '../../bab/tipe';
import { Label } from '../adegan/model-llm';
import { Ikon } from '../ikon';
import { Muncul } from '../potongan';
import '../tokoh.css';

/** Air yang terpakai: model kecil, cek, model besar. Isi galonnya lima, hanya ilustrasi. */
const PAKAI = [1, 0, 3];
/** Tinggi air saat galonnya penuh. */
const PENUH = 160;

/** Tiga tempat di meja untuk tiga langkah. Gelas dan panci diisi dari galon yang sama. */
export default function UrutLangkah({ urutan = [], label }: GambarInteraktif) {
  const sisa = urutan.reduce((n, i) => n - PAKAI[i], 5) / 5;
  const lengkap = urutan.length === 3;
  const sempatDicek = lengkap && urutan[1] === 1;
  const isi = [
    <>
      <path className="kertas" d="M-38-96H38L28 0H-28Z" />
      <path className="surat benda" d="M-38-96a38 10 0 1 0 76 0a38 10 0 1 0-76 0" />
      <g transform="translate(0 -62)"><Label ukuran="S" /></g>
    </>,
    <g transform="translate(0 -92)">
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
      <path className="bangku" d="M-70-108H-84V-84H-70M70-108H84V-84H70" />
      <path className="kertas" d="M-70-136H70V-18Q70 0 52 0H-52Q-70 0-70-18Z" />
      <path className="surat benda" d="M-70-136a70 15 0 1 0 140 0a70 15 0 1 0-140 0" />
      <g transform="translate(0 -88) scale(1.350)"><Label ukuran="L" /></g>
    </>,
  ];
  return (
    <svg className="panggung kanvas interaktif mu" viewBox="0 0 680 400" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V340H0Z" />

      {/* Galon terbalik di atas dispenser */}
      <path className="latar" d="M30 40Q30 22 48 22H150Q168 22 168 40V200Q168 216 134 226V240H64V226Q30 216 30 200Z" />
      <g transform="translate(99 202)">
        <g className="g-air" style={{ transform: `scaleY(${sisa})` }}>
          <path className="benda" d={`M-69 0V-${PENUH}H69V0Z`} />
        </g>
        <path className="benda" d="M-69-1Q-68 14-35 24V38H35V24Q68 14 69-1Z" />
        <g className="g-muka" style={{ transform: `translateY(${-PENUH * sisa}px)` }}>
          <path className="ikon" d="M-68 0q17-9 34 0t34 0 34 0 34 0" />
        </g>
      </g>
      <path className="surat kosong" d="M30 40Q30 22 48 22H150Q168 22 168 40V200Q168 216 134 226V240H64V226Q30 216 30 200Z" />
      <path className="goresan" d="M148 74H168M148 106H168M148 138H168M148 170H168" />
      <path className="surat" d="M44 240H154V344H44Z" />
      <path className="tinta" d="M154 268H182V294H168V282H154Z" />

      <path className="surat kayu" d="M-9 340H689V409H-9Z" />
      {isi.map((gambar, i) => {
        const ke = urutan.indexOf(i);
        return (
          <g key={i} transform="translate(258 342)">
            <g className="g-tempat" style={{ transform: `translateX(${(ke < 0 ? i : ke) * 162}px)` }}>
              <Muncul saat={ke >= 0}>{gambar}</Muncul>
            </g>
          </g>
        );
      })}
      {/* Tempat kosong untuk tiap langkah */}
      <path className="goresan putus" d="M208 366H308M370 366H470M532 366H632" />
    </svg>
  );
}
