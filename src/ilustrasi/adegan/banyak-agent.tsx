import { CeritaLepas } from '../KerangkaCerita';
import { tulisan } from '../huruf';
import { Ikon } from '../ikon';
import { JariJepit, Kepala, Tangan } from '../potongan';
import './banyak-agent.css';

/** Pel kuning, satu agent. `0 0` di lantai, tepat di tengah kain pelnya. */
function Pel({ kotor }: { kotor?: boolean }) {
  return (
    <>
      <path className="rute sumbu" d="M-14-44Q-32-26-36-7M-7-44Q-18-24-18-5M0-44V-5M7-44Q18-24 18-5M14-44Q32-26 36-7" />
      {kotor && <path className="rute sumbu g-kotor" d="M-35-14-36-7M-18-12V-5M0-12V-5M18-12V-5M35-14 36-7" />}
      <path className="goresan" d="M-15-38Q-26-20-27-6M-5-38Q-9-20-9-6M5-38Q9-20 9-6M15-38Q26-20 27-6" />
      <path className="kertas" d="M-5-126H5V-72H-5ZM-24-72H24V-40H-24Z" />
      <path className="ikon sedang" transform="translate(-14 -44) scale(.740)" d={tulisan('AI')} />
    </>
  );
}

const LUMPUR = 'M-50 2Q-54-10-36-9-28-18-10-12 6-20 18-11 40-14 44-2 50 8 30 8 14 16-4 9-30 14-50 2ZM54-12a7 4 0 1 0 14 0a7 4 0 1 0-14 0M-70 12a7 4 0 1 0 14 0a7 4 0 1 0-14 0';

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
      label="Satu pel kuning mengepel teras, dapur, lalu kamar, sehingga lumpur teras terbawa sampai ke kasur. Pembaca menyobek daftar tugasnya menjadi tiga. Tiap ruang mendapat satu pel, ketiganya bekerja bersamaan, dan rumahnya bersih."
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

      {/* Teras: pintu dan sandal */}
      <path className="surat kayu" d="M104 280H172V370H104Z" />
      {/* Dapur: kompor dan panci */}
      <path className="surat kayu" d="M312 322H410V370H312Z" />
      <path className="surat benda" d="M330 288H392V322H330ZM320 296H330M392 296H402" />
      {/* Kamar: kasur dan bantal */}
      <path className="surat kayu" d="M186 150H198V222H186ZM198 194H374V222H198Z" />
      <path className="surat" d="M198 174H374V196H198Z" />
      <path className="surat benda" d="M204 158H250V176H204Z" />

      <g transform="translate(112 388)"><path className="siluet g-lumpur-1" d={LUMPUR} /></g>
      <g transform="translate(322 388)"><path className="siluet g-lumpur-2" d={LUMPUR} /></g>
      <g transform="translate(300 184)"><path className="siluet g-lumpur-3" d={LUMPUR} /></g>

      <g transform="translate(112 396)"><g className="g-pel-1"><g className="g-gosok"><Pel kotor /></g></g></g>
      <g transform="translate(314 396)"><g className="g-pel-2"><g className="g-gosok"><Pel /></g></g></g>
      <g transform="translate(300 240)"><g className="g-pel-3"><g className="g-gosok"><Pel /></g></g></g>

      {/* Pembaca, menghadap rumahnya */}
      <path className="baju" d="M514 440V356Q520 316 562 310H626Q672 316 678 356V440Z" />
      <g transform="translate(600 322) scale(-1.250 1.250)">
        <g className="g-kepala"><Kepala /></g>
      </g>

      {/* Daftar di tangan pembaca, lalu tersobek menjadi tiga kartu */}
      <g transform="translate(476 319)"><g className="g-tangan"><g transform="rotate(-80) scale(.900)"><JariJepit /></g></g></g>
      {KARTU.map(([x, y, gambar], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className={`g-kartu-${i + 1}`}>
            <path className="surat aksen" d="M-29-29H29V29H-29Z" />
            {gambar}
          </g>
        </g>
      ))}
      <g transform="translate(476 319)"><g className="g-tangan"><g transform="rotate(-80) scale(.900)"><Tangan pose="jepit" /></g></g></g>
    </CeritaLepas>
  );
}
