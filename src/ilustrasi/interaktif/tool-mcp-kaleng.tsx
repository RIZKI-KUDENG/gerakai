import type { GambarInteraktif } from '../../bab/tipe';
import { lebarTulisan, tulisan } from '../huruf';
import { Ikon } from '../ikon';
import { Muncul } from '../potongan';
import '../tokoh.css';

const X = [300, 440, 580];
const LABEL = ['alat', 'biskuit', 'benang'];

function Kaleng({ teks, aksen }: { teks: string; aksen?: boolean }) {
  return (
    <>
      <path className="surat benda" d="M-60 0V122Q0 142 60 122V0Z" />
      <path className="siluet" d="M-60 0a60 13 0 1 0 120 0a60 13 0 1 0-120 0" />
      <path className={aksen ? 'surat aksen' : 'surat'} d="M-54 34H54V96H-54Z" />
      <path className={aksen ? 'ikon putih' : 'ikon'} transform="translate(0 76) scale(.570)" d={tulisan(teks, -lebarTulisan(teks) / 2)} />
    </>
  );
}

/** AI memilih kaleng dari labelnya saja. Yang di tengah berisi alat jahit, dan labelnya bisa diganti. */
export default function PilihKaleng({ aktif, label }: GambarInteraktif) {
  const ke = aktif.indexOf(true);
  const tepat = ke === 2;
  const buka = tepat ? 1 : ke === 0 ? 0 : -1;
  return (
    <svg className="panggung kanvas interaktif tl" viewBox="0 0 680 420" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V420H0Z" />

      {/* Baju pembaca, satu kancingnya lepas */}
      <path className="bangku" d="M116 50V38q0-14 14-14t14 14M116 50 58 84M116 50 174 84" />
      <path className="baju" d="M88 66 24 108 44 168 66 158V356H168V158L190 168 210 108 146 66Q117 92 88 66Z" />
      <path className="baju-gelap" d="M108 84H126V359H108Z" />
      <path className="surat" d="M107 126a10 10 0 1 0 20 0a10 10 0 1 0-20 0M107 310a10 10 0 1 0 20 0a10 10 0 1 0-20 0" />
      <g className="g-kancing" style={{ transform: tepat ? 'translate(117px, 218px)' : 'translate(150px, 268px)' }}>
        <path className="surat" d="M-16 0a16 16 0 1 0 32 0a16 16 0 1 0-32 0" />
        <path className="ikon" d="M-5-4v.1M5-4v.1M-5 5v.1M5 5v.1" />
      </g>
      <g transform="translate(117 218)">
        <Muncul saat={!tepat}><path className="garis" d="M0 0Q30 0 30 34" /></Muncul>
      </g>

      {/* Isi kaleng yang dibuka */}
      {[
        <path key="palu" className="surat kayu" d="M-7-34H7V46H-7ZM-30-56H20Q34-54 36-40H20V-32H-30Z" />,
        <g key="benang">
          <path className="surat aksen" d="M-30-34H14V38H-30Z" />
          <path className="ikon putih sedang" d="M-24-18H8M-24-4H8M-24 10H8M-24 24H8" />
          <path className="surat kayu" d="M-36-46H20V-34H-36Z" />
          <path className="garis" d="M14 20Q40 30 36-8" />
          <path className="ikon" d="M36-54V34" />
        </g>,
      ].map((isi, i) => (
        <g key={i} transform={`translate(${X[i]} 186)`}>
          <Muncul saat={buka === i}>{isi}</Muncul>
        </g>
      ))}

      {/* Rak dan tiga kaleng */}
      <path className="surat kayu" d="M226 362H690V382H226Z" />
      <g transform="translate(300 226)"><Kaleng teks="alat" /></g>
      <g transform="translate(440 226)"><Kaleng teks={LABEL[ke]} aksen /></g>
      <g transform="translate(580 226)"><Kaleng teks="teh" /></g>
      {X.map((x, i) => (
        <g key={x} className="g-tutup" style={{ transform: `translate(${x}px, ${buka === i ? 96 : 226}px)` }}>
          <path className="surat benda" d="M-64-6a64 14 0 0 1 128 0V6a64 14 0 0 1-128 0Z" />
          <path className="goresan" d="M-64-6a64 14 0 0 0 128 0" />
        </g>
      ))}

      {/* Capit kuning milik AI */}
      <g className="g-capit" style={{ transform: `translateX(${buka < 0 ? 510 : X[buka]}px)` }}>
        <path className="rute" d="M0 -10V46" />
        <path className="rute" d="M-72 98V62Q-72 46-56 46H56Q72 46 72 62V98" />
      </g>
      <g transform="translate(510 122) scale(1.500)">
        <Muncul saat={buka < 0}><Ikon nama="tanya" /></Muncul>
      </g>
    </svg>
  );
}
