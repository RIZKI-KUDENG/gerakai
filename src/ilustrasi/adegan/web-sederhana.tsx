import { CeritaLepas } from '../KerangkaCerita';
import { Ikon } from '../ikon';
import { Kepala, Layang, Tangan } from '../potongan';
import './web-sederhana.css';

/** Halaman undangan dipasang di depan pagar; kotak jamnya bolong sampai kamu bisa melongok. */
export default function AdeganWebSederhana() {
  return (
    <CeritaLepas
      kelas="ws"
      tinggi={440}
      label="Seseorang di balik pagar meminta halaman undangan. Layang-layang memasang judul, alamat, dan tombolnya, tetapi kotak jamnya bolong sampai wajah orang itu terlihat dari baliknya. Ia menyebutkan jamnya, dan lubang itu terisi."
      langkah={[
        { judul: 'Suruh', teks: 'Buat undangan web.' },
        { judul: 'AI menyusun', teks: 'Satu per satu.' },
        { judul: 'Periksa', teks: 'Lho, jamnya bolong.' },
        { judul: 'Lengkapi', teks: 'Acaranya jam 11.' },
      ]}
    >
      {/* Rumah tetangga dan pagar */}
      <path className="dinding" d="M0 150H680V430H0Z" />
      <path className="kayu" d="M0 122H680V150H0Z" />

      {/* Kamu, di belakang halaman dan pagar */}
      <g transform="translate(82 330)">
        <g className="g-kamu">
          <path className="baju" d="M-66 94V44Q-60 2-18-6H22Q62 4 68 44V94Z" />
          <g transform="scale(1.120)">
            <g className="g-kepala">
              <Kepala />
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(184 306)">
        <g className="g-tangan">
          <g transform="rotate(-64) scale(.560)">
            <Tangan pose="genggam" lengan={-26} />
          </g>
        </g>
      </g>
      <path
        className="surat kayu"
        d="M-20 352H700V366H-20ZM-20 396H700V410H-20ZM8 334 24 322 40 334V428H8ZM72 334 88 322 104 334V428H72ZM136 334 152 322 168 334V428H136Z"
      />

      <path className="tanah" d="M0 422H680V440H0Z" />

      {/* Halaman web di dua tiang, dengan lubang di tempat jam */}
      <path className="kayu" d="M224 380H242V432H224ZM622 380H640V432H622Z" />
      <path
        className="halaman-web"
        fillRule="evenodd"
        d="M204 22H660V392H204ZM226 126H390V282H226Z"
      />
      <path className="benda" d="M206 24H658V50H206Z" />
      <path className="garis" d="M204 51H660M222 37h.1M236 37h.1M250 37h.1" />

      <g transform="translate(432 88)">
        <g className="g-judul">
          <path className="kertas" d="M-206-22H206V22H-206Z" />
          <path className="ikon" d="M-180 0H-60M-38 0H70" />
        </g>
      </g>
      <g transform="translate(524 204)">
        <g className="g-alamat">
          <path className="kertas muda" d="M-114-78H114V78H-114Z" />
          <g transform="translate(-56 -6) scale(1.900)">
            <Ikon nama="rumah" kelas="ikon sedang" />
          </g>
          <path className="ikon" d="M4-34H90M4-6H90M4 22H54" />
        </g>
      </g>
      <g transform="translate(432 338)">
        <g className="g-tombol">
          <path className="tombol" d="M-110-26H110V26H-110Z" />
          <path className="ikon putih" d="M-46 0H46" />
        </g>
      </g>
      <g transform="translate(308 204)">
        <g className="g-jam">
          <path className="kertas" d="M-82-78H82V78H-82Z" />
          <circle className="surat" r="58" />
          <path className="ikon" d="M0 0V-40M0 0-12-21" />
        </g>
      </g>

      {/* Benang dari layang-layang ke tangan; ikut pindah saat kamu melongok */}
      <g transform="translate(150 62)">
        <path className="benang g-benang" d="M0 0Q44 110 34 240" />
      </g>
      {[1, 2].map((ke) => (
        <g key={ke} transform="translate(180 177)">
          <g className={`g-surat-${ke}`}>
            <path className="surat" d="M-24-17H24V17H-24Z" />
            <path className="goresan" d={ke === 1 ? 'M-15-9H15V9H-15ZM-15-3H15' : 'M-10 0a10 10 0 1 0 20 0a10 10 0 1 0-20 0M0-5V0H4'} />
          </g>
        </g>
      ))}
      <g transform="translate(150 62) scale(.850)">
        <g className="g-layang">
          <Layang />
        </g>
      </g>
    </CeritaLepas>
  );
}
