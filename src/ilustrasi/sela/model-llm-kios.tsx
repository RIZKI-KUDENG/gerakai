import { Label, type Ukuran } from '../adegan/model-llm';
import { CeritaLepas } from '../KerangkaCerita';
import { Ikon } from '../ikon';
import { Tangan } from '../potongan';
import './model-llm-kios.css';

/** Mesin tempel berskala `s`; penjepitnya di `0 0`, baling-balingnya di kiri bawah. */
function Mesin({ ukuran, s }: { ukuran: Ukuran; s: number }) {
  return (
    <>
      <g transform={`scale(${s})`}>
        <path className="tinta" d="M-26 54c-16-4-16-28-4-30 8 8 8 22 4 30 4 8 4 22-4 30-12-2-12-26 4-30Z" />
        <path className="kertas muda" d="M-11-14H13V44Q26 46 26 54T12 64L4 80H-4V64H-24V44H-11Z" />
        <path className="surat benda" d="M4-14H24V18H4Z" />
        <path className="kertas" d="M-32-14V-40Q-32-78 4-78H16Q34-78 34-60V-14Z" />
        <path className="bangku" d="M36-38H56M-32-22H34" />
      </g>
      <g transform={`translate(${54 * s} ${-38 * s}) scale(.850)`}>
        <Label ukuran={ukuran} />
      </g>
    </>
  );
}

/** Ikan menggantung, ekornya di `0 0`. */
function Ikan() {
  return (
    <>
      <path className="kertas" d="M0 14C28 30 26 74 0 94-26 74-28 30 0 14ZM0 18-17-6Q0 2 17-6Z" />
      <path className="goresan" d="M0 28V52M-9 34V46M9 34V46M5 74v.1M5 74h.1" />
    </>
  );
}

/** Rak mesin tempel: satu dipilih, dipasang di perahu berjaring, lalu melaut sendiri. */
export default function SelaModelLlmKios() {
  return (
    <CeritaLepas
      kelas="mk"
      tinggi={420}
      label="Rak bertulisan LLM memajang tiga mesin tempel perahu berlabel S, M, dan L. Pembaca memilih satu, yang M: itulah modelnya. Setelah dipasang di perahu yang membawa jaring, perahunya melaut sendiri dan pulang membawa ikan, lalu pembaca mengecek ikannya."
      langkah={[
        { judul: 'LLM', teks: 'Jenis mesinnya.' },
        { judul: 'Model', teks: 'Pilih satu mesin.' },
        { judul: 'Agent', teks: 'Melaut sendiri.' },
        { judul: 'Cek', teks: 'Ikannya sesuai?' },
      ]}
    >
      <path className="dinding" d="M0 0H680V262H0Z" />
      <path className="benda" d="M0 262H680V420H0Z" />
      <path className="surat kayu" d="M20 284H42V430H20ZM270 284H292V430H270ZM-9 262H322V286H-9Z" />

      <path className="bangku" d="M16 14V262M312 14V262M4 14H324M16 150H312M40 14V28M112 14V28" />
      <g transform="translate(76 28)">
        <g className="g-papan">
          <path className="surat" d="M-60 0H60V56H-60Z" />
          <path className="ikon" d="M-40 12V44H-22M-10 12V44H8M20 44V12L31 29 42 12V44" />
        </g>
      </g>
      <g transform="translate(50 150)">
        <g className="g-rak-1"><Mesin ukuran="S" s={0.6} /></g>
      </g>
      <path className="goresan putus g-bekas" d="M112 138V118Q112 88 141 88H151Q165 88 165 102V138" />
      <g transform="translate(232 150)">
        <g className="g-rak-3"><Mesin ukuran="L" s={1.05} /></g>
      </g>

      {/* Ikan yang dicek: ikut perahu, lalu diangkat tangan */}
      <g transform="translate(410 118)">
        <g className="g-ikan">
          <g className="g-ada"><Ikan /></g>
        </g>
      </g>
      <g transform="translate(372 268)">
        <g className="g-perahu">
          <path className="bangku" d="M70 10 114-108" />
          <path className="surat" d="M112-108Q114-24 160-20 206-24 208-108ZM112-108a48 13 0 1 0 96 0a48 13 0 1 0-96 0" />
          <path className="goresan" d="M130-98Q134-42 152-21M190-98Q186-42 168-21M160-95V-20M114-78Q160-58 206-78M122-52Q160-34 198-52" />
          <g className="g-ada">
            <g transform="translate(92 -8) rotate(-84)"><Ikan /></g>
            <g transform="translate(212 -20) rotate(80)"><Ikan /></g>
          </g>
          <g className="g-mesin"><Mesin ukuran="M" s={0.8} /></g>
          <path className="surat kayu" d="M0 0H206Q262-6 292-34 280 44 232 60H14Z" />
        </g>
      </g>
      <path className="benda" d="M322 316H680V420H322Z" />
      <path className="ikon putih" d="M350 346q14-10 28 0t28 0 28 0M520 334q14-10 28 0t28 0 28 0M440 388q14-10 28 0t28 0 28 0M80 340q14-10 28 0t28 0M160 392q14-10 28 0t28 0" />

      <g transform="translate(352 168) scale(1.700)">
        <g className="g-centang"><Ikon nama="centang" kelas="ikon sedang" /></g>
      </g>
      <g transform="translate(410 118)">
        <g className="g-tangan">
          <g transform="rotate(140) scale(.800 -.800)">
            <Tangan pose="genggam" />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
