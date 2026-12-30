import type { GambarInteraktif } from '../../bab/tipe';
import { Syarat } from '../adegan/konteks';
import { Ikon } from '../ikon';
import { Kepala, Layang, Muncul } from '../potongan';
import '../tokoh.css';

/** Tiga jendela berdaun: obrolan tadi, file, instruksi aplikasi. Urutannya sama dengan `bahan`. */
const LETAK = [[212, 24], [36, 214], [212, 214]];
const BARIS = ['ayam', 'uang', 'obrolan'] as const;

/** Rumah dilihat dari luar: yang terbaca hanya jendela yang terbuka. */
export default function RacikBacaan({ aktif, label }: GambarInteraktif) {
  const isi = [
    <>
      <path className="surat" d="M12 14H88V44H12Z" />
      <path className="ikon" d="M26 29H70" />
      <path className="kertas" d="M52 54H128V84H52Z" />
      <path className="ikon" d="M66 69H112" />
      <g transform="translate(46 120)"><Syarat s={0.62} /></g>
    </>,
    <>
      <path className="surat" d="M26 14H92L116 38V146H26Z" />
      <path className="goresan" d="M92 14V38H116" />
      <g transform="translate(70 62)"><Ikon nama="uang" /></g>
      <path className="ikon" d="M44 100H98M44 124H80" />
    </>,
    <>
      <path className="surat benda" d="M34 8H108V152H34Z" />
      <path className="latar" d="M42 22H100V138H42Z" />
      <path className="ikon" d="M50 46 55 52 64 40M50 80 55 86 64 74M50 114 55 120 64 108M76 46H90M76 80H90M76 114H90" />
    </>,
  ];
  return (
    <svg className="panggung kanvas interaktif kc" viewBox="0 0 680 420" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H392V396H0Z" />
      <path className="tanah" d="M0 396H680V420H0Z" />

      {/* Jendela pembaca, selalu terbuka */}
      <path className="surat benda" d="M36 24H178V184H36Z" />
      <svg x="38" y="26" width="138" height="156" viewBox="38 26 138 156">
        <path className="baju" d="M60 196V178Q66 164 88 162H126Q148 166 152 196Z" />
        <g transform="translate(104 168) scale(.900)"><Kepala /></g>
      </svg>
      <path className="benang" d="M102 168Q330 230 566 86" />
      <path className="surat" d="M46 148H102V182H46Z" />
      <path className="ikon" d="M58 159H90M58 171H76" />

      {LETAK.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path className="surat benda" d="M0 0H142V160H0Z" />
          {isi[i]}
          {[0, 1].map((kanan) => (
            <g key={kanan} transform={`translate(${kanan * 142} 0) scale(${kanan ? -1 : 1} 1)`}>
              <g className="g-daun" style={{ transform: aktif[i] ? 'scaleX(-.22)' : 'none' }}>
                <path className="surat kayu" d="M0 0H71V160H0ZM12 26H59M12 48H59M12 70H59M12 92H59M12 114H59M12 136H59" />
              </g>
            </g>
          ))}
        </g>
      ))}

      <g transform="translate(566 86)"><Layang /></g>
      <path className="benang" d="M566 150V186" />
      <path className="kertas" d="M462 186H670V382H462Z" />
      {BARIS.map((ikon, i) => (
        <g key={ikon} transform={`translate(502 ${222 + i * 62})`}>
          <Muncul saat={!aktif[i]}><Ikon nama="tanya" /></Muncul>
          <Muncul saat={aktif[i]}>
            <Ikon nama={ikon} />
            <path className="ikon" d={i === 1 ? 'M44 0H92' : 'M44-9H136M44 9H104'} />
          </Muncul>
        </g>
      ))}
      <g transform="translate(636 290) scale(1.400)"><Muncul saat={aktif.every(Boolean)}><Ikon nama="centang" /></Muncul></g>
    </svg>
  );
}
