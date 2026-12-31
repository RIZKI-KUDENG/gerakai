import type { GambarInteraktif } from '../../bab/tipe';
import { tulisan } from '../huruf';
import { Ikon } from '../ikon';
import { Muncul } from '../potongan';
import '../tokoh.css';

const BARIS = ['1', '2', '3', '4'] as const;

/** Pena kuning AI, ujung di `0 0`. */
export function PenaAI() {
  return (
    <>
      <path className="tinta" d="M0 0-8-22H8Z" />
      <path className="kertas" d="M-15-22H15V-134H-15Z" />
      <path className="surat benda" d="M-16-148H16V-134H-16Z" />
      <path className="ikon sedang" transform="translate(-13 -64) scale(.640)" d={tulisan('AI')} />
    </>
  );
}

/** Tiga syarat selesai: kabur berhenti terlalu cepat, sempurna berputar terus, terukur berhenti pas. */
export default function PilihSyarat({ aktif, label }: GambarInteraktif) {
  const ke = aktif.indexOf(true);
  return (
    <svg className="panggung kanvas interaktif ls" viewBox="0 0 680 430" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V370H0Z" />
      <path className="surat kayu" d="M-9 370H689V436H-9Z" />

      {/* Papan syarat selesai dari pembaca di kiri */}
      <path className="surat kayu" d="M106 238H122V362H148V370H80V362H106Z" />
      <path className="surat aksen" d="M32 78H196V242H32Z" />
      <g transform="translate(114 162)">
        <Muncul saat={ke === 0}>
          <path className="ikon putih" d="M-48-18Q-24-38 0-18T48-18" />
          <g transform="translate(0 28) scale(1.300)"><Ikon nama="tanya" kelas="ikon putih" /></g>
        </Muncul>
        <Muncul saat={ke === 1}>
          <path className="ikon putih" d="M28-8A28 28 0 1 1 8-28M4-40 18-28 4-16" />
          <g transform="translate(0 2) scale(.850)"><Ikon nama="tanya" kelas="ikon putih" /></g>
        </Muncul>
        <Muncul saat={ke === 2}>
          <path className="ikon putih" transform="translate(-38 22) scale(1.450)" d={tulisan('4')} />
          <g transform="translate(26 4) scale(1.400)"><Ikon nama="centang" kelas="ikon putih" /></g>
        </Muncul>
      </g>

      {/* Papan jalan daftar 4 nama */}
      <path className="surat kayu" d="M232 42H528V370H232Z" />
      <path className="surat" d="M250 56H510V354H250Z" />
      <path className="surat benda" d="M332 24H428V58H332Z" />

      {BARIS.map((no, i) => {
        const y = 104 + i * 68;
        const terisi = ke > 0 || i < 2;
        return (
          <g key={no} transform={`translate(268 ${y})`}>
            <path className="ikon sedang" transform="translate(0 12) scale(.700)" d={tulisan(no)} />
            <g transform="translate(46 0) scale(.820)"><Ikon nama="orang" /></g>
            <path className="surat putus kosong" d="M84-20H224V20H84Z" />
            <g transform="translate(154 0)">
              <Muncul saat={terisi}>
                <path className="kertas" d="M-70-20H70V20H-70Z" />
                <path className="ikon sedang" d="M-54 0H-22M-8 0H54" />
              </Muncul>
            </g>
            <g transform="translate(154 0)">
              <Muncul saat={ke === 1 && i < 3}>
                <path className="coret" d="M-58 11 56-11" />
              </Muncul>
            </g>
          </g>
        );
      })}

      {/* Lencana status di sudut papan jalan */}
      <g transform="translate(506 346)">
        <Muncul saat={ke === 0}>
          <path className="kertas" d="M-26-26H26V26H-26Z" />
          <Ikon nama="centang" />
        </Muncul>
        <Muncul saat={ke === 2}>
          <path className="surat aksen" d="M-26-26H26V26H-26Z" />
          <Ikon nama="centang" kelas="ikon putih" />
        </Muncul>
      </g>

      {/* Pena AI: berhenti terlalu cepat, masih membongkar ulang, atau parkir sesudah ke-4 baris lengkap */}
      <path className="surat benda" d="M582 326H626V370H582Z" />
      <g
        className="g-pena"
        style={{
          transform:
            ke === 1 ? 'translate(468px, 238px) rotate(18deg)' : 'translate(604px, 330px)',
        }}
      >
        <PenaAI />
      </g>
      <g transform="translate(574 176)">
        <Muncul saat={ke === 1}>
          <path className="kertas muda" d="M-36-36H36V36H-36Z" />
          <path className="ikon sedang" d="M20-5A20 20 0 1 1 5-20M2-29 13-20 2-11" />
        </Muncul>
      </g>
    </svg>
  );
}
