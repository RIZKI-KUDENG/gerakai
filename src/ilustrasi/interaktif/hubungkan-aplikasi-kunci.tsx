import type { GambarInteraktif } from '../../bab/tipe';
import { Ikon } from '../ikon';
import { Layang } from '../potongan';
import '../tokoh.css';

/** Layang-layang membawa gelang berisi lima kunci. Tiap ketukan memindahkan satu kunci kembali ke papan gantungan di rumahmu. */
export default function HubungkanAplikasiKunci({ aktif, label }: GambarInteraktif) {
  // Makin banyak kunci di gelang, makin miring layang-layangnya.
  const miring = `rotate(${aktif.filter((a) => !a).length * 2.2}deg)`;
  return (
    <svg className="panggung kanvas interaktif" viewBox="0 0 680 420" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V420H0Z" />
      <path className="surat kayu" d="M340 56H660V356H340Z" />
      {(
        [
          ['kartu', 420, 96],
          ['berkas', 580, 96],
          ['warga', 420, 236],
          ['sampah', 580, 236],
        ] as const
      ).map(([ikon, x, y]) => (
        <g key={ikon} transform={`translate(${x} ${y})`}>
          <circle className="tinta" r="6" />
          <g transform="translate(-46 34) scale(.950)">
            <Ikon nama={ikon} />
          </g>
        </g>
      ))}
      <path className="benang" d="M160 84Q60 40-10 60" />
      <g transform="translate(160 84)">
        <g className="g-gelang" style={{ transform: miring }}>
          <path className="benang" d="M0 60V102" />
          <path className="surat kosong" d="M-46 148a46 46 0 1 0 92 0a46 46 0 1 0-92 0" />
          <Layang />
          <g transform="translate(0 194)">
            <path
              className="surat aksen"
              d="M-20 8a20 20 0 1 0 40 0a20 20 0 1 0-40 0M-6 28H6V92H22V104H6V112H-6Z"
            />
            <g transform="translate(0 8) scale(.620)">
              <Ikon nama="kalender" kelas="ikon putih" />
            </g>
          </g>
        </g>
      </g>
      {(
        [
          ['kartu', 420, 96, 55, -46, 141],
          ['berkas', 580, 96, 28, -33, 181],
          ['warga', 420, 236, -28, 33, 181],
          ['sampah', 580, 236, -55, 46, 141],
        ] as const
      ).map(([ikon, x, y, sudut, gx, gy], i) => (
        <g key={ikon} transform={`translate(${x} ${y})`}>
          <g
            className="g-kunci"
            style={{
              transform: aktif[i]
                ? 'none'
                : `translate(${160 - x}px, ${84 - y}px) ${miring} translate(${gx}px, ${gy}px) rotate(${sudut}deg) translateY(-8px)`,
            }}
          >
            <path
              className="surat"
              d="M-18 8a18 18 0 1 0 36 0a18 18 0 1 0-36 0M-5 26H5V84H20V95H5V102H-5Z"
            />
            <g transform="translate(0 8) scale(.560)">
              <Ikon nama={ikon} />
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}
