import type { GambarInteraktif } from '../../bab/tipe';
import { Ikon } from '../ikon';
import { Layang, Muncul } from '../potongan';
import '../tokoh.css';

/** Udang di menu ikut masuk ke daftar belanja, jadwal masak, dan undangan, seperti turun tangga. */
export default function WorkflowDasarUdang({ aktif, label }: GambarInteraktif) {
  const n = aktif.filter(Boolean).length;
  const semua = aktif.every(Boolean);
  return (
    <svg className="panggung kanvas interaktif" viewBox="0 0 680 390" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V390H0Z" />
      <path className="benang" d="M590 74Q360 0 148 60" />
      <g transform="translate(590 78)">
        <g className="g-layang" style={{ transform: semua ? 'none' : `rotate(${28 - n * 8}deg)` }}>
          <Layang />
        </g>
      </g>
      {(['mangkuk', 'keranjang', 'jam', 'kartu'] as const).map((ikon, i) => {
        const jadi = i < 4 - n;
        return (
          <g key={ikon} transform={`translate(${84 + i * 160} ${74 + i * 78})`}>
            {i > 0 && <path className="ikon" d="M-92-78H0V-66M-9-75 0-65 9-75" />}
            <path className="surat putus" d="M-62-58H62V58H-62Z" />
            <Muncul saat={jadi}>
              <path className={i % 2 ? 'kertas muda' : 'kertas'} d="M-62-58H62V58H-62Z" />
            </Muncul>
            <g transform="translate(-28 -4) scale(1.150)">
              <Ikon nama={ikon} />
            </g>
            <g transform="translate(30 -4) scale(1.150)">
              <Muncul saat={jadi}>
                <Ikon nama="udang" />
              </Muncul>
            </g>
            {i === 0 && (
              <g transform="translate(30 -4) scale(1.500)">
                <Muncul saat={semua}>
                  <path className="batas" d="M-15-15 15 15M15-15-15 15" />
                </Muncul>
              </g>
            )}
          </g>
        );
      })}
      <g transform="translate(646 366)">
        <g className="g-periksa" style={{ transform: `translate(${-n * 160}px, ${-n * 78}px)` }}>
          <g transform="translate(-6 -12)">
            <circle className="surat aksen" r="25" />
            <g transform="scale(.900)">
              <Ikon nama="cari" kelas="ikon putih" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
