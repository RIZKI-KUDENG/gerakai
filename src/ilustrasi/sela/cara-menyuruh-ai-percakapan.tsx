import { CeritaLepas } from '../KerangkaCerita';
import { Ikon, type NamaIkon } from '../ikon';
import { JariJepit, Layang, Tangan } from '../potongan';
import './cara-menyuruh-ai-percakapan.css';

function Baris({ ikon }: { ikon: NamaIkon }) {
  return (
    <>
      <g transform="translate(-104 0)">
        <Ikon nama={ikon} />
      </g>
      <path className="ikon" d="M-66-7H112M-66 8H60" />
    </>
  );
}

/** Koreksi yang disodorkan dari kanan, ujungnya menunjuk baris yang salah. */
const CATATAN = 'M-44-36H62V36H-44V14L-66 0-44-14Z';

/** Jari di belakang catatan dan tangan di depannya memakai letak yang sama. */
const LETAK_TANGAN = 'translate(594 220)';
const ARAH_JEPIT = 'scale(-.9 .9) rotate(-50)';

/** Close-up balasan untuk pelanggan yang dikoreksi dua kali. */
export default function SelaPercakapan() {
  return (
    <CeritaLepas
      kelas="mp"
      tinggi={420}
      label="Layang-layang membuat balasan untuk pelanggan yang komplain, tetapi isinya menjanjikan uang kembali. Sebuah tangan menyodorkan koreksi, dan uang berganti menjadi kiriman ulang. Balasannya masih kepanjangan, jadi tangan itu menyodorkan koreksi kedua sampai tersisa tiga baris."
      langkah={[
        { judul: 'Draf pertama', teks: 'Kok janji uang?' },
        { judul: 'Koreksi', teks: 'Ganti kirim ulang.' },
        { judul: 'Draf kedua', teks: 'Masih kepanjangan.' },
        { judul: 'Koreksi lagi', teks: 'Tiga kalimat saja.' },
      ]}
    >
      <g transform="translate(92 84)">
        <path className="benang g-benang" d="M0 0Q300 44 600-24" />
      </g>
      <g transform="translate(92 84) rotate(-14) scale(1.100)">
        <g className="g-layang">
          <Layang />
        </g>
      </g>

      {/* Draf: hasil kerja AI */}
      <g transform="translate(312 0)">
        <g className="g-draf">
          <path className="kertas" d="M-146 100H146V282H-146Z" />
          <g className="g-panjang">
            <path className="kertas" d="M-146 222H146V396H-146Z" />
            <path
              className="ikon"
              d="M-120 238H112M-120 262H90M-120 286H112M-120 310H76M-120 334H112M-120 358H98M-120 380H20"
            />
          </g>
          <path className="benang" d="M-90 84V112M90 82V112" />
          <g transform="translate(0 138)">
            <Baris ikon="obrolan" />
          </g>
          <g transform="translate(0 192)">
            <g className="g-uang">
              <Baris ikon="uang" />
            </g>
            <g className="g-kirim">
              <Baris ikon="paket" />
            </g>
          </g>
          <g transform="translate(0 246)">
            <g className="g-jam">
              <Baris ikon="jam" />
            </g>
          </g>
        </g>
        <g transform="translate(-20 352) scale(2)">
          <g className="g-siap">
            <Ikon nama="centang" />
          </g>
        </g>
      </g>

      <g transform={LETAK_TANGAN}>
        <g className="g-tangan">
          <g className="g-jepit">
            <g transform={ARAH_JEPIT}>
              <JariJepit />
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(540 192)">
        <g className="g-catatan-1">
          <path className="surat aksen" d={CATATAN} />
          <g transform="translate(8 0) scale(1.300)">
            <Ikon nama="paket" kelas="ikon putih" />
          </g>
        </g>
      </g>
      <g transform="translate(540 278)">
        <g className="g-catatan-2">
          <path className="surat aksen" d={CATATAN} />
          <g transform="translate(8 0) scale(1.300)">
            <Ikon nama="tiga" kelas="ikon putih" />
          </g>
        </g>
      </g>
      <g transform={LETAK_TANGAN}>
        <g className="g-tangan">
          <g className="g-jepit">
            <g transform={ARAH_JEPIT}>
              <Tangan pose="jepit" lengan={-23} />
            </g>
          </g>
          <g className="g-jempol">
            <g transform="scale(-1 1)">
              <Tangan pose="jempol" lengan={-8} />
            </g>
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
