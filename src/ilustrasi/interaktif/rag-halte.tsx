import type { GambarInteraktif } from '../../bab/tipe';
import { tulisan } from '../huruf';
import { Kepala, Muncul } from '../potongan';
import '../tokoh.css';
import './rag-halte.css';

/** Tiga jadwal di papan halte, urutannya sama dengan pilihan di isi bab. */
const LEMBAR = [
  { hari: 'Senin', lebar: 113, jam: '22', x: 92 },
  { hari: 'Minggu', lebar: 157, jam: '21', x: 226, lama: true },
  { hari: 'Minggu', lebar: 157, jam: '20', x: 360 },
];

/** Lembar yang dibaca AI menentukan jam yang ia sebut, dan apakah busnya masih ada. */
export default function PilihHalte({ aktif, label }: GambarInteraktif) {
  const ke = aktif.indexOf(true);
  const tepat = ke === 2;
  return (
    <svg className={`panggung kanvas interaktif rh${tepat ? '' : ' kaget'}`} viewBox="0 0 680 440" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V384H0Z" />
      <path className="tanah" d="M0 384H680V440H0Z" />

      {/* Halte */}
      <path className="surat benda" d="M20 52H432V256H20Z" />
      <path className="surat kayu" d="M8 28H444V52H8ZM28 256H40V392H28ZM412 256H424V392H412Z" />

      {/* Bingkai kuning menandai lembar yang dibaca AI */}
      <g className="g-bingkai" style={{ transform: `translate(${LEMBAR[ke].x}px, 154px)` }}>
        <path className="kertas" d="M-68-90H68V90H-68Z" />
      </g>
      {LEMBAR.map(({ hari, lebar, jam, x, lama }, i) => {
        const dibaca = i === ke;
        const garis = dibaca ? 'ikon sedang putih' : 'ikon sedang';
        return (
          <g key={jam} transform={`translate(${x} 154)`}>
            <path
              className={dibaca ? 'surat aksen' : lama ? 'surat kayu' : 'surat'}
              d={lama ? 'M-56-78H56V48L44 56 50 66 34 78H-56Z' : 'M-56-78H56V78H-56Z'}
            />
            <path className={dibaca ? 'ikon putih' : 'ikon'} transform="translate(0 -38) scale(.620)" d={tulisan(hari, -lebar / 2)} />
            <path className={garis} transform="translate(0 32) scale(1.200)" d={tulisan(jam, jam === '21' ? -19.5 : -25.5)} />
            {lama && <path className={dibaca ? 'ikon putih' : 'ikon'} transform="translate(0 64) scale(.460)" d={tulisan('2024', -56.5)} />}
          </g>
        );
      })}

      {/* Jawaban AI */}
      <path className="kertas" d="M476 36H660V150H476Z" />
      <g transform="translate(522 93) scale(1.500)"><path className="ikon sedang" d="M-17 0a17 17 0 1 0 34 0a17 17 0 1 0-34 0M0-10V1L7 6" /></g>
      <path key={ke} className="ikon" transform="translate(610 114) scale(1.200)" d={tulisan(LEMBAR[ke].jam, ke === 1 ? -19.5 : -25.5)} />

      {/* Bus masih menunggu, atau tinggal jejaknya */}
      <g transform="translate(600 392)">
        <g className="g-bus" style={{ transform: tepat ? 'none' : 'translateX(280px)' }}>
          <path className="surat benda" d="M-134-188H140V-16H-134Z" />
          <path className="siluet" d="M-118-166H-60V-16H-118Z" />
          <path className="surat" d="M-44-166H22V-96H-44ZM34-166H140V-96H34Z" />
          <path className="tinta" d="M-30-14a24 24 0 1 0 48 0a24 24 0 1 0-48 0" />
          <path className="latar" d="M-15-14a9 9 0 1 0 18 0a9 9 0 1 0-18 0" />
        </g>
      </g>
      <g transform="translate(570 300)">
        <Muncul saat={!tepat}>
          <path className="goresan putus" d="M140-90H-104V76H140" />
          <path className="coret" d="M-18-24 18 12M18-24-18 12" />
        </Muncul>
      </g>

      <path className="baju" d="M196 446V420Q202 392 236 386H288Q324 392 330 420V446Z" />
      <g transform="translate(260 396) scale(.980)"><Kepala /></g>
    </svg>
  );
}
