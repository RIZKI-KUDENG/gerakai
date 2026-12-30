import { CeritaLepas } from '../KerangkaCerita';
import { Ikon } from '../ikon';
import './ai-itu-apa-dapur.css';

/** Penampang warung: api dan wajan = model, loket = chatbot, sepeda berkeranjang = agent ke pasar. */
export default function SelaDapur() {
  return (
    <CeritaLepas
      kelas="ad"
      tinggi={400}
      detik={11}
      label="Penampang sebuah warung di dekat pasar. Api dan wajan kuning memasak di dapur. Loket dibuka dan kertas pesanan masuk ke dapur. Pintu belakang dibuka, sepeda kuning berkeranjang pergi ke pasar lalu pulang membawa sayur. Hidangan bersayur keluar lewat loket ke meja, lalu diperiksa."
      langkah={[
        { judul: 'Model', teks: 'Api dan wajannya.' },
        { judul: 'Chatbot', teks: 'Loket pesananmu.' },
        { judul: 'Agent', teks: 'Sepeda ke pasar.' },
        { judul: 'Kamu', teks: 'Cek sebelum bayar.' },
      ]}
    >
      {/* Lantai */}
      <path className="tanah" d="M0 356H680V376H0Z" />

      {/* Warung */}
      <path className="dinding" d="M128 52H408V356H128Z" />
      <path className="kayu" d="M96 52 136 14H400L440 52Z" />
      <path className="bangku" d="M104 48H432M128 52V162M128 250V354M408 52V200" />

      {/* Kompor, api kuning, wajan kuning, dan uap */}
      <path className="surat benda" d="M152 296H240V354H152Z" />
      <path className="garis" d="M162 296H230M188 326a8 8 0 1 0 16 0a8 8 0 1 0-16 0" />
      <g transform="translate(196 294)">
        <g className="g-api">
          <path className="kertas" d="M-22 0q-4-14 7-24 2 9 6 6 3-14 9-21 7 9 9 21 5 2 6-7 9 10 5 25Z" />
          <path className="kertas muda" d="M-11 0q-1-9 5-15 3 5 5 2 2-9 5-12 4 6 5 13 3-2 4-5 5 6 4 17Z" />
        </g>
      </g>
      <g transform="translate(196 256)">
        <g className="g-wajan">
          <path className="kertas" d="M-42-8H42Q36 18 0 18T-42-8Z" />
          <path className="kertas muda" d="M-34-8H34Q28 2 0 2T-34-8Z" />
          <path className="garis" d="M-42-8q-10-2-10-9M42-8q10-2 10-9" />
        </g>
      </g>
      <g transform="translate(196 232)">
        <g className="g-uap">
          <path className="garis" d="M-16 0q-6-9 0-18t0-18M12 0q-6-9 0-18t0-18" />
        </g>
      </g>

      {/* Meja pelanggan di kiri */}
      <path className="kayu" d="M4 264H112V278H4ZM14 278H28V356H14ZM88 278H102V356H88Z" />

      {/* Loket dan pintu belakang */}
      <g transform="translate(128 164)">
        <g className="g-loket">
          <path className="surat kayu" d="M-8 0H8V84H-8Z" />
        </g>
      </g>
      <path className="surat kayu" d="M106 246H150V256H106Z" />
      <g transform="translate(408 202)">
        <g className="g-pintu">
          <path className="surat kayu" d="M-7 0H7V152H-7Z" />
        </g>
      </g>

      {/* Kios pasar di sisi kanan */}
      <g transform="translate(-10 0)">
        <path className="kayu" d="M530 136H542V356H530ZM654 136H666V356H654ZM522 236H674V252H522Z" />
        <path className="surat benda" d="M514 136 530 88H666L682 136Z" />
        <path className="garis" d="M556 88 548 136M598 88V136M640 88 648 136" />
        <path className="surat" d="M534 206H594V236H534ZM602 206H662V236H602Z" />
        <g transform="translate(564 192)">
          <Ikon nama="sayur" />
        </g>
        <g transform="translate(632 192)">
          <Ikon nama="ayam" />
        </g>
      </g>

      {/* Pesanan: dari meja, lewat loket, lalu digantung di dapur */}
      <g transform="translate(196 116)">
        <g className="g-pesanan">
          <path className="surat aksen" d="M-26-22H26V22H-26Z" />
          <path className="ikon putih" d="M-14-7H14M-14 7H6" />
        </g>
      </g>

      {/* Sepeda berkeranjang (agent): ke pasar, lalu pulang membawa sayur */}
      <g transform="translate(330 356) scale(1.400)">
        <g className="g-sepeda">
          <g className="g-arah">
            <path
              className="garis"
              d="M-38-16a15 15 0 1 0 30 0a15 15 0 1 0-30 0M8-16a15 15 0 1 0 30 0a15 15 0 1 0-30 0"
            />
            <path
              className="rangka-sepeda"
              d="M-23-16H-4L15-40H-14ZM-4-16-15-46M23-16 14-46H23"
            />
            <path className="bangku" d="M-22-46H-8" />
            <g transform="translate(34 -62)">
              <g className="g-belanja">
                <Ikon nama="sayur" />
              </g>
            </g>
            <path className="kertas muda" d="M20-50H48L43-30H23Z" />
            <path className="goresan" d="M20-50H48L43-30H23ZM22-40H45" />
          </g>
        </g>
      </g>

      {/* Hidangan dengan sayur dari pasar, dan centang */}
      <g transform="translate(58 264)">
        <g className="g-piring">
          <path className="kertas" d="M-48-12H48Q42 0 26 0H-26Q-42 0-48-12Z" />
          <path className="kertas muda" d="M-32-16Q-26-46 0-46T32-16Z" />
          <g transform="translate(0 -52)">
            <Ikon nama="sayur" />
          </g>
        </g>
      </g>
      <g transform="translate(58 150) scale(1.500)">
        <g className="g-cek">
          <Ikon nama="centang" />
        </g>
      </g>
    </CeritaLepas>
  );
}
