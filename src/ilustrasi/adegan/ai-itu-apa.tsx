import { Cerita } from '../Cerita';
import { Bendera, Surat } from '../Panggung';
import './ai-itu-apa.css';

/**
 * Cerita bab 1 (AI itu apa): bertanya tahun merdeka, AI menjawab 1954 dengan yakin,
 * manusia memeriksa lalu mengoreksi sampai menjadi 1945.
 */
export default function AdeganAiItuApa() {
  return (
    <Cerita
      kelas="ai"
      label="Seorang programmer mengirim pertanyaan tentang tahun kemerdekaan Indonesia lewat benang layang-layang. Layang-layang menjawab 1954 dengan empat bendera kuning. Ia kaget setelah mengecek, mengirim surat koreksi, lalu dua bendera terakhir bertukar tempat menjadi 1945."
      langkah={[
        { judul: 'Tanya', teks: 'Tahun merdeka?' },
        { judul: 'AI menjawab yakin', teks: '1954, katanya.' },
        { judul: 'Cek', teks: 'Eh, kebalik.' },
        { judul: 'Betulkan', teks: 'Yang benar 1945.' },
      ]}
      surat={
        <>
          <Surat ke={1} kelas="surat surat-tanya">
            <path className="tanda-surat" d="M131 1q0-6 6-6t6 6-6 7m0 6.5v.5" />
          </Surat>
          <Surat ke={2}>
            <path className="goresan" d="M58 3q15-12 30 0m0-7v7h-7M88 9q-15 12-30 0m0 7V9h7" />
          </Surat>
        </>
      }
      bendera={
        <>
          <Bendera ke={1} kelas="g-satu">
            <path className="angka" d="M-7 16 1 12v23M-8 35H9" />
          </Bendera>
          <Bendera ke={2} kelas="g-sembilan">
            <path className="angka" d="M9 20a8.5 8 0 1 1-17 0a8.5 8 0 1 1 17 0c0 11-5 16-15 14" />
          </Bendera>
          <Bendera ke={3} kelas="g-empat">
            <path className="angka" d="M4 35V12L-10 28H11" />
          </Bendera>
          <Bendera ke={4} kelas="g-lima">
            <path
              className="angka"
              d="M9 12H-7V22q5-3 10-2 7 2 7 8.5T-1 35.5q-5 0-8-3.5"
            />
          </Bendera>
        </>
      }
    />
  );
}
