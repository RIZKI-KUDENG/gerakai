import { CeritaLepas } from '../KerangkaCerita';
import { Ikon, type NamaIkon } from '../ikon';
import { JariJepit, Layang, Tangan } from '../potongan';
import './cara-menyuruh-ai-bahan.css';

const BARIS: NamaIkon[] = ['balon', 'kue', 'silang', 'kartu'];

/** Jari di belakang baris dan tangan di depannya memakai letak yang sama. */
const LETAK_TANGAN = 'translate(259 -12)';
const ARAH_TANGAN = 'scale(-1 1) rotate(-30)';

/** Close-up surat perintah: tiap baris yang ditempel mengubah kartu buatan AI. */
export default function SelaBahan() {
  return (
    <CeritaLepas
      kelas="mb"
      tinggi={400}
      label="Sebuah tangan menempelkan empat baris ke surat perintah besar. Setiap baris mengubah kartu buatan layang-layang: muncul balon, lalu kue dengan lilin, lalu kado yang tidak diminta dibuang, dan akhirnya menjadi kartu undangan yang rapi."
      langkah={[
        { judul: 'Tujuan', teks: 'Undangan pesta.' },
        { judul: 'Konteks', teks: 'Ulang tahun ke-5.' },
        { judul: 'Batasan', teks: 'Jangan minta kado.' },
        { judul: 'Bentuk hasil', teks: 'Jadikan kartu.' },
      ]}
    >
      <g transform="translate(155 108) rotate(-7.700)">
        <path className="benang g-benang" d="M0 0Q180 40 358 0" />
      </g>

      {/* Kartu: hasil kerja AI */}
      <g transform="translate(510 138)">
        <path className="benang" d="M0-22-84 2M0-22 84 2" />
        <g className="g-kartu">
          <path className="kertas" d="M-130 0H130V240H-130Z" />
          <g className="g-bingkai">
            <path className="kertas muda" d="M-116 14H116V226H-116Z" />
            <path className="ikon" d="M-54 40H54M-26 58H26" />
          </g>
          <g transform="translate(0 112) scale(3.200)">
            <g className="g-tanda">
              <Ikon nama="tanya" />
            </g>
          </g>
          <g transform="translate(-82 104) scale(1.700)">
            <g className="g-balon">
              <Ikon nama="balon" kelas="ikon sedang" />
              <path className="ikon sedang" d="M90-10a11 13 0 1 0 22 0a11 13 0 1 0-22 0M101 3q6 7 0 13" />
            </g>
          </g>
          <g transform="translate(0 162) scale(2.700)">
            <g className="g-kue">
              <Ikon nama="kue" kelas="ikon tipis" />
            </g>
          </g>
          <g transform="translate(76 178) scale(1.700)">
            <g className="g-kado">
              <path className="ikon sedang" d="M-20-10H20V20H-20ZM-20 0H20M0-10V20M0-10q-14-14-14-4t14 4q14-14 14-4t-14 4" />
              <g className="g-coret">
                <path className="coret" d="M-22-22 22 24M22-22-22 24" />
              </g>
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(510 58) scale(.920)">
        <g className="g-layang">
          <Layang />
        </g>
      </g>

      {/* Surat perintah */}
      <path className="surat aksen" d="M35 108H275V350H35Z" />
      <g transform={LETAK_TANGAN}>
        <g className="g-tangan">
          <g transform={ARAH_TANGAN}>
            <JariJepit />
          </g>
        </g>
      </g>
      {BARIS.map((ikon, i) => (
        <g key={ikon} transform={`translate(155 ${148 + i * 54})`}>
          <g className={`g-baris-${i + 1}`}>
            <path className="surat" d="M-104-22H104V22H-104Z" />
            <g transform="translate(-76 0) scale(.850)">
              <Ikon nama={ikon} />
            </g>
            <path className="ikon" d={i % 2 ? 'M-42-6H82M-42 8H30' : 'M-42-6H60M-42 8H82'} />
          </g>
        </g>
      ))}
      <g transform={LETAK_TANGAN}>
        <g className="g-tangan">
          <g transform={ARAH_TANGAN}>
            <Tangan pose="jepit" lengan={-43} />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
