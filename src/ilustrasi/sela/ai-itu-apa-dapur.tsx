import { CeritaLepas } from '../KerangkaCerita';
import { Ikon } from '../ikon';
import { Layang } from '../potongan';
import './ai-itu-apa-dapur.css';

/** Penampang warung: model di dapur, chatbot lewat loket, agent keluar pintu belakang. */
export default function SelaDapur() {
  return (
    <CeritaLepas
      kelas="ad"
      tinggi={400}
      label="Penampang sebuah warung. Layang-layang memasak di dapur tertutup. Loket dibuka, pesanan masuk dan sepiring makanan keluar ke meja. Lalu pintu belakang dibuka, layang-layang pergi belanja dan kembali membawa keranjang, dan makanan di meja diperiksa."
      langkah={[
        { judul: 'Model', teks: 'Juru masaknya.' },
        { judul: 'Chatbot', teks: 'Loket pesananmu.' },
        { judul: 'Agent', teks: 'Boleh pergi belanja.' },
        { judul: 'Kamu', teks: 'Cek sebelum bayar.' },
      ]}
    >
      <path className="dinding" d="M262 44H520V366H262Z" />
      <path className="kayu" d="M224 44 270 8H512L558 44Z" />
      <path className="tanah" d="M0 366H680V376H0Z" />
      <path className="bangku" d="M232 40H550M262 44V174M262 258V364M520 44V214" />
      <path className="surat benda" d="M340 306H440V364H340ZM352 262H428V304H352ZM344 274H352M428 274H436" />
      <path className="garis" d="M350 262H430M372 336a10 10 0 1 0 20 0a10 10 0 1 0-20 0" />
      <g transform="translate(390 246)">
        <g className="g-uap">
          <path className="garis" d="M-20 0q-7-9 0-18t0-18M6 0q-7-9 0-18t0-18" />
        </g>
      </g>
      <path className="kayu" d="M22 264H234V280H22ZM44 280H58V366H44ZM198 280H212V366H198Z" />
      <g transform="translate(262 176)">
        <g className="g-loket">
          <path className="surat kayu" d="M-9 0H9V80H-9Z" />
        </g>
      </g>
      <g transform="translate(520 216)">
        <g className="g-pintu">
          <path className="surat kayu" d="M-7 0H7V148H-7Z" />
        </g>
      </g>
      <path className="surat kayu" d="M208 254H290V264H208Z" />
      <g transform="translate(390 130)">
        <g className="g-juru">
          <path className="benang g-benang" d="M0 0Q-120 70-290-4L-780-190" />
          <g transform="translate(6 96)">
            <g className="g-keranjang">
              <path className="benang" d="M-6-52 0-22" />
              <path className="kertas muda" d="M-34-10H34L26 28H-26Z" />
              <path className="ikon" d="M-34-10H34L26 28H-26ZM-18-10-6-26M18-10 6-26" />
              <g transform="translate(0 -26) scale(.800)">
                <g className="g-belanja">
                  <Ikon nama="sayur" />
                </g>
              </g>
            </g>
          </g>
          <g transform="scale(.850)">
            <Layang />
          </g>
        </g>
      </g>
      <g transform="translate(130 236)">
        <g className="g-pesanan">
          <path className="surat aksen" d="M-30-24H30V26H-30Z" />
          <path className="ikon putih" d="M-16-8H16M-16 8H8" />
        </g>
      </g>
      <g transform="translate(120 266)">
        <g className="g-piring">
          <path className="kertas" d="M-56-14H56Q50 0 30 0H-30Q-50 0-56-14Z" />
          <path className="kertas muda" d="M-36-18Q-30-48 0-48T36-18Z" />
        </g>
      </g>
      <g transform="translate(120 184) scale(1.700)">
        <g className="g-cek">
          <Ikon nama="centang" />
        </g>
      </g>
    </CeritaLepas>
  );
}
