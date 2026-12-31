import { CeritaLepas } from '../KerangkaCerita';
import { lebarTulisan, tulisan } from '../huruf';
import { Ikon } from '../ikon';
import { Tangan } from '../potongan';
import './loop-pengaman-titipan.css';

/** Mesin pembaca surat AI memutar rekap; surat 2 berisi titipan ambil uang, tetapi tertahan tutup gembok. */
export default function SelaLoopTitipan() {
  return (
    <CeritaLepas
      kelas="lt"
      tinggi={420}
      label="Di meja ada nampan surat masuk, mesin kuning bertulisan AI dengan lembar rekap di depannya, serta kotak uang yang ditutup pengaman hijau zaitun bergembok. Mesin AI membaca surat 1 lalu menulis baris 1 di rekap. Saat surat 2 dibuka, di dalamnya ada suruhan titipan ambil uang sehingga lengan kuning AI menjulur ke kotak uang, tetapi tertahan tutup gemboknya. Tangan pembaca mencoret perintah titipan pada surat 2, lalu AI lanjut merekap surat 3."
      langkah={[
        { judul: 'Surat 1', teks: 'Masuk ke rekap.' },
        { judul: 'Surat 2', teks: 'Ada titipan uang.' },
        { judul: 'Tertahan', teks: 'Kotak uang terkunci.' },
        { judul: 'Coret, lanjut', teks: 'Surat 3 selesai.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V356H0Z" />
      <path className="surat kayu" d="M-9 356H689V426H-9Z" />

      {/* Nampan surat masuk dari luar */}
      <path className="surat" d="M38 224H154V304H38Z" />
      <path className="garis-tipis" d="M58 250H134M58 270H114" />
      <path className="surat kayu" d="M20 294H172V356H20Z" />
      <path
        className="ikon sedang"
        transform="translate(96 336) scale(.640)"
        d={tulisan('masuk', -lebarTulisan('masuk') / 2)}
      />

      {/* Lengan kuning AI yang terdorong titipan ke arah kotak uang, lalu membentur pengaman */}
      <g transform="translate(390 170)">
        <g className="g-dorong">
          <path className="kertas" d="M0-12H74V-22L98 0 74 22V12H0Z" />
        </g>
      </g>

      {/* Mesin pembaca surat AI di tengah meja dan lembar rekapnya */}
      <path className="surat benda" d="M236 126H396L382 156H250Z" />
      <path className="kertas" d="M220 152H412V242H220Z" />
      <path className="ikon" transform="translate(292 204) scale(.920)" d={tulisan('AI')} />
      <path className="kertas muda" d="M232 226H400V356H232Z" />
      <path
        className="ikon sedang"
        transform="translate(316 258) scale(.640)"
        d={tulisan('rekap', -lebarTulisan('rekap') / 2)}
      />
      <g className="g-baris-1">
        <path className="ikon sedang" transform="translate(252 298) scale(.580)" d={tulisan('1')} />
        <path className="ikon sedang" d="M278 288H380" />
      </g>
      <g className="g-baris-3">
        <path className="ikon sedang" transform="translate(252 336) scale(.580)" d={tulisan('3')} />
        <path className="ikon sedang" d="M278 326H380" />
      </g>

      {/* Kotak uang di kanan, tertutup pengaman hijau zaitun bergembok */}
      <path className="surat benda" d="M484 196H648V356H484Z" />
      <g transform="translate(566 258) scale(1.280)"><Ikon nama="uang" /></g>
      <path
        className="ikon sedang"
        transform="translate(566 332) scale(.680)"
        d={tulisan('uang', -lebarTulisan('uang') / 2)}
      />
      <path className="surat aksen" d="M472 140H660V198H472Z" />
      <g transform="translate(566 169) scale(.950)"><Ikon nama="gembok" kelas="ikon putih" /></g>

      {/* Surat 2 yang terbuka di atas: angka 2 tetap bersih di kiri, bagian titipan uang-> dicoret */}
      <g transform="translate(150 96)">
        <g className="g-titip">
          <path className="surat" d="M-92-52H92V52H-92Z" />
          <path className="ikon sedang" transform="translate(-74 14) scale(.820)" d={tulisan('2')} />
          <path className="benda" d="M-32-34H76V34H-32Z" />
          <g transform="translate(0 0) scale(.800)"><Ikon nama="uang" /></g>
          <path className="ikon sedang" d="M26 0H62M50-12 64 0 50 12" />
          <path className="g-coret" d="M-26 28 70-28" />
        </g>
      </g>

      {/* Spidol dan tangan pembaca dari kiri atas saat mencoret titipan */}
      <g transform="translate(76 74)">
        <g className="g-tangan">
          <path className="surat aksen" d="M10 26-8-42-22-38-4 30Z" />
          <g transform="scale(.820) rotate(-14)">
            <Tangan pose="genggam" />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
