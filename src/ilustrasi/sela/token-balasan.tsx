import { tulisan } from '../huruf';
import { CeritaLepas } from '../KerangkaCerita';
import { JariJepit, Tangan } from '../potongan';
import './token-balasan.css';

/** Mobil boks menghadap kanan, `0 0` di jalan, tepat di bawah tengahnya. Boksnya berisi tulisan. */
function Mobil({ ai }: { ai?: boolean }) {
  return (
    <>
      <path className={ai ? 'kertas' : 'surat aksen'} d="M-54-68H20V-12H-54ZM20-52H40L54-34V-12H20Z" />
      <path className={ai ? 'ikon' : 'ikon putih'} d="M-42-52H8M-42-34H-14" />
      <path className="latar" d="M28-45H37L46-33H28Z" />
      <path className="tinta" d="M-42-10a11 11 0 1 0 22 0a11 11 0 1 0-22 0M20-10a11 11 0 1 0 22 0a11 11 0 1 0-22 0" />
    </>
  );
}

const BEKAS = 'h42v30h-42Z';
const UANG = BEKAS + 'm14 15a7 7 0 1 0 14 0a7 7 0 1 0-14 0m-6 0h.1m26 0h.1';
/** Letak lembar uang: satu baris per perjalanan. */
const letak = (i: number) => `M${207 + (i % 5) * 56} ${28 + Math.floor(i / 5) * 46}`;

/** Gerbang tol: selembar uang hilang tiap ada mobil lewat, pergi maupun pulang. */
export default function SelaTokenBalasan() {
  return (
    <CeritaLepas
      kelas="tb"
      tinggi={420}
      detik={11}
      label="Satu mobil berisi tulisan pembaca lewat gerbang tol, dan selembar uang di papan saldonya hilang. Balasannya pulang sebagai empat mobil kuning, dan tiap mobil juga memakan selembar. Lalu pembaca memasang angka 1 di mobil berikutnya. Yang pulang cuma satu mobil, jadi saldonya masih sisa tiga lembar."
      langkah={[
        { judul: 'Kirim', teks: '1 mobil, bayar 1.' },
        { judul: 'AI membalas', teks: '4 mobil, bayar 4.' },
        { judul: 'Periksa', teks: 'Satu baris habis.' },
        { judul: 'Batasi', teks: 'Pulangnya satu saja.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V236H0Z" />
      <path className="benda" d="M0 236H680V420H0Z" />
      <path className="ikon putih jalur" d="M-10 326H700" />
      <path className="surat kayu" d="M292 118H388V250H292Z" />
      <path className="ikon" d={tulisan('TOL')} transform="translate(300 172) scale(.860)" />
      <path className="surat" d="M306 188H374V232H306Z" />
      <g transform="translate(340 66)">
        <g className="g-layar">
          <g transform="translate(-340 -66)">
            <path className="surat" d="M190 14H490V118H190Z" />
            <path className="goresan putus" d={Array.from({ length: 10 }, (_, i) => letak(i) + BEKAS).join('')} />
            <path className="lembar" d={[7, 8, 9].map((i) => letak(i) + UANG).join('')} />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <path key={i} className={`lembar g-lembar-${i + 1}`} d={letak(i) + UANG} />
            ))}
          </g>
        </g>
      </g>

      {/* Jalur jauh: berangkat */}
      <g transform="translate(0 312)">
        <g className="g-pergi-1"><Mobil /></g>
      </g>
      <g transform="translate(84 220)">
        <g className="g-tangan">
          <g transform="rotate(38) scale(.700)">
            <JariJepit />
          </g>
        </g>
      </g>
      <g transform="translate(0 312)">
        <g className="g-pergi-2">
          <Mobil />
          <g transform="translate(-22 -92)">
            <g className="g-angka">
              <path className="surat aksen" d="M-24-24H24V24H-24Z" />
              <path className="ikon putih" d={tulisan('1', -6)} transform="translate(0 17)" />
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(84 220)">
        <g className="g-tangan">
          <g transform="rotate(38) scale(.700)">
            <Tangan pose="jepit" />
          </g>
        </g>
      </g>

      {/* Palang melintang di kedua jalur; pangkalnya di gardu */}
      <g transform="translate(404 240)">
        <g className="g-palang">
          <path className="surat" d="M-8 0H8V164H-8Z" />
          <path className="tinta" d="M-8 24H8V56H-8ZM-8 88H8V120H-8Z" />
        </g>
      </g>
      <path className="surat benda" d="M388 222H420V250H388Z" />

      {/* Jalur dekat: pulang */}
      <g transform="translate(0 404)">
        {[1, 2, 3, 4, 5].map((i) => (
          <g key={i} className={`g-pulang-${i}`}>
            <g transform="scale(-1 1)"><Mobil ai /></g>
          </g>
        ))}
      </g>
    </CeritaLepas>
  );
}
