import { Cerita } from '../Cerita';
import { Bendera, Surat } from '../Panggung';
import './cara-menyuruh-ai.css';

const HURUF = [
  'M2 8h10v21q0 11-12 11-10 0-12-9l8-3q1 4 4 4 2 0 2-4Z',
  'M-6 8H6l11 31H7l-2-6H-5l-2 6h-10ZM-3 25H3L0 16Z',
  'M-13 8H0Q14 9 14 23.500T0 39h-13ZM-4 17v13h3q6 0 6-6.500T-1 17Z',
  'M-5 8H5v31H-5Z',
];

const URUTAN = [1, 2, 3, 4] as const;

export default function AdeganCaraMenyuruhAi() {
  return (
    <Cerita
      kelas="ma"
      label="Seorang programmer mengirim surat perintah yang hampir kosong lewat benang layang-layang. Layang-layang membalas dengan empat bendera bertanda tanya. Ia sadar keterangannya kurang, mengirim surat yang lebih lengkap, dan tanda tanya itu berubah menjadi tulisan JADI."
      langkah={[
        { judul: 'Suruh', teks: 'Buatkan undangan.' },
        { judul: 'AI menebak', teks: 'Undangan apa, ya?' },
        { judul: 'Periksa', teks: 'Eh, infoku kurang.' },
        { judul: 'Lengkapi', teks: 'Acara, hari, tempat.' },
      ]}
      surat={
        <>
          <Surat ke={1} kelas="surat surat-bab">
            <path className="goresan-bab" d="M121 6h14" />
          </Surat>
          <Surat ke={2} kelas="surat surat-bab">
            <path className="goresan-bab" d="M56-2h34M56 6h27M56 14h32" />
          </Surat>
        </>
      }
      bendera={URUTAN.map((ke) => (
        <Bendera key={ke} ke={ke} kelas={`g-bendera-${ke}`}>
          <path className="tanda-tanya g-tanya" d="M-8 17q0-8 8-8t8 8-8 11m0 9v.5" />
          <path className="tinta g-jadi" fillRule="evenodd" d={HURUF[ke - 1]} />
        </Bendera>
      ))}
    />
  );
}
