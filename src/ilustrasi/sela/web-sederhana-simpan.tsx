import { CeritaLepas } from '../KerangkaCerita';
import { Ikon } from '../ikon';
import { Layang, Tangan } from '../potongan';
import './web-sederhana-simpan.css';

/** Kios fotokopi: file .txt keluar sebagai kode, dibalik menjadi .html lalu keluar sebagai halaman. */
export default function SelaSimpan() {
  return (
    <CeritaLepas
      kelas="sw"
      tinggi={420}
      detik={11}
      label="File kode berakhiran txt masuk ke browser yang digambarkan seperti mesin fotokopi, dan keluar sebagai lembar penuh kode. Sebuah tangan membalik labelnya menjadi html. File yang sama masuk lagi dan keluar sebagai halaman undangan."
      langkah={[
        { judul: 'Simpan', teks: 'Eh, jadi .txt.' },
        { judul: 'Buka', teks: 'Kok kode semua?' },
        { judul: 'Betulkan', teks: 'Akhirannya .html.' },
        { judul: 'Buka lagi', teks: 'Nah, undangannya.' },
      ]}
    >
      <path className="dinding" d="M40 0H664V376H40Z" />
      <g transform="translate(570 74)">
        <path className="benang g-benang" d="M0 0Q-90 60-184-10" />
      </g>
      <g transform="translate(570 74) scale(.850)">
        <g className="g-layang">
          <Layang />
        </g>
      </g>
      <path className="kayu" d="M20 366H680V384H20ZM60 384H80V420H60ZM620 384H640V420H620Z" />
      <g transform="translate(556 282)">
        <g className="g-kode">
          <path className="kertas muda" d="M-66-80H66V80H-66Z" />
          <path className="ikon" d="M-38-56-50-46-38-36M-26-46H10M22-56 34-46 22-36M-38-10-50 0-38 10M-26 0H34M46-10 58 0 46 10M-38 36-50 46-38 56M-26 46H-4M8 36 20 46 8 56" />
        </g>
      </g>
      <g transform="translate(556 282)">
        <g className="g-halaman">
          <path className="kertas" d="M-66-80H66V80H-66Z" />
          <path className="ikon" d="M-46-56H46M-28-38H28M-46 26H-8M-46 6H6" />
          <g transform="translate(34 8)">
            <Ikon nama="jam" />
          </g>
          <path className="tombol" d="M-40 46H40V68H-40Z" />
        </g>
      </g>
      <g className="g-file">
        <path className="kertas" d="M292 36H366L388 58V148H292Z" />
        <path className="ikon" d="M322 74 310 86 322 98M358 74 370 86 358 98M348 68 332 104" />
        <g transform="translate(240 104)">
          <g className="g-label">
            <path className="surat aksen" d="M-52-24H56V24H-52Z" />
            <g className="g-txt">
              <path className="surat" d="M-52-24H56V24H-52Z" />
              <path className="ikon" d="M-32 13h.5M-14-15V8Q-14 13-8 13M-21-6H-7M4-6 20 13M20-6 4 13M34-15V8Q34 13 40 13M27-6H41" />
            </g>
            <g className="g-html">
              <path className="ikon putih" d="M-42 13h.5M-32-16V13M-32 2Q-20-12-20 2V13M-8-15V8Q-8 13-2 13M-14-6H0M10-7V13M10 0Q20-14 20 0V13M20 0Q30-14 30 0V13M42-16V13" />
            </g>
          </g>
        </g>
      </g>
      <path className="surat benda" d="M170 208Q170 198 180 198H444Q454 198 454 208V364H170ZM170 244H454M276 214H404V226H276Z" />
      <path className="surat" d="M196 264H372V342H196Z" />
      <path className="garis" d="M196 280H372M206 272h.1M216 272h.1M398 284H432M398 304H432M398 324H418" />
      <g transform="translate(166 108)">
        <g className="g-tangan">
          <g transform="rotate(-6) scale(.900)">
            <Tangan pose="jepit" lengan={14} />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
