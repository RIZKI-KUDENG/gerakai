import { CeritaLepas } from '../KerangkaCerita';
import { JariJepit, Tangan } from '../potongan';
import './edit-video.css';

/** Gambar tanaman di tiap lembar: pot kosong, tunas, lalu bunga. */
const GAMBAR = [
  null,
  <path className="batang" d="M0 10V-6Q-16-6-16-19 0-20 0-6 2-20 16-16 14-4 0-3" />,
  <>
    <path className="batang" d="M0 10V-14M0 4Q14 4 15-7" />
    <path
      className="bunga"
      d="M-5-24a8 8 0 1 1 10 0a8 8 0 1 1 3 11a8 8 0 1 1-16 0a8 8 0 1 1 3-11Z"
    />
  </>,
];

const POSISI = [140, 290, 440];

/** Gambar bergerak di pojok buku tulis: urutan lembar menentukan tumbuhnya tanaman. */
export default function AdeganEditVideo() {
  return (
    <CeritaLepas
      kelas="ev"
      tinggi={440}
      label="Buku tulis terbuka dengan gambar tanaman di pojok halamannya. Jempol membalik halaman, tetapi bunga muncul sebelum tunas. Lembar-lembarnya dibentangkan dan tangan memindahkan lembar bunga ke ujung, lalu jempol membalik lagi dan tanaman tumbuh mulus dari pot, tunas, sampai bunga."
      langkah={[
        { judul: 'Balik', teks: 'Halaman di pojok.' },
        { judul: 'Keliru', teks: 'Bunga duluan.' },
        { judul: 'Pindah', teks: 'Bunga ke ujung.' },
        { judul: 'Mulus', teks: 'Pot, tunas, bunga.' },
      ]}
    >
      {/* Dinding dan permukaan meja kayu */}
      <path className="dinding" d="M0 0H680V116H0Z" />
      <path className="kayu" d="M0 116H680V440H0Z" />
      <path className="garis" d="M0 116H680" />

      {/* Jari penahan di balik buku tulis */}
      <g transform="translate(524 344)">
        <g className="g-tangan">
          <g transform="scale(-.900 .900) rotate(-20)">
            <JariJepit />
          </g>
        </g>
      </g>

      {/* Buku tulis terbuka: sampul, tumpukan halaman, garis buku, dan lipatan tengah */}
      <path className="surat benda" d="M44 54H534V394H44Z" />
      <path className="surat" d="M60 70H524V384H60Z" />
      <path className="surat" d="M56 66H520V380H56Z" />
      <path className="surat" d="M52 62H516V376H52Z" />
      <path className="garis" d="M284 62V376M276 112H292M276 220H292M276 328H292" />
      <path
        className="garis-tipis"
        d="M74 106H264M74 144H264M74 182H264M304 106H494M304 144H494M304 182H494"
      />

      {/* Tiga lembar pojok buku tulis buatan AI: pot, tunas, bunga */}
      {GAMBAR.map((isi, i) => (
        <g key={i} transform={`translate(${POSISI[i]} 292) scale(1.250)`}>
          <g className={`g-lbr-${i + 1}`}>
            <path className={i === 1 ? 'kertas muda' : 'kertas'} d="M-54-62H54V62H-54Z" />
            <path className="goresan" d="M-54-62H54V62H-54Z" />
            <g transform="translate(0 8)">
              {isi}
              <path className="tinta" d="M-16 10H16L11 30H-11Z" />
            </g>
          </g>
        </g>
      ))}

      {/* Lembar yang melenting cepat saat jempol membalik */}
      <g transform="translate(440 292) scale(1.250)">
        <path className="kertas muda g-balik" d="M-54-62H54V62H-54Z" />
      </g>

      {/* Jempol pembaca di pojok kanan bawah buku */}
      <g transform="translate(524 344)">
        <g className="g-tangan">
          <g transform="scale(-.900 .900) rotate(-20)">
            <Tangan pose="jepit" lengan={12} />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
