import { Ikon } from '../ikon';
import { CeritaLepas } from '../KerangkaCerita';
import { Layang } from '../potongan';
import './workflow-dasar-timbang.css';

/** Dana dan belanjaan ditimbang di lapak. Harga ayam yang asli lebih berat, jadi timbangannya jatuh ke kanan. */
export default function WorkflowDasarTimbang() {
  return (
    <CeritaLepas
      kelas="wt"
      tinggi={430}
      detik={9}
      label="Timbangan pasar membandingkan dana dengan belanjaan. Menurut perkiraan layang-layang keduanya seimbang, tetapi harga ayam yang asli membuat sisi belanja jatuh. Hanya ayam yang diganti telur, sedangkan sayur dan nasi tetap, dan timbangan kembali rata."
      langkah={[
        { judul: 'AI mengira', teks: 'Dananya pas.' },
        { judul: 'Cek di pasar', teks: 'Ayamnya mahal.' },
        { judul: 'Ganti satu', teks: 'Sayur, nasi tetap.' },
        { judul: 'Pas', teks: 'Pakai telur saja.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V382H0Z" />
      <path className="kayu" d="M0 382H680V430H0Z" />
      <path className="bangku" d="M340 100V404M250 406H430" />
      <g transform="translate(340 100)">
        <g className="g-lengan">
          <path className="bangku" d="M-200 0H200" />
          <g transform="translate(-200 0)">
            <g className="g-kiri">
              <path className="benang" d="M0 0-84 190M0 0 84 190" />
              <g transform="translate(0 160) scale(1.500)">
                <path className="surat" d="M-26-44H26V18H-26Z" />
                <Ikon nama="uang" />
                <path className="ikon" d="M-14-30H14" />
              </g>
              <path className="surat benda" d="M-96 190H96Q80 218 50 218H-50Q-80 218-96 190Z" />
            </g>
          </g>
          <g transform="translate(200 0)">
            <g className="g-kanan">
              <path className="benang" d="M0 0-84 190M0 0 84 190" />
              <g transform="translate(-58 162)">
                <path className="kertas" d="M-26-26H26V26H-26Z" />
                <Ikon nama="sayur" />
              </g>
              <g transform="translate(0 162)">
                <path className="kertas muda" d="M-26-26H26V26H-26Z" />
                <Ikon nama="mangkuk" />
              </g>
              <g transform="translate(58 188)">
                <g className="g-ayam">
                  <path className="kertas" d="M-26-52H26V0H-26Z" />
                  <g transform="translate(0 -26)">
                    <Ikon nama="ayam" />
                  </g>
                </g>
              </g>
              <g transform="translate(58 188)">
                <g className="g-telur">
                  <path className="surat aksen" d="M-26-52H26V0H-26Z" />
                  <g transform="translate(0 -26)">
                    <Ikon nama="telur" kelas="ikon putih" />
                  </g>
                </g>
              </g>
              <path className="surat benda" d="M-96 190H96Q80 218 50 218H-50Q-80 218-96 190Z" />
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(340 56)">
        <path className="benang g-benang" d="M0 0Q-150-60-360 10" />
      </g>
      <g transform="translate(340 60) scale(.700)">
        <g className="g-layang">
          <Layang />
        </g>
      </g>
    </CeritaLepas>
  );
}
