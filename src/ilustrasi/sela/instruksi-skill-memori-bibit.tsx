import { CeritaLepas } from '../KerangkaCerita';
import { lebarTulisan, tulisan } from '../huruf';
import { JariJepit, Tangan } from '../potongan';
import './instruksi-skill-memori-bibit.css';

/** Buku panduan bersampul warna bab, `0 0` di tengah. */
function Buku({ nama }: { nama: string }) {
  return (
    <>
      <path className="surat" d="M-50-58H60V56H-50Z" />
      <path className="surat aksen" d="M-56-62H54V62H-56Z" />
      <path className="ikon putih" d="M-44-62V62" />
      <path className="ikon putih sedang" transform="translate(5 10) scale(.550)" d={tulisan(nama, -lebarTulisan(nama) / 2)} />
    </>
  );
}

const POT = 'M-26 8H26L20 40H-20Z';

/** Tiga langkah di halaman yang terlipat: isi tanah, bibit tegak, siram. */
const LANGKAH = [
  <path className="surat kayu" d={POT + 'M-30-6Q0-26 30-6V8H-30Z'} />,
  <><path className="surat kayu" d={POT} /><path className="ikon sedang" d="M0 8V-24M0-10Q-18-10-18-26-2-26 0-10ZM0-14Q18-14 18-30 2-30 0-14Z" /></>,
  <><path className="surat kayu" d={POT} /><path className="ikon sedang" d="M0 8V-8M-14-34V-24M0-38V-28M14-34V-24M-7-20V-14M7-20V-14" /></>,
];

/** Alatnya sama; yang mengubah hasil adalah panduan yang dibuka saat menanam. */
export default function SelaBibit() {
  return (
    <CeritaLepas
      kelas="ib"
      tinggi={440}
      label="Sekop bergagang kuning menanam bibit terbalik, akarnya di atas. Tangan pembaca menaruh buku panduan berjudul tanam di rak, di sebelah buku surat dan kas. Hanya buku tanam yang terbuka, menampilkan tiga langkah, lalu bibitnya ditanam tegak. Bukunya kembali tertutup di rak dan bibitnya tumbuh."
      langkah={[
        { judul: 'Alat saja', teks: 'Akarnya di atas.' },
        { judul: 'Tulis panduan', teks: 'Cara menanam.' },
        { judul: 'AI membukanya', teks: 'Hanya yang tanam.' },
        { judul: 'Tutup lagi', teks: 'Bibitnya tumbuh.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V384H0Z" />
      <path className="surat kayu" d="M-9 384H689V450H-9Z" />

      {/* Rak panduan */}
      <path className="surat kayu" d="M14 186H382V202H14Z" />
      <g transform="translate(78 124)"><Buku nama="surat" /></g>
      <g transform="translate(314 124)"><Buku nama="kas" /></g>
      <g transform="translate(196 124)">
        <g className="g-tangan"><g transform="rotate(90) translate(-62 0) scale(.900)"><JariJepit /></g></g>
        <g className="g-buku"><Buku nama="tanam" /></g>
        <g className="g-tangan"><g transform="rotate(90) translate(-62 0) scale(.900)"><Tangan pose="jepit" /></g></g>
      </g>

      {/* Halaman yang terbuka */}
      <g transform="translate(196 302)">
        <g className="g-halaman">
          <path className="surat aksen" d="M-172-76H172V80H-172Z" />
          {LANGKAH.map((isi, i) => (
            <g key={i} transform={`translate(${i * 110 - 110} 0)`}>
              <path className="surat" d="M-55-66H55V70H-55Z" />
              <path className="ikon sedang" transform="translate(-42 -34) scale(.560)" d={tulisan(String(i + 1))} />
              <g transform="translate(0 20)">{isi}</g>
            </g>
          ))}
        </g>
      </g>

      {/* Bibit di pot: terbalik, lalu tegak, lalu tumbuh */}
      <g transform="translate(486 296)">
        <g className="g-terbalik">
          <path className="surat benda" d="M0-96V-20M0-62Q-50-58-54-14-6-18 0-62ZM0-50Q48-48 54-6 6-6 0-50Z" />
          <path className="ikon sedang" d="M-16-124-34-150M-34-150-50-152M-34-150-36-166M0-130V-170M0-152 12-164M16-124 34-148M34-148 50-148M34-148 38-164" />
          <path className="surat kayu" d="M-34-108Q-30-136 0-136T34-108Q26-88 0-88T-34-108Z" />
        </g>
        <g className="g-tegak">
          <path className="surat benda" d="M0 0V-84M0-40Q-46-38-50-78-6-80 0-40ZM0-54Q46-54 50-94 6-94 0-54Z" />
        </g>
        <g className="g-tumbuh">
          <path className="surat benda" d="M0-60V-170M0-94Q-46-92-50-128-6-130 0-94ZM0-116Q46-116 50-152 6-152 0-116ZM0-146Q-36-146-38-178-4-178 0-146ZM0-158Q22-168 16-200-10-190 0-158Z" />
        </g>
        <path className="surat kayu" d="M-62 0H62L48 88H-48ZM-70-12H70V10H-70Z" />
      </g>

      {/* Sekop: alat yang sama dari awal sampai akhir, gagang kuning dipegang AI */}
      <g transform="translate(606 300)">
        <g className="g-sekop">
          <path className="surat benda" d="M-8-24H8V-4Q28 0 28 26 26 62 0 82-26 62-28 26-28 0-8-4Z" />
          <path className="kertas" d="M-20-124a20 20 0 0 1 40 0V-24H-20Z" />
          <path className="ikon sedang" transform="translate(-13 -76) scale(.680)" d={tulisan('AI')} />
        </g>
      </g>
    </CeritaLepas>
  );
}
