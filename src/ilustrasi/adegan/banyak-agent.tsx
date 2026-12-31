import { CeritaLepas } from '../KerangkaCerita';
import { tulisan } from '../huruf';
import { Ikon } from '../ikon';
import { JariJepit, Kepala, Tangan } from '../potongan';
import './banyak-agent.css';

const SUMBU = 'M-9-46Q-46-44-48-9M-9-46Q-32-36-32-3M-9-46Q-17-34-16-7M0-46V-2M9-46Q17-34 16-7M9-46Q32-36 32-3M9-46Q46-44 48-9';

/** Pel sumbu kuning, satu agent. `0 0` di lantai, tepat di tengah sumbunya. */
function Pel({ kotor }: { kotor?: boolean }) {
  return (
    <>
      <path className="surat benda" d="M-4-136H4V-70H-4Z" />
      <path className="goresan tepi" d={SUMBU} />
      <path className="rute sumbu" d={SUMBU} />
      {kotor && <path className="rute sumbu g-kotor" d="M-48-14v5M-32-8v5M-16-12v5M0-8v5M16-12v5M32-8v5M48-14v5" />}
      <path className="kertas" d="M-22-78H22V-48H-22Z" />
      <path className="ikon sedang" transform="translate(-13 -52) scale(.7)" d={tulisan('AI')} />
    </>
  );
}

const LUMPUR = 'M-50 2Q-54-10-36-9-28-18-10-12 6-20 18-11 40-14 44-2 50 8 30 8 14 16-4 9-30 14-50 2M54-12a7 4 0 1 0 14 0 7 4 0 1 0-14 0M-70 12a7 4 0 1 0 14 0 7 4 0 1 0-14 0';

/** Tiga potong daftar: letak akhirnya di tiap ruang, lalu gambar tugasnya. */
const KARTU: [number, number, React.ReactNode][] = [
  [52, 288, <path key="s" className="ikon putih sedang" d="M-16-12q7-8 13 0v22q-6 8-13 0ZM4-12q7-8 13 0v22q-6 8-13 0ZM-16-2-10-9-3-2M4-2 10-9 17-2" />],
  [252, 288, <Ikon key="m" nama="mangkuk" kelas="ikon putih sedang" />],
  [88, 156, <Ikon key="b" nama="bulan" kelas="ikon putih sedang" />],
];

/** Satu pel untuk seluruh rumah membawa lumpur teras ke kasur. Daftarnya disobek, tiap ruang dapat pel sendiri. */
export default function AdeganBanyakAgent() {
  return (
    <CeritaLepas
      kelas="bp"
      tinggi={440}
      label="Satu pel kuning mengepel teras, dapur, lalu kamar. Lumpur teras terbawa sampai ke kasur. Pembaca menyobek daftarnya menjadi tiga. Tiap ruang mendapat satu pel. Ketiganya bekerja bersamaan sampai bersih."
      langkah={[
        { judul: 'Satu pel', teks: 'Teras dulu.' },
        { judul: 'Lumpurnya ikut', teks: 'Sampai ke kasur.' },
        { judul: 'Bagi daftarnya', teks: 'Satu ruang satu pel.' },
        { judul: 'Jalan bareng', teks: 'Semua bersih.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V404H0Z" />
      <path className="tanah" d="M0 404H680V440H0Z" />

      {/* Rumah yang dindingnya dibuka: kamar di atas, teras dan dapur di bawah */}
      <path className="surat" d="M44 112H390V246H44ZM14 246H420V404H14Z" />
      <path className="benda" d="M46 222H388V245H46ZM16 370H418V403H16Z" />
      <path className="surat kayu" d="M217 18 446 112H-12ZM8 240H426V254H8ZM209 254H221V404H209Z" />

      {/* Pintu teras, meja kompor, ranjang; lalu kasur; lalu panci dan bantal */}
      <path className="surat kayu" d="M104 280H172V370H104ZM312 322H410V370H312ZM186 150H198V222H186ZM198 194H374V222H198Z" />
      <path className="surat" d="M198 174H374V196H198Z" />
      <path className="surat benda" d="M330 288H392V322H330ZM320 296H330M392 296H402M204 158H250V176H204Z" />

      <g transform="translate(112 388)"><path className="siluet g-lumpur-1" d={LUMPUR} /></g>
      <g transform="translate(322 388)"><path className="siluet g-lumpur-2" d={LUMPUR} /></g>
      <g transform="translate(300 184)"><path className="siluet g-lumpur-3" d={LUMPUR} /></g>

      <g transform="translate(112 396)"><g className="g-pel-1"><g className="g-gosok"><Pel kotor /></g></g></g>
      <g transform="translate(314 396)"><g className="g-pel-2"><g className="g-gosok"><Pel /></g></g></g>
      <g transform="translate(300 240)"><g className="g-pel-2"><g className="g-gosok"><Pel /></g></g></g>

      {/* Pembaca, menghadap rumahnya */}
      <path className="baju" d="M514 440V356Q520 316 562 310H626Q672 316 678 356V440Z" />
      <g transform="translate(600 322) scale(-1.25 1.25)">
        <g className="g-kepala"><Kepala /></g>
      </g>

      {/* Daftar di tangan pembaca, lalu tersobek menjadi tiga kartu */}
      <g transform="translate(476 319)"><g className="g-tangan"><g transform="rotate(-80) scale(.9)"><JariJepit /></g></g></g>
      {KARTU.map(([x, y, gambar], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className={`g-kartu-${i + 1}`}>
            <path className="surat aksen" d="M-29-29H29V29H-29Z" />
            {gambar}
          </g>
        </g>
      ))}
      <g transform="translate(476 319)"><g className="g-tangan"><g transform="rotate(-80) scale(.9)"><Tangan pose="jepit" /></g></g></g>
    </CeritaLepas>
  );
}
