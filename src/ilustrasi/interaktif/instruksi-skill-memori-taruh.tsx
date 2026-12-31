import type { GambarInteraktif } from '../../bab/tipe';
import { lebarTulisan, tulisan } from '../huruf';
import { Ikon } from '../ikon';
import { Muncul } from '../potongan';
import '../tokoh.css';

const INSTRUKSI = 0;
const MEMORI = 2;

/** Papan, buku, dan kertas kuning: benda yang sama dengan ketiga adegan bab ini. */
const TEMPAT = [
  ['instruksi', <><path className="surat kayu" d="M96 134H112V158H96Z" /><path className="surat aksen" d="M0 0H208V138H0Z" /><path className="latar" d="M9 9H199V129H9Z" /></>],
  ['skill', <><path className="surat aksen" d="M0 0H200V146H0Z" /><path className="surat" d="M18 7H208V139H18Z" /></>],
  ['memori', <path className="kertas" d="M0 0H208V146H0Z" />],
] as const;

/** Keterangan milik pembaca, `0 0` di tengah. */
function Kartu() {
  return (
    <>
      <path className="surat aksen" d="M-92-26H92V26H-92Z" />
      <path className="ikon putih sedang" transform="translate(0 9) scale(.700)" d={tulisan('rekap kas', -lebarTulisan('rekap kas') / 2)} />
    </>
  );
}

/** Satu keterangan dipindah ke tiga tempat. Akibatnya terlihat di dua obrolan. */
export default function TaruhKeterangan({ aktif, label }: GambarInteraktif) {
  const di = aktif.indexOf(true);
  return (
    <svg className="panggung kanvas interaktif it" viewBox="0 0 680 510" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V510H0Z" />

      {TEMPAT.map(([nama, benda], i) => (
        <g key={nama} transform={`translate(${14 + i * 222} 14)`}>
          {benda}
          <path className="ikon sedang" transform="translate(105 50) scale(.800)" d={tulisan(nama, -lebarTulisan(nama) / 2)} />
        </g>
      ))}
      <g className="g-kartu" style={{ transform: `translate(${120 + di * 222}px, 104px)` }}><Kartu /></g>

      {['kas', 'resep'].map((nama, k) => (
        <g key={nama} transform={`translate(${14 + k * 333} 186)`}>
          <path className="surat benda" d="M0 16Q0 0 16 0H303Q319 0 319 16V330H0Z" />
          <path className="latar" d="M12 14H307V330H12Z" />
          <path className="surat" d="M164 24H295V70H164Z" />
          <path className="ikon sedang" transform="translate(229 56) scale(.860)" d={tulisan(nama, -lebarTulisan(nama) / 2)} />
          <path className="kertas" d="M24 142H270V330H24Z" />
        </g>
      ))}

      {/* Rekap kas: tiga baris, satu bisa bolong */}
      {[1, 2, 3].map((n) => (
        <g key={n} transform={`translate(56 ${324 + n * 48})`}>
          <path className="ikon" transform="scale(.860)" d={tulisan(String(n))} />
          <Muncul saat={n !== 2 || di !== MEMORI}><path className="ikon" d="M44-14H204" /></Muncul>
        </g>
      ))}
      <g transform="translate(180 406)"><Muncul saat={di === MEMORI}><path className="surat putus kosong" d="M-80-18H80V18H-80Z" /></Muncul></g>

      {/* Resep sayur */}
      <g transform="translate(494 422) scale(3)"><Ikon nama="mangkuk" kelas="ikon tipis" /></g>

      {/* Yang ikut dibaca: utuh, atau tinggal sobekan ringkasannya */}
      <g transform="translate(130 292)"><Muncul saat={di !== MEMORI}><Kartu /></Muncul></g>
      <g transform="translate(94 292)">
        <Muncul saat={di === MEMORI}>
          <path className="surat aksen" d="M-60-26H50L40-13 52 0 40 13 50 26H-60Z" />
          <path className="ikon putih sedang" transform="translate(-6 9) scale(.700)" d={tulisan('rekap', -lebarTulisan('rekap') / 2)} />
        </Muncul>
      </g>
      <g transform="translate(494 422) rotate(-8) scale(1.200)"><Muncul saat={di === INSTRUKSI}><Kartu /></Muncul></g>
    </svg>
  );
}
