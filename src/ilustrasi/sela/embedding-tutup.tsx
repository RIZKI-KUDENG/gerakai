import { CeritaLepas } from '../KerangkaCerita';
import { Dicari } from '../adegan/embedding';
import { tulisan } from '../huruf';
import { JariJepit, Tangan } from '../potongan';
import './embedding-tutup.css';

/** Toko yang paling dekat ternyata tutup; yang buka sedikit lebih jauh. */
export default function SelaEmbeddingTutup() {
  return (
    <CeritaLepas
      kelas="eo"
      tinggi={420}
      label="Pembaca mencari toko yang buka. AI menunjuk toko terdekat, tetapi pintunya tertutup dan papannya bertulisan TUTUP. Pembaca meneruskan ke warung yang lebih jauh, dan warung itu buka."
      langkah={[
        { judul: 'Cari', teks: 'Yang buka, ya.' },
        { judul: 'AI memilih', teks: 'Yang paling dekat.' },
        { judul: 'Periksa', teks: 'Lho, tutup.' },
        { judul: 'Teruskan', teks: 'Nah, ini buka.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V330H0Z" />
      <path className="tanah" d="M0 330H680V420H0Z" />

      {/* Toko terdekat: pintu gulung turun, papannya TUTUP */}
      <path className="surat benda" d="M170 62H366V330H170Z" />
      <path className="surat" d="M186 128H350V330H186Z" />
      <path className="garis-tipis" d="M186 150H350M186 172H350M186 194H350M186 216H350M186 238H350M186 260H350M186 282H350M186 304H350" />
      <path className="surat kayu" d="M158 46H378V72H158Z" />
      <path className="surat" d="M194 82H342V122H194Z" />
      <path className="ikon sedang" transform="translate(268 114) scale(.680)" d={tulisan('TUTUP', -80)} />

      {/* Warung yang lebih jauh: jendelanya terbuka, dagangan terlihat */}
      <path className="surat benda" d="M434 62H652V330H434Z" />
      <path className="siluet" d="M452 128H634V250H452Z" />
      <path className="surat kayu" d="M422 46H664V72H422ZM440 250H646V270H440Z" />
      <path className="surat" d="M470 82H616V122H470Z" />
      <path className="ikon sedang" transform="translate(543 114) scale(.680)" d={tulisan('BUKA', -60.5)} />
      <path className="surat" d="M466 212H492V250H466ZM498 200H520V250H498Z" />
      <path className="surat kayu" d="M530 226H566V250H530ZM572 214a18 18 0 1 0 36 0V250H572Z" />
      <path className="benang" d="M560 128V150M596 128V146" />
      <path className="surat benda" d="M550 150H570V184H550ZM586 146H606V180H586Z" />

      {/* AI menunjuk yang terdekat; pembaca meneruskan sendiri ke yang buka */}
      <g transform="translate(92 372)"><path className="rute g-rute" d="M0 0H170" /></g>
      <g transform="translate(284 372)"><path className="goresan putus g-lanjut" d="M0 0H240" /></g>

      <g transform="translate(524 356)">
        <g className="g-tangan"><g transform="rotate(-84) scale(.900)"><JariJepit /></g></g>
      </g>
      <g transform="translate(524 312)">
        <g className="g-dicari"><Dicari kata="BUKA" lebar={121} s={0.8} /></g>
      </g>
      <g transform="translate(524 356)">
        <g className="g-tangan"><g transform="rotate(-84) scale(.900)"><Tangan pose="jepit" /></g></g>
      </g>
    </CeritaLepas>
  );
}
