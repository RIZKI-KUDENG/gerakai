import { Ikon } from '../ikon';
import { CeritaLepas } from '../KerangkaCerita';
import { JariJepit, Layang, Tangan } from '../potongan';
import './hubungkan-aplikasi-kurir.css';

/** Tangan membawa kertas dari ponsel ke layang-layang, berulang kali. Setelah colokan dipasang, kertas mengalir sendiri lewat kabel. */
export default function HubungkanAplikasiKurir() {
  return (
    <CeritaLepas
      kelas="hk"
      tinggi={420}
      label="Sebuah tangan bolak-balik membawa salinan dari ponsel ke layang-layang. Lalu tangan itu memasang satu colokan di ponsel, dan kertasnya mengalir sendiri lewat kabel. Dua lubang lain tetap kosong."
      langkah={[
        { judul: 'Jadi kurir', teks: 'Salin, tempel, lagi.' },
        { judul: 'Colokkan', teks: 'Cukup sekali.' },
        { judul: 'Mengalir', teks: 'Satu lubang saja.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V388H0Z" />
      <path className="kayu" d="M0 388H680V420H0Z" />
      <path
        className="surat benda"
        d="M46 40H172Q184 40 184 52V368Q184 380 172 380H46Q34 380 34 368V52Q34 40 46 40Z"
      />
      <path className="latar" d="M44 56H140V152H44ZM44 164H140V262H44ZM44 274H140V364H44Z" />
      {(
        [
          ['warga', 104],
          ['kalender', 214],
          ['uang', 324],
        ] as const
      ).map(([ikon, y]) => (
        <g key={ikon} transform={`translate(86 ${y})`}>
          <g transform="scale(1.300)">
            <Ikon nama={ikon} />
          </g>
          <path className="tinta" d="M66-14H80V-6H66ZM66 6H80V14H66Z" />
        </g>
      ))}
      <g transform="translate(236 214)">
        <path className="benang g-benang" d="M0 0Q180 110 336-60" />
      </g>
      {[1, 2].map((i) => (
        <g key={i} transform="translate(236 214)">
          <g className={`g-alir-${i}`}>
            <path className="kertas muda" d="M-26-20H26V20H-26Z" />
            <path className="ikon" d="M-14-6H14M-14 7H4" />
          </g>
        </g>
      ))}
      <g transform="translate(572 116) scale(1.150)">
        <g className="g-layang">
          <Layang />
        </g>
      </g>
      <g transform="translate(240 300)">
        <g className="g-jari">
          <g transform="rotate(-90) scale(.950)">
            <JariJepit />
          </g>
        </g>
      </g>
      <g transform="translate(200 214)">
        <g className="g-colok">
          <path className="surat aksen" d="M-2-24H28L42-8V8L28 24H-2Z" />
          <path className="bangku" d="M-14-10H-4M-14 10H-4" />
        </g>
      </g>
      <g transform="translate(240 262)">
        <g className="g-salin">
          <path className="surat" d="M-34-44H34V44H-34Z" />
          <path className="ikon" d="M-18-24H18M-18-8H18M-18 8H4" />
        </g>
      </g>
      <g transform="translate(240 300)">
        <g className="g-tangan">
          <g transform="rotate(-90) scale(.950)">
            <Tangan pose="jepit" lengan={0} />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
