import type { GambarInteraktif } from '../../bab/tipe';
import { Ikon } from '../ikon';
import { Layang, Muncul } from '../potongan';
import '../tokoh.css';

/** Tiap ketukan meletakkan satu klip di jalurnya sendiri pada garis waktu. */
export default function EditVideoLapis({ aktif, label }: GambarInteraktif) {
  const n = aktif.filter(Boolean).length;
  const semua = aktif.every(Boolean);
  return (
    <svg className="panggung kanvas interaktif" viewBox="0 0 680 420" role="img" aria-label={label}>
      <path className="benda" d="M0 0H680V420H0Z" />
      <path className="surat" d="M180 10H500V196H180Z" />
      <g transform="translate(84 92) scale(.900)">
        <g className="g-layang" style={{ transform: `rotate(${semua ? 0 : -16}deg)` }}>
          <Layang />
        </g>
      </g>
      <path className="benang" d="M84 150Q80 190 20 200V245H44M20 245V339H44" />
      <g transform="translate(340 92) scale(2.800)">
        <Muncul saat={aktif[1]}>
          <Ikon nama="mangkuk" kelas="ikon tipis" />
        </Muncul>
      </g>
      <g transform="translate(232 58) scale(1.500)">
        <Muncul saat={aktif[0]}>
          <Ikon nama="obrolan" />
        </Muncul>
      </g>
      <g transform="translate(340 172)">
        <Muncul saat={aktif[2]}>
          <path className="kertas" d="M-104-16H104V16H-104Z" />
          <path className="ikon" d="M-84 0H84" />
        </Muncul>
      </g>
      <g transform="translate(452 58) scale(1.300)">
        <Muncul saat={aktif[3]}>
          <Ikon nama="musik" />
        </Muncul>
      </g>
      {(['suara', 'mangkuk', 'papan', 'musik'] as const).map((ikon, i) => (
        <g key={ikon} transform={`translate(112 ${226 + i * 47})`}>
          <g transform="translate(-44 19) scale(.850)">
            <Ikon nama={ikon} />
          </g>
          <path className="latar" d="M0 0H544V38H0Z" />
          <g className="g-klip" style={{ transform: aktif[i] ? 'none' : 'translateX(600px)' }}>
            <path
              className={i % 2 ? 'surat' : 'kertas'}
              d={['M4 3H430V35H4Z', 'M4 3H430V35H4Z', 'M96 3H400V35H96Z', 'M4 3H540V35H4Z'][i]}
            />
            <path
              className="garis"
              d={
                [
                  'M20 19h16l8-10 10 20 10-24 10 26 10-18 10 10 10-14 10 16 10-6h40l8-10 10 20 10-24 10 26 10-18 10 10 10-14 10 16 10-6h40l8-10 10 20 10-24 10 26 10-18 10 10 10-14 10 16 10-6h30',
                  'M110 3V35M216 3V35M322 3V35',
                  'M116 19H380',
                  'M20 24q14-12 28 0t28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0',
                ][i]
              }
            />
          </g>
        </g>
      ))}
      <g transform="translate(116 214)">
        <g className="g-waktu" style={{ transform: `translateX(${n * 106}px)` }}>
          <path className="batas" d="M0 0V198" />
          <path className="penanda" d="M-13-20H13V-6L0 8-13-6Z" />
        </g>
      </g>
    </svg>
  );
}
