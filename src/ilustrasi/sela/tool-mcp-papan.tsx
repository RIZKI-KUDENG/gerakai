import { CeritaLepas } from '../KerangkaCerita';
import { tulisan } from '../huruf';
import { JariJepit, Tangan } from '../potongan';
import './tool-mcp-papan.css';

/** Tiga tool dengan risiko naik: kaca pembesar membaca, kapur mengubah, kotak pos mengirim. */
export default function SelaToolMcpPapan() {
  return (
    <CeritaLepas
      kelas="tu"
      tinggi={420}
      label="Papan harga warung bertulisan Soto 12. Kaca pembesar membacanya dan harganya tetap. Lalu AI mengubahnya menjadi 21, keliru. Pembaca menghapus dan membetulkannya. Selebaran dengan harga yang sama ditahan di mulut kotak pos sampai angkanya dicek."
      langkah={[
        { judul: 'Baca', teks: 'Harganya tetap.' },
        { judul: 'Ubah', teks: 'Lho, jadi 21.' },
        { judul: 'Betulkan', teks: 'Masih bisa dihapus.' },
        { judul: 'Kirim', teks: 'Cek sebelum masuk.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V388H0Z" />
      <path className="tanah" d="M0 388H680V420H0Z" />

      {/* Papan tulis warung */}
      <path className="surat kayu" d="M60 262H76L50 396H32ZM366 262H382L410 396H392Z" />
      <path className="surat kayu" d="M20 40H422V268H20Z" />
      <path className="siluet" d="M36 56H406V252H36Z" />
      <path className="ikon putih" transform="translate(64 184) scale(1.750)" d={tulisan('Soto')} />
      <path className="g-harga ikon putih" transform="translate(292 184) scale(1.750)" d={tulisan('12')} />
      <path className="g-salah ikon kapur" transform="translate(292 184) scale(1.750)" d={tulisan('21')} />

      {/* Kotak pos: yang sudah masuk tidak bisa ditarik */}
      <path className="surat benda" d="M556 326H596V388H556Z" />
      <path className="surat aksen" d="M494 200Q494 140 576 140T658 200V328H494Z" />
      <path className="tinta" d="M516 204H636V222H516Z" />
      <path className="ikon putih sedang" d="M540 254H612V298H540ZM540 254 576 280 612 254" />

      {/* Kapur mengubah, penghapus membetulkan */}
      <g transform="translate(360 176)">
        <g className="g-kapur">
          <g transform="rotate(-38)">
            <path className="latar" d="M-7 0H7V24H-7Z" />
            <path className="surat aksen kapurnya" d="M-12 20H12V110H-12Z" />
          </g>
        </g>
      </g>
      <g transform="translate(326 152)">
        <g className="g-hapus">
          <path className="surat kayu" d="M-46-26H46V0H-46Z" />
          <path className="surat benda" d="M-46 0H46V16H-46Z" />
          <g transform="rotate(-120) scale(.950)"><Tangan pose="genggam" /></g>
        </g>
      </g>

      {/* Selebaran berhenti di mulut kotak */}
      <g transform="translate(576 62)"><g className="g-selebaran"><g transform="rotate(90) scale(.900)"><JariJepit /></g></g></g>
      <g transform="translate(576 132)">
        <g className="g-selebaran">
          <path className="kertas" d="M-54-76H54V80H-54Z" />
          <path className="ikon" transform="translate(-26 38) scale(1.350)" d={tulisan('12')} />
          <path className="ikon sedang" d="M-34 58H34" />
        </g>
      </g>
      <path className="tinta" d="M516 208H636V222H516Z" />
      <g transform="translate(576 62)"><g className="g-selebaran"><g transform="rotate(90) scale(.900)"><Tangan pose="jepit" /></g></g></g>

      {/* Kaca pembesar membaca papan, lalu selebaran */}
      <g transform="translate(326 152)">
        <g className="g-kaca">
          <path className="ikon gagang alas" d="M46 46 96 96" />
          <path className="lensa alas" d="M-62 0a62 62 0 1 0 124 0a62 62 0 1 0-124 0" />
          <path className="ikon gagang" d="M46 46 96 96" />
          <path className="lensa" d="M-62 0a62 62 0 1 0 124 0a62 62 0 1 0-124 0" />
        </g>
      </g>
    </CeritaLepas>
  );
}
