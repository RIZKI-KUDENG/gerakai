import type { GambarInteraktif } from '../../bab/tipe';
import { Nomor, tengah } from '../adegan/praktik-rag';
import { Ikon } from '../ikon';
import { Kepala, Muncul } from '../potongan';
import '../tokoh.css';
import './praktik-rag-uji.css';

const JAWAB = ['boleh', 'tidak ada', 'putih'];

/** Satu pertanyaan, tiga mutu jawaban. Temboknya menunjukkan akibat bila jawabannya dituruti. */
export default function UjiJawaban({ aktif, label }: GambarInteraktif) {
  const ke = aktif.indexOf(true);
  const [mengarang, mengaku, bersumber] = aktif;
  return (
    <svg className="panggung kanvas interaktif pu" viewBox="0 0 680 440" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V404H0Z" />
      <path className="tanah" d="M0 404H680V440H0Z" />

      {/* Tembok kamar yang mau dicat */}
      <path className="surat dinding" d="M316 20H664V404H316Z" />
      <g transform="translate(318 22)">
        <g className="g-hitam" style={{ transform: `scaleX(${mengarang ? 1 : 0})` }}>
          <path className="siluet" d="M0 0H344V300H300V338H238V270H176V318H112V250H52V296H0Z" />
        </g>
        <g className="g-putih" style={{ transform: `scaleX(${bersumber ? 1 : 0})` }}>
          <path className="latar" d="M0 0H344V380H0Z" />
        </g>
      </g>
      <g transform="translate(576 86) rotate(5)">
        <Muncul saat={mengarang}>
          <path className="surat" d="M-68-36H68V36H-68Z" />
          <path className="ikon" transform="translate(0 13) scale(.860)" d={tengah('denda')} />
        </Muncul>
      </g>
      <g transform="translate(452 138)">
        <Muncul saat={mengaku}>
          <path className="surat" d="M-104-92H104V-18H58L62 10 30-18H-104Z" />
          <path className="ikon" transform="translate(-18 -40) scale(.960)" d={tengah('boleh')} />
          <g transform="translate(76 -54) scale(1.100)"><Ikon nama="tanya" /></g>
        </Muncul>
      </g>

      {/* Kaleng cat: tertutup selama aturannya belum jelas */}
      <path className="surat benda" d="M348 326H436V410H348Z" />
      <path className="ikon" transform="translate(392 382) scale(.900)" d={tengah('cat')} />
      <g className="g-tutup" style={{ transform: mengaku ? 'none' : 'translate(-6px, 78px) rotate(-90deg) scale(0)' }}>
        <path className="surat kayu" d="M340 312H444V328H340Z" />
      </g>

      {/* Pembaca */}
      <path className="baju" d="M484 440V392Q490 352 534 346H592Q640 352 646 392V440Z" />
      <g className={mengarang ? 'kaget' : undefined} transform="translate(564 356) scale(-1.200 1.200)"><Kepala /></g>

      {/* Jawaban AI dan nomor sumbernya */}
      <path className="kertas" d="M18 22H296V124H18Z" />
      {JAWAB.map((teks, i) => (
        <g key={teks} transform={`translate(${i === 1 ? 157 : 122} 88)`}>
          <Muncul saat={ke === i}><path className="ikon" transform="scale(1.080)" d={tengah(teks)} /></Muncul>
        </g>
      ))}
      <g transform="translate(258 72)">
        <Muncul saat={mengarang}><path className="surat putus kosong" d="M-22 0a22 22 0 1 0 44 0a22 22 0 1 0-44 0" /></Muncul>
        <Muncul saat={bersumber}><Nomor /></Muncul>
      </g>

      {/* Aturan kos: baris soal cat baru ada sesudah ditambahkan */}
      <path className="surat aksen" d="M38 160H276V452H38Z" />
      <path className="ikon putih" transform="translate(157 210) scale(.860)" d={tengah('2026')} />
      <path className="ikon putih" d="M64 240H250M64 266H214M64 292H236" />
      <g transform="translate(157 356)">
        <Muncul saat={bersumber}>
          <path className="surat" d="M-108-36H108V36H-108Z" />
          <path className="ikon" transform="translate(-24 14) scale(.700)" d={tengah('cat putih')} />
          <g transform="translate(80 0) scale(.900)"><Nomor /></g>
        </Muncul>
      </g>
    </svg>
  );
}
