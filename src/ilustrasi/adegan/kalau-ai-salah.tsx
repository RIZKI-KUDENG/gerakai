import { KerangkaCerita } from '../KerangkaCerita';
import { Bendera, Surat } from '../Panggung';
import './kalau-ai-salah.css';

export default function AdeganKalauAiSalah() {
  return (
    <KerangkaCerita
      kelas="ks"
      label="Layang-layang menukik dan benangnya kusut. Seseorang berhenti, menggulung benang sampai layang-layang dekat, lalu memasang perintah yang lebih jelas. Layang-layang terbang lagi dan membawa bendera centang."
      langkah={[
        { judul: 'Melenceng', teks: 'Lho, kok kusut?' },
        { judul: 'Berhenti', teks: 'Tahan dulu.' },
        { judul: 'Gulung', teks: 'Tarik sampai dekat.' },
        { judul: 'Mulai lagi', teks: 'Perintahnya jelas.' },
      ]}
      berdiri
      ulur
      ekor="M0 0C40 34 90 22 150 50"
      genggam={
        <g className="g-gulungan">
          <path className="gulungan" d="M-27 0a27 27 0 1 0 54 0a27 27 0 1 0-54 0" />
          <path className="lilitan" d="M-19 0a19 19 0 1 0 38 0a19 19 0 1 0-38 0" />
          <circle className="tinta" cy="-27" r="7" />
        </g>
      }
      surat={
        <>
          <Surat ke={1}>
            <path className="goresan" d="M124 8q6-10 12 0t14-3" />
          </Surat>
          <Surat ke={2}>
            <path className="goresan" d="M56-1h34M56 6h27M56 13h32" />
          </Surat>
          <g transform="translate(150 8)">
            <path
              className="kusut g-kusut"
              d="M-34 0C-10-34 22-26 14 0S-26 24-20 0 24-28 30-4 4 30-8 12-6-22 10-16 30 14 34 0"
            />
          </g>
        </>
      }
      bendera={
        <Bendera ke={2} kelas="g-benar">
          <path className="tanda-benar" d="M-12 24-3 33 13 13" />
        </Bendera>
      }
    />
  );
}
