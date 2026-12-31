import { CeritaLepas } from '../KerangkaCerita';
import { tulisan } from '../huruf';
import { JariJepit, Kepala, Tangan } from '../potongan';
import './embedding.css';

/** Yang sedang dicari pembaca: satu-satunya benda berwarna bab. Titik `0 0` di tengah. */
export function Dicari({ kata, lebar, s = 1 }: { kata: string; lebar: number; s?: number }) {
  return (
    <g transform={`scale(${s})`}>
      <path className="surat aksen" d={`M${-lebar / 2 - 18}-32H${lebar / 2 + 18}V32H${-lebar / 2 - 18}Z`} />
      <path className="ikon putih" transform="translate(0 16)" d={tulisan(kata, -lebar / 2)} />
    </g>
  );
}

const SILANG = 'M-11-11 11 11M11-11-11 11';

/** Kardus tertutup di rak; `0 0` di tengah alasnya. */
function Kardus({ kata, lebar }: { kata: string; lebar: number }) {
  return (
    <>
      <path className="surat kayu" d="M-92-112H92V0H-92ZM-92-112H92V-90H-92Z" />
      <path className="surat" d="M-82-76H82V-18H-82Z" />
      <path className="ikon" transform="translate(0 -35) scale(.860)" d={tulisan(kata, -lebar / 2)} />
    </>
  );
}

/** Yang dicari "HP", tulisan di kardusnya "ponsel". Hurufnya beda, barangnya sama. */
export default function AdeganEmbedding() {
  return (
    <CeritaLepas
      kelas="em"
      tinggi={440}
      label="Pembaca mencari HP di rak berisi tiga kardus bertulisan buku, sepatu, dan ponsel. Dicocokkan hurufnya, tidak ada yang sama. AI menyambungkan HP dengan ponsel karena maknanya sama, lalu kardusnya dibuka dan isinya memang ponsel."
      langkah={[
        { judul: 'Cari', teks: 'HP lamaku mana?' },
        { judul: 'Cocokkan huruf', teks: 'Semua beda.' },
        { judul: 'Cocokkan makna', teks: 'HP itu ponsel.' },
        { judul: 'Buka', teks: 'Benar, ini dia.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V404H0Z" />
      <path className="kayu" d="M0 404H680V440H0Z" />

      {/* Rak dua papan */}
      <path className="surat kayu" d="M280 30H294V404H280ZM652 30H666V404H652ZM270 190H676V204H270ZM270 374H676V388H270Z" />
      <g transform="translate(384 190) scale(.920)"><Kardus kata="buku" lebar={105} /></g>
      <g transform="translate(562 190) scale(.920)"><Kardus kata="sepatu" lebar={161} /></g>

      {/* Ponsel tersembunyi di balik kardus sampai tutupnya dibuka */}
      <g transform="translate(470 252)">
        <g className="g-ponsel">
          <path className="surat benda" d="M-28-42H28V54H-28Z" />
          <path className="latar" d="M-20-30H20V34H-20Z" />
          <path className="ikon tipis" d="M-6 44H6M-10-4 0 6 12-10" />
        </g>
      </g>
      <g transform="translate(470 374)"><Kardus kata="ponsel" lebar={143} /></g>
      <g transform="translate(470 262)">
        <path className="surat kayu g-tutup" d="M-92 0-124-24-60-30-34 0ZM92 0 124-24 60-30 34 0Z" />
      </g>

      {/* Hurufnya tidak cocok */}
      <g transform="translate(442 85)"><path className="coret g-coret-1" d={SILANG} /></g>
      <g transform="translate(620 85)"><path className="coret g-coret-2" d={SILANG} /></g>
      <g transform="translate(533 261)"><path className="coret g-coret-3" d={SILANG} /></g>

      {/* AI menyambungkan kata dengan maknanya */}
      <g transform="translate(214 246)"><path className="rute lurus g-pita" d="M0 0Q16 80 160 80" /></g>

      <path className="baju" d="M-6 404V352Q0 312 46 306H118Q164 312 168 352V404Z" />
      <g transform="translate(78 318) scale(1.250)">
        <g className="g-kepala"><Kepala /></g>
      </g>

      {/* Kartu di antara jari dan jempol; ketiganya bergeser bersama */}
      <g transform="translate(214 261)">
        <g className="g-tangan"><g transform="rotate(-78) scale(.800)"><JariJepit /></g></g>
      </g>
      <g transform="translate(214 214)">
        <g className="g-dicari"><Dicari kata="HP" lebar={55} /></g>
      </g>
      <g transform="translate(214 261)">
        <g className="g-tangan"><g transform="rotate(-78) scale(.800)"><Tangan pose="jepit" /></g></g>
      </g>
    </CeritaLepas>
  );
}
