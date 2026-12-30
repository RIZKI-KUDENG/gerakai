import { KerangkaCerita } from '../KerangkaCerita';
import { Surat } from '../Panggung';
import './edit-video.css';

/** Isi film: pot kosong, tunas, lalu bunga. Urutannya terbaca tanpa angka. */
const POTONGAN = [
  null,
  <path className="batang" d="M0 10V-4Q-14-4-14-15 0-16 0-4 2-16 13-13 12-3 0-2" />,
  <>
    <path className="batang" d="M0 10V-12M0 4Q12 4 13-6" />
    <path
      className="bunga"
      d="M-4-20a7 7 0 1 1 8 0a7 7 0 1 1 3 9a7 7 0 1 1-14 0a7 7 0 1 1 3-9Z"
    />
  </>,
];

export default function AdeganEditVideo() {
  return (
    <KerangkaCerita
      kelas="ev"
      label="Seseorang memegang papan adegan film dan menyuruh layang-layang membuat video. Tiga potongan film keluar salah urut: pot, bunga, baru tunas. Ia meminta ditukar, dan urutannya menjadi pot, tunas, bunga."
      langkah={[
        { judul: 'Suruh', teks: 'Buat video tanaman.' },
        { judul: 'AI menyusun', teks: 'Pot, bunga, tunas.' },
        { judul: 'Periksa', teks: 'Lho, bunganya dulu?' },
        { judul: 'Tukar', teks: 'Tunas dulu, ya.' },
      ]}
      berdiri
      ekor="M0 0Q4 20 28 18H250"
      tangan={
        <>
          <path className="tinta" d="M-34-42H26V0H-34Z" />
          <path className="tinta g-klap" d="M-34-55H26V-45H-34Z" />
          <path className="setrip" d="M-24-28H16M-24-16H2" />
        </>
      }
      surat={
        <>
          <Surat ke={1}>
            <path className="tinta" d="M129-4 147 6 129 16Z" transform="rotate(34 137 6)" />
          </Surat>
          <Surat ke={2}>
            <path className="goresan" d="M58 3q15-12 30 0m0-7v7h-7M88 9q-15 12-30 0m0 7V9h7" />
          </Surat>
        </>
      }
      bendera={POTONGAN.map((isi, i) => (
        <g key={i} transform={`translate(${68 + i * 80} 48)`}>
          <g className={`g-film-${i + 1}`}>
            <path
              className={i === 1 ? 'kertas muda' : 'kertas'}
              fillRule="evenodd"
              d="M-38-42H38V42H-38ZM-30-37v6h9v-6ZM-10-37v6h9v-6ZM10-37v6h9v-6ZM-30 31v6h9v-6ZM-10 31v6h9v-6ZM10 31v6h9v-6Z"
            />
            {isi}
            <path className="tinta" d="M-14 8H14L10 25H-10Z" />
          </g>
        </g>
      ))}
    />
  );
}
