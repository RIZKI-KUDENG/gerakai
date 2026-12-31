import { Kepalan } from '../bagianTokoh';
import { CeritaLepas } from '../KerangkaCerita';
import { Ikon } from '../ikon';
import { Kepala } from '../potongan';
import './hubungkan-aplikasi.css';

function IsiLaci() {
  return (
    <>
      <path className="dinding" d="M0 0H680V376H0Z" />

      {/* Ponsel: pertanyaan putih, jawaban AI kuning */}
      <path className="surat benda" d="M44 92H176Q192 92 192 108V376H28V108Q28 92 44 92Z" />
      <path className="latar" d="M40 110H180V376H40Z" />
      <g className="g-tanya">
        <path className="surat" d="M62 124H170V180H166L172 192 150 180H62Z" />
        <g transform="translate(92 152)"><Ikon nama="kalender" /></g>
        <g transform="translate(140 152)"><Ikon nama="tanya" /></g>
      </g>
      <g className="g-jawab">
        <path className="kertas" d="M50 208H158V300H76L52 316Z" />
        <g transform="translate(104 254) scale(1.600)">
          <g className="g-belum"><Ikon nama="tanya" /></g>
          <g className="g-sudah"><Ikon nama="jam" /></g>
        </g>
      </g>

      {/* Lemari laci: hanya laci kalender yang dibuka, dan kalendernya terangkat */}
      <path className="surat kayu" d="M236 190H456V376H236Z" />
      <path className="tinta" d="M248 198H444V256H248Z" />
      <g className="g-kalender">
        <path className="surat" d="M262 34H430V236H262Z" />
        <path className="goresan" d="M262 72H430M318 72V236M374 72V236M262 118H430M262 164H430M262 210H430" />
        <path className="ikon" d="M296 24V44M396 24V44" />
        <path className="kertas g-tandai" d="M322 77H370V113H322Z" />
        <g transform="translate(346 95) scale(.700)"><Ikon nama="jam" /></g>
      </g>
      {(['kartu', 'berkas'] as const).map((ikon, i) => (
        <g key={ikon} transform={`translate(346 ${292 + i * 56})`}>
          <path className="surat kayu" d="M-98-26H98V26H-98Z" />
          <g transform="translate(-60 3) scale(.900)"><Ikon nama={ikon} /></g>
          <path className="ikon" d="M40 2H76" />
        </g>
      ))}
      <g transform="translate(346 246)">
        <g className="g-laci">
          <path className="surat aksen" d="M-102-29H102V29H-102Z" />
          <g transform="translate(-60 0)"><Ikon nama="kalender" kelas="ikon putih" /></g>
          <path className="ikon putih" d="M40 0H76" />
        </g>
      </g>

      {/* Stabilo kuning: AI menandai yang ia baca */}
      <g transform="translate(374 102)">
        <g className="g-stabilo">
          <g transform="rotate(52)">
            <path className="tinta" d="M-7 0H7L4-14H-4Z" />
            <path className="kertas" d="M-10-14H10L14-30V-92H-14V-30Z" />
            <path className="goresan" d="M-14-34H14" />
          </g>
        </g>
      </g>

      {/* Pembaca di balik meja. Tangannya turun ke balik meja sebelum membuka laci. */}
      <path className="baju" d="M512 376V328Q520 296 560 290H640Q676 296 690 330V376Z" />
      <g transform="translate(606 304) scale(-1.300 1.300)"><Kepala /></g>
      <g transform="translate(556 330)">
        <g className="g-lengan">
          <path className="lengan baju-gelap" d="M0 0Q-46 10-98-68" />
          <g transform="translate(-110 -84) scale(1.200)"><Kepalan /></g>
        </g>
      </g>
      <path className="surat kayu" d="M-9 376H689V449H-9Z" />
    </>
  );
}

/** Lemari laci: AI hanya bisa membaca laci yang kamu buka. */
export default function AdeganHubungkanAplikasi() {
  return (
    <CeritaLepas
      kelas="ha"
      tinggi={440}
      label="Seseorang bertanya lewat ponsel soal acara besok. Laci kalendernya masih tertutup, jadi AI hanya menjawab dengan tanda tanya. Ia membuka laci kalender saja, stabilo kuning menandai satu tanggal, dan jam di jawaban AI sama dengan jam di kalender."
      langkah={[
        { judul: 'Tanya', teks: 'Besok ada apa?' },
        { judul: 'AI menebak', teks: 'Lacinya tertutup.' },
        { judul: 'Buka satu', teks: 'Kalender saja.' },
        { judul: 'Cocokkan', teks: 'Jamnya sama.' },
      ]}
    >
      <IsiLaci />
    </CeritaLepas>
  );
}
