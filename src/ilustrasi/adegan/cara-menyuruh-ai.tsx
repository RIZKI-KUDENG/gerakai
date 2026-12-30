import { CeritaLepas } from '../KerangkaCerita';
import { Kepala, Layang, Tangan } from '../potongan';
import './cara-menyuruh-ai.css';

/** Di kios jahit: pesanan tanpa ukuran menghasilkan baju kebesaran. */
export default function AdeganCaraMenyuruhAi() {
  return (
    <CeritaLepas
      kelas="mj"
      tinggi={450}
      label="Di kios jahit, seseorang memesan baju dengan surat yang isiannya kosong. Layang-layang menebak ukurannya, dan bajunya jauh kebesaran. Pemesan mengukur bahunya, isian di surat terisi, lalu bajunya mengecil sampai pas."
      langkah={[
        { judul: 'Suruh', teks: 'Jahitkan baju, ya.' },
        { judul: 'AI menebak', teks: 'Dikira-kira saja.' },
        { judul: 'Periksa', teks: 'Lho, kok kebesaran?' },
        { judul: 'Lengkapi', teks: 'Ini ukuran badanku.' },
      ]}
    >
      {/* Kios: rak kain, meja, mesin jahit */}
      <path className="dinding" d="M14 40H142V214H14ZM412 0H680V338H412Z" />
      <path className="kayu" d="M4 122H146V134H4ZM4 212H146V224H4ZM404 338H680V356H404ZM430 356H448V450H430Z" />
      <path className="benda" d="M20 92H78V122H20ZM88 56H108V122H88ZM36 160H132V186H36Z" />
      <path className="tanah" d="M26 66H72V92H26ZM28 186H136V212H28Z" />
      <g className="g-mesin">
        <path className="benda" d="M462 338V318H500V286H462V246H503Q510 230 532 230H626Q646 230 646 250V318H654V338ZM536 262V318H604V262Z" fillRule="evenodd" />
        <path className="garis" d="M480 286V316M520 246H570" />
        <circle className="surat" cx="646" cy="268" r="20" />
      </g>

      {/* Pemesan */}
      <path className="baju" d="M140 460V268Q142 212 188 202H262Q312 212 316 268V460Z" />
      <path className="baju-gelap" d="M160 282H166V460H160ZM290 282H296V460H290Z" />
      <g transform="translate(222 208) scale(1.250)">
        <g className="g-kepala">
          <Kepala />
        </g>
      </g>

      {/* Baju: hasil kerja AI, dijahit dengan benangnya */}
      <g transform="translate(228 222)">
        <g className="g-baju">
          <path
            className="kertas"
            d="M-34-14Q0 14 34-14L88 10 122 92 82 108 72 84V200H-72V84L-82 108-122 92-88 10Z"
          />
          <path className="kertas muda" d="M14 56H52V94H14Z" />
          <path className="garis" d="M0 1V198M-72 84V52M72 84V52" />
        </g>
      </g>

      <g transform="translate(512 96)">
        <path className="benang g-benang" d="M0 0Q-120 130-206 146" />
      </g>
      <g transform="translate(512 92) scale(.950)">
        <g className="g-layang">
          <Layang />
        </g>
      </g>

      {/* Surat pesanan: isiannya kosong sampai ukurannya diberikan */}
      <g transform="translate(622 150)">
        <g className="g-pesanan">
          <path className="surat aksen" d="M-42-58H42V60H-42Z" />
          <path className="ikon putih" d="M-9-44-24-36-18-22-13-25V-8H13V-25L18-22 24-36 9-44Q0-36-9-44Z" />
          <path className="surat" d="M-30 6H30V24H-30ZM-30 32H30V50H-30Z" />
          <path className="ikon g-isian" d="M-20 15H16M-20 41H6" />
        </g>
      </g>

      {/* Pita ukur dan tangan yang menariknya */}
      <g transform="translate(138 250)">
        <g className="g-pita">
          <path className="surat aksen" d="M0-15H182V15H0Z" />
          <path className="goresan-bab" d="M22-13V-1M45-13V4M68-13V-1M91-13V4M114-13V-1M137-13V4M160-13V-1" />
        </g>
      </g>
      <g transform="translate(326 250)">
        <g className="g-tangan">
          <g transform="rotate(-34) scale(.720)">
            <Tangan pose="jepit" lengan={-26} />
          </g>
        </g>
      </g>
      <g transform="translate(386 372)">
        <g className="g-jempol">
          <g transform="rotate(-12) scale(.780)">
            <Tangan pose="jempol" lengan={-34} />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
