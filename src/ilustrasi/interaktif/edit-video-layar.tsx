import type { GambarInteraktif } from '../../bab/tipe';
import { Ikon } from '../ikon';
import { Layang, Muncul } from '../potongan';
import '../tokoh.css';

/** Potongan yang kamu pilih tampil berurutan di layar tancap, ditonton warga dari belakang. */
export default function EditVideoLayar({ aktif, label, urutan = [] }: GambarInteraktif) {
  const semua = aktif.every(Boolean);
  return (
    <svg className="panggung kanvas interaktif" viewBox="0 0 680 430" role="img" aria-label={label}>
      <path className="benda" d="M0 0H680V404H0Z" />
      <path className="kayu" d="M86 10H98V404H86ZM582 10H594V404H582Z" />
      <path
        className="benang"
        d="M92 34 104 46M588 34 576 46M92 246 104 234M588 246 576 234M588 20Q610 50 640 56"
      />
      <path className="surat" d="M104 34H576V246H104Z" />
      <path
        className="surat putus"
        d="M124 56H252V224H124ZM276 56H404V224H276ZM428 56H556V224H428Z"
      />
      {(['papan', 'mangkuk', 'tuang'] as const).map((ikon, i) => {
        const ke = urutan.indexOf(i);
        return (
          <g key={ikon} transform="translate(188 140)">
            <g
              className="g-potong"
              style={{
                transform:
                  ke < 0
                    ? `translate(${i * 152}px, 200px) scale(0)`
                    : `translate(${ke * 152}px, 0)`,
              }}
            >
              <path className={i % 2 ? 'kertas muda' : 'kertas'} d="M-64-84H64V84H-64Z" />
              <g transform="scale(2.300)">
                <Ikon nama={ikon} kelas="ikon tipis" />
              </g>
            </g>
          </g>
        );
      })}
      <g transform="translate(646 60) scale(.560)">
        <g
          className="g-layang"
          style={{ transform: `rotate(${urutan.join('') === '120' ? 0 : 20}deg)` }}
        >
          <Layang />
        </g>
      </g>
      <path className="tanah" d="M0 404H680V430H0Z" />
      {[170, 340, 510].map((x, i) => (
        <g key={x} transform={`translate(${x} 372)`}>
          <path className="siluet" d="M-58 58Q-54 24 0 24T58 58Z" />
          <path
            className="rambut"
            d={
              [
                'M-30 4Q-34-32 0-32T30 4Q26 30 0 30T-30 4Z',
                'M-34 26Q-38-34 0-34T34 26Q0 40-34 26Z',
                'M-28 4Q-32-28 0-28T28 4Q26 30 0 30T-28 4ZM-9-32a9 9 0 1 0 18 0a9 9 0 1 0-18 0',
              ][i]
            }
          />
          <g transform="translate(0 -78)">
            <Muncul saat={semua}>
              <path className="surat" d="M-30-26H30V22H10L0 34-10 22H-30Z" />
              <Ikon nama={urutan.join('') === '120' ? 'mangkuk' : 'tanya'} />
            </Muncul>
          </g>
        </g>
      ))}
    </svg>
  );
}
