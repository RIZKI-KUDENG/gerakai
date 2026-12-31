import { CeritaLepas } from '../KerangkaCerita';
import { Kepala } from '../potongan';
import './edit-video-ujung.css';

/*
 * Isi videonya, 340 x 229, titik `0 0` di tengah. Tampil besar di layar, lalu diperkecil dengan <use>
 * di deretan bawah.
 */

/** Awal dan akhir rekaman: kamera cuma menghadap lantai keramik. */
export function Lantai() {
  return (
    <>
      <path className="surat benda" d="M-170-114H170V114H-170Z" />
      <path className="dinding" d="M-170-114H170V-62H-170Z" />
      <path className="garis" d="M-170-62H170M-170-28H170M-170 26H170M0-62V114M-62-62-124 114M62-62 124 114M-124-62-170-4M124-62 170-4" />
    </>
  );
}

/** Momennya: seseorang meniup lilin kue. */
export function TiupLilin() {
  return (
    <>
      <path className="surat dinding" d="M-170-114H170V114H-170Z" />
      <path className="baju" d="M-166 111V100Q-160 82-136 80H-70Q-44 84-40 111Z" />
      <g className="tiup" transform="translate(-104 88) scale(1.300)"><Kepala /></g>
      <path className="kayu" d="M-20 88H169V113H-20Z" />
      <path className="surat benda" d="M6 32H142V88H6Z" />
      <path className="surat" d="M6 32H142V52q-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0Z" />
      <path className="ikon" d="M34 30V2M74 30V2M114 30V2" />
      <path className="surat" d="M34-6q-10-14 12-36 14 28-12 36ZM74-6q-10-14 12-36 14 28-12 36ZM114-6q-10-14 12-36 14 28-12 36Z" />
    </>
  );
}

/** Telunjuk yang menyentuh layar, ujungnya di `0 0`. */
function Telunjuk() {
  return (
    <>
      <path className="baju" d="M-12 150H64L96 520H0Z" />
      <path className="baju-gelap" d="M-18 138H66Q72 138 72 144V164H-24V144Q-24 138-18 138Z" />
      <path className="kulit" d="M-18 70H50Q64 70 64 86V120Q64 140 46 140H4Q-18 140-18 116Z" />
      <path className="jari jempol gelap" d="M0 12V84M24 74V92M44 78V94" />
      <path className="jari jempol" d="M0 12V96M24 74V92M44 78V94M-14 118-34 88" />
      <path className="dinding" d="M-6 8Q-6 0 0 0T6 8V14Q0 18-6 14Z" />
    </>
  );
}

/** Layar edit di ponsel: awal dan akhir video dibuang dengan menggeser kedua ujungnya. */
export default function EditVideoUjung() {
  return (
    <CeritaLepas
      kelas="eu"
      tinggi={500}
      detik={11}
      label="Sebuah video dibuka di ponsel. Di bawahnya berjajar empat gambar kecil: lantai, dua gambar orang meniup lilin, lalu lantai lagi. Telunjuk menggeser ujung kiri, lalu ujung kanan, dan kedua gambar lantai jatuh. Setelah centang diketuk, video langsung mulai dari tiup lilin."
      langkah={[
        { judul: 'Buka', teks: 'Awalnya cuma lantai.' },
        { judul: 'Geser ujung kiri', teks: 'Lantainya terbuang.' },
        { judul: 'Geser ujung kanan', teks: 'Lantai lagi, buang.' },
        { judul: 'Simpan', teks: 'Langsung tiup lilin.' },
      ]}
    >
      <path className="kayu" d="M0 0H680V500H0Z" />
      <path className="surat benda" d="M156 12H524Q560 12 560 48V520H120V48Q120 12 156 12Z" />
      <path className="latar" d="M158 24H522Q548 24 548 50V520H132V50Q132 24 158 24Z" />
      <path className="ikon" d="M160 36 180 56M180 36 160 56" />
      <g transform="translate(506 45)">
        <g className="g-simpan">
          <path className="tinta" d="M-28-15H28V15H-28Z" />
          <path className="ikon putih" d="M-9 0-2 7 11-7" />
        </g>
      </g>

      {/* Yang sedang tampil di layar */}
      <g transform="translate(340 184)">
        <g id="eu-lilin"><TiupLilin /></g>
        <g className="g-lantai"><g id="eu-lantai"><Lantai /></g></g>
      </g>

      {/* Isi video dari awal sampai akhir. Tempat gambar yang terbuang tinggal garis putus. */}
      <path className="garis-tipis putus" d="M162 314H518V374H162Z" />
      <path className="ikon" d="M184 344H222M210 332 222 344 210 356M496 344H458M470 332 458 344 470 356" />
      {[295.5, 384.5].map((x) => (
        <use key={x} href="#eu-lilin" transform={`translate(${x} 344) scale(.262)`} />
      ))}
      <g transform="translate(206.500 344)">
        <g className="g-buang-kiri"><use href="#eu-lantai" transform="scale(.262)" /></g>
      </g>
      <g transform="translate(473.500 344)">
        <g className="g-buang-kanan"><use href="#eu-lantai" transform="scale(.262)" /></g>
      </g>
      <path className="tombol g-rel-kiri" d="M251 306H340V314H251ZM251 374H340V382H251Z" />
      <path className="tombol g-rel-kanan" d="M340 306H429V314H340ZM340 374H429V382H340Z" />
      <path className="garis g-jalan" d="M340 300V388" />
      {([[241, 'kiri'], [439, 'kanan']] as const).map(([x, sisi]) => (
        <g key={sisi} transform={`translate(${x} 344)`}>
          <g className={`g-${sisi}`}>
            <path className="surat aksen" d="M-10-40H10V40H-10Z" />
            <path className="ikon putih" d="M0-12V12" />
          </g>
        </g>
      ))}
      <g transform="translate(439 366)">
        <g className="g-telunjuk"><Telunjuk /></g>
      </g>
    </CeritaLepas>
  );
}
