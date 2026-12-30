import { CeritaLepas } from '../KerangkaCerita';
import { Ikon, type NamaIkon } from '../ikon';
import { Layang, Tangan } from '../potongan';
import './cara-menyuruh-ai-tanya.css';

/** Kertas pertanyaan dari AI (kuning) yang dibalik menjadi jawaban (surat perintah). */
function Kartu({ ke, soal, jawab }: { ke: 1 | 2; soal: NamaIkon; jawab: NamaIkon }) {
  return (
    <g transform="translate(278 288)">
      <g className={`g-kartu-${ke}`}>
        <path className="benang" d="M0-48V-34" />
        <g className={`g-soal-${ke}`}>
          <path className="kertas" d="M-52-36H52V36H-52Z" />
          <g transform="translate(-22 0) scale(1.150)">
            <Ikon nama={soal} />
          </g>
          <g transform="translate(26 0) scale(1.250)">
            <Ikon nama="tanya" />
          </g>
        </g>
        <g className={`g-jawab-${ke}`}>
          <path className="surat aksen" d="M-52-36H52V36H-52Z" />
          <g transform="translate(-22 0) scale(1.150)">
            <Ikon nama={jawab} kelas="ikon putih" />
          </g>
          <g transform="translate(26 0)">
            <Ikon nama="centang" kelas="ikon putih" />
          </g>
        </g>
      </g>
    </g>
  );
}

/** Close-up tangan dan layang-layang yang saling berkirim lewat benang. */
export default function SelaTanya() {
  return (
    <CeritaLepas
      kelas="mt"
      tinggi={400}
      label="Sebuah tangan memegang benang dan menyuruh layang-layang bertanya dulu. Dua kertas pertanyaan meluncur turun: untuk siapa, dan kapan. Tangan itu membalik keduanya menjadi jawaban dan mengirimnya naik. Setelah itu layang-layang menurunkan undangan yang lengkap."
      langkah={[
        { judul: 'Suruh', teks: 'Tanya aku dulu, ya.' },
        { judul: 'AI bertanya', teks: 'Buat siapa? Kapan?' },
        { judul: 'Kamu jawab', teks: 'Keluarga. Minggu.' },
        { judul: 'AI membuat', teks: 'Tanpa menebak.' },
      ]}
    >
      <g transform="translate(150 292) rotate(-25.600)">
        <path className="benang g-benang" d="M0 0Q216 44 433 0" />
      </g>

      <g transform="translate(546 306)">
        <g className="g-hasil">
          <path className="benang" d="M0-130-60-62M0-130 60-62" />
          <path className="kertas muda" d="M-92-64H92V66H-92Z" />
          <g transform="translate(-42-10) scale(1.700)">
            <Ikon nama="rumah" />
          </g>
          <g transform="translate(42-10) scale(1.700)">
            <Ikon nama="kalender" />
          </g>
          <path className="ikon" d="M-68 44H68" />
        </g>
      </g>

      <Kartu ke={2} soal="kalender" jawab="kalender" />
      <Kartu ke={1} soal="warga" jawab="rumah" />
      <g transform="translate(278 288)">
        <g className="g-pesan">
          <path className="surat aksen" d="M-46-34H46V34H-46Z" />
          <g transform="scale(1.200)">
            <Ikon nama="tanya" kelas="ikon putih" />
          </g>
        </g>
      </g>

      <g transform="translate(540 105) rotate(8) scale(1.500)">
        <g className="g-layang">
          <Layang />
        </g>
      </g>
      <g transform="translate(150 296)">
        <g className="g-tangan">
          <path className="benang" d="M-10 0Q-38 8-46 42" />
          <g transform="translate(11 -5) rotate(-72) scale(.920)">
            <Tangan pose="genggam" lengan={32} />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
