import { CeritaLepas } from '../KerangkaCerita';
import { lebarTulisan, tulisan } from '../huruf';
import { JariJepit, Tangan } from '../potongan';
import './banyak-agent-batik.css';

const KELOPAK = 'M5-5Q8-52 56-58 52-10 5-5Z';
const PUTAR = [-90, 0, 90, 180];

function Nama({ teks }: { teks: string }) {
  return <path className="ikon sedang" transform="scale(.820)" d={tulisan(teks, -lebarTulisan(teks) / 2)} />;
}

/** Kain batik lewat tiga tempat. Hasil satu agent menjadi bahan agent berikutnya. */
export default function SelaBatik() {
  return (
    <CeritaLepas
      kelas="bt"
      tinggi={420}
      label="Selembar kain bergantung di tali. Canting kuning menggambar bunga dari lilin, tapi satu kelopaknya kurang. Pembaca memeriksa, kelopaknya dilengkapi, lalu kain dicelup sampai biru. Terakhir kain direbus, lilinnya luruh, dan bunga putihnya terlihat."
      langkah={[
        { judul: 'Gambar', teks: 'Polanya dari lilin.' },
        { judul: 'Cek dulu', teks: 'Kelopaknya kurang.' },
        { judul: 'Celup', teks: 'Kainnya jadi biru.' },
        { judul: 'Rebus', teks: 'Lilinnya luruh.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V372H0Z" />
      <path className="tanah" d="M0 372H680V420H0Z" />
      <path className="garis" d="M-4 56H684" />

      {/* Isi bak dan panci, di belakang kain */}
      <path className="surat aksen" d="M250 270a90 17 0 1 0 180 0a90 17 0 1 0-180 0" />
      <path className="surat benda" d="M486 270a84 16 0 1 0 168 0a84 16 0 1 0-168 0" />

      <g transform="translate(570 48)"><g className="g-kain"><g className="g-tangan"><g transform="rotate(90) scale(.880)"><JariJepit /></g></g></g></g>
      <g transform="translate(570 56)">
        <g className="g-kain">
          <path className="surat" d="M-74 0H74V156H-74Z" />
          <path className="surat aksen g-nila" d="M-74 0H74V156H-74Z" />
          {PUTAR.map((r) => <path key={r} className="latar" transform={`translate(0 80) rotate(${r})`} d={KELOPAK} />)}
          <g className="g-lilin">
            {PUTAR.map((r, i) => (
              <g key={r} transform={`translate(0 80) rotate(${r})`}>
                {i === 3 && <path className="surat putus kosong g-kurang" d={KELOPAK} />}
                <path className={`kertas g-kelopak-${i + 1}`} d={KELOPAK} />
              </g>
            ))}
          </g>
          <path className="surat kayu" d="M-62-10H-52V14H-62ZM52-10H62V14H52Z" />
        </g>
      </g>

      {/* Tiga agent: satu menggambar, satu mencelup, satu merebus */}
      <path className="surat kayu" d="M30 300H194V312H30ZM42 312H54V392H42ZM170 312H182V392H170Z" />
      <path className="kertas" d="M52 324H172V372H52ZM74 268H150L138 298H86Z" />
      <path className="kertas" d="M248 270Q340 306 432 270L418 392H262Z" />
      <path className="kertas" d="M484 270Q570 304 656 270V380Q656 392 644 392H496Q484 392 484 380ZM470 298H484V318H470ZM656 298H670V318H656Z" />
      <g transform="translate(112 356) scale(.780)"><Nama teks="gambar" /></g>
      <g transform="translate(340 352)"><Nama teks="celup" /></g>
      <g transform="translate(570 352)"><Nama teks="rebus" /></g>
      <path className="goresan g-uap" d="M508 250q-10-12 0-24t0-24M632 250q-10-12 0-24t0-24" />

      <g transform="translate(570 48)"><g className="g-kain"><g className="g-tangan"><g transform="rotate(90) scale(.880)"><Tangan pose="jepit" /></g></g></g></g>

      {/* Canting, ujungnya di `0 0` */}
      <g transform="translate(120 262)">
        <g className="g-canting">
          <path className="surat" d="M0 0Q2-12 12-14" />
          <path className="kertas gagang-canting" d="M26-24 84-82" />
          <path className="surat benda" d="M8-18Q8-32 24-32T40-18Q38-4 24-4T8-18Z" />
        </g>
      </g>
    </CeritaLepas>
  );
}
