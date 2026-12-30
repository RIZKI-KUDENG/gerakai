import { CeritaLepas } from '../KerangkaCerita';
import { Catatan, Syarat } from '../adegan/konteks';
import { Ikon } from '../ikon';
import { JariJepit, Tangan } from '../potongan';
import './konteks-pindah.css';

/** Serah terima jaga pos ronda: meja lama penuh kertas diringkas jadi satu lembar untuk meja kosong. */
export default function SelaKonteksPindah() {
  return (
    <CeritaLepas
      kelas="kb"
      tinggi={420}
      label="Pos ronda malam hari dengan kentongan dan dua meja. Meja kiri penuh kertas dari jaga sebelumnya. AI membuat satu lembar ringkasan kuning, tetapi catatan jangan pedas terlewat. Pembaca mengambil catatan itu, menempelkannya di lembar ringkasan, lalu membawa lembarnya ke meja kanan yang masih kosong."
      langkah={[
        { judul: 'Ringkas', teks: 'Satu lembar saja.' },
        { judul: 'Periksa', teks: 'Syaratnya terlewat.' },
        { judul: 'Tambahkan', teks: 'Jangan pedas.' },
        { judul: 'Serahkan', teks: 'Ke meja jaga baru.' },
      ]}
    >
      {/* Malam di luar, dinding rendah, tiang, dan balok atap pos ronda */}
      <path className="siluet" d="M0 0H680V206H0Z" />
      <path className="latar" d="M548 60a26 26 0 1 0 30 34 30 30 0 0 1-30-34Z" />
      <path className="dinding" d="M0 206H680V346H0Z" />
      <path
        className="garis-tipis"
        d="M68 206V346M136 206V346M204 206V346M272 206V346M340 206V346M408 206V346M476 206V346M544 206V346M612 206V346"
      />
      <path className="tanah" d="M0 346H680V420H0Z" />
      <path className="surat kayu" d="M-9 198H689V212H-9ZM-9 24H14V346H-9ZM666 24H689V346H666ZM-9-6H689V28H-9Z" />

      {/* Kentongan */}
      <path className="surat kayu" d="M379 28H391V48H379ZM357 60Q357 48 369 48H401Q413 48 413 60V160Q413 172 401 172H369Q357 172 357 160Z" />
      <path className="tinta" d="M379 76H391V146H379Z" />

      {/* Meja lama di kiri dan meja kosong di kanan */}
      <path
        className="surat kayu"
        d="M18 286H334V304H18ZM34 304H48V398H34ZM304 304H318V398H304ZM438 286H662V304H438ZM454 304H468V398H454ZM632 304H646V398H632Z"
      />

      {/* Senter jaga di ujung meja kanan */}
      <path className="surat benda" d="M598 272H634V286H598ZM634 268H646V290H634Z" />

      {/* Tumpukan kertas di meja lama */}
      <g transform="translate(96 240) rotate(-8)">
        <Catatan ikon="kalender" ai s={0.72} />
      </g>
      <g transform="translate(134 234) rotate(5)">
        <Catatan ikon="warga" s={0.72} />
      </g>
      <g transform="translate(156 248) rotate(-4)">
        <Catatan ikon="uang" ai s={0.72} />
      </g>
      <g transform="translate(110 253) rotate(3)">
        <Catatan ikon="ayam" s={0.72} />
      </g>

      {/* Jari di belakang kertas yang dijepit */}
      <g transform="translate(456 262)">
        <g className="g-tangan">
          <g transform="rotate(-62)">
            <JariJepit />
          </g>
        </g>
      </g>

      {/* Satu lembar serah terima kuning */}
      <g transform="translate(516 212)">
        <g className="g-lembar">
          <path className="kertas" d="M-64-74H64V74H-64Z" />
          <g transform="translate(-36 -48) scale(.750)">
            <Ikon nama="kalender" />
          </g>
          <g transform="translate(-36 -14) scale(.750)">
            <Ikon nama="warga" />
          </g>
          <path className="ikon sedang" d="M-10-48H48M-10-14H48" />
          <path className="goresan putus g-kosong" d="M-30 8H30V68H-30Z" />
        </g>
      </g>

      {/* Syarat yang terlewat: dari tumpukan lama ke tempat kosong di lembar itu */}
      <g transform="translate(516 250)">
        <g className="g-salin">
          <Syarat s={0.66} />
        </g>
      </g>

      {/* Tangan pembaca */}
      <g transform="translate(456 262)">
        <g className="g-tangan">
          <g transform="rotate(-62)">
            <Tangan pose="jepit" />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
