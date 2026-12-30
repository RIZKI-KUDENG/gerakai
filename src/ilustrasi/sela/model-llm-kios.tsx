import { CeritaLepas } from '../KerangkaCerita';
import { LayangLabel } from '../adegan/model-llm';
import { Ikon } from '../ikon';
import { Tangan } from '../potongan';
import './model-llm-kios.css';

/** Satu lengkung tepi terpal, dari kanan ke kiri. */
const LENGKUNG = 'a26.700 20 0 0 1-53.400 0';

/** Kios LLM: satu layang-layang dipilih, diberi alat, lalu mencari sendiri. */
export default function SelaModelLlmKios() {
  return (
    <CeritaLepas
      kelas="mk"
      tinggi={420}
      label="Kios bertulisan LLM menggantung layang-layang berlabel S, M, dan L. Pembaca mengambil yang M: itulah modelnya. Setelah diberi kaca pembesar, ia mencari sendiri di papan pengumuman, pulang membawa catatan, lalu pembaca mengeceknya."
      langkah={[
        { judul: 'LLM', teks: 'Ini jenisnya.' },
        { judul: 'Model', teks: 'Pilih satu.' },
        { judul: 'Agent', teks: 'Diberi alat.' },
        { judul: 'Baca', teks: 'Cek catatannya.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V384H0Z" />
      <path className="kayu" d="M0 384H680V420H0Z" />

      {/* Papan pengumuman RT */}
      <path className="surat kayu" d="M588 262H606V384H588ZM526 126H668V266H526Z" />
      <path className="surat" d="M538 140H592V190H538ZM538 202H592V252H538ZM606 146H656V212H606Z" />
      <path className="ikon tipis" d="M548 156H582M548 172H570M548 218H582M548 234H574M616 164H646M616 180H646M616 196H634" />

      <path className="bangku" d="M30 60V384M374 60V384M30 150H374" />
      <g className="g-papan">
        <path className="surat" d="M137 82H267V138H137Z" />
        <path className="ikon" d="M159 94V126H177M193 94V126H211M225 126V94L237 112 249 94V126" />
      </g>
      <path className="surat" d={`M38 14H364L388 56${LENGKUNG.repeat(7)}Z`} />
      <path
        className="surat kayu"
        d={`M271 14H317L334.600 56${LENGKUNG}ZM178 14H224L227.800 56${LENGKUNG}ZM84 14H131L121 56${LENGKUNG}Z`}
      />
      <path className="benang" d="M74 150v28M170 150v20M286 150v10" />
      <g transform="translate(74 210)">
        <g className="g-ayun-1">
          <LayangLabel ukuran="S" s={0.55} />
        </g>
      </g>
      <g transform="translate(286 222)">
        <g className="g-ayun-3">
          <LayangLabel ukuran="L" s={1.1} />
        </g>
      </g>

      {/* Benang dan layang-layang M berputar di tangan; jaraknya diatur panjang benang */}
      <g transform="translate(474 384)">
        <g className="g-arah">
          <path className="benang g-benang" d="M0 0H100" />
          <g className="g-jarak">
            <g className="g-ayun-2">
              <LayangLabel ukuran="M" s={0.8} />
              <g className="g-alat">
                <path className="benang" d="M-38-8v24" />
                <g transform="translate(-34 32) scale(1.300)">
                  <Ikon nama="cari" />
                </g>
              </g>
            </g>
            <g transform="translate(16 136)">
              <g className="g-catatan">
                <path className="kertas muda" d="M-42-28H42V28H-42Z" />
                <path className="ikon" d="M-28-10H20M-28 8H-2" />
                <g transform="translate(24 12)">
                  <g className="g-cek">
                    <Ikon nama="centang" />
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(474 384)">
        <g className="g-tangan">
          <g transform="translate(5 -8) rotate(-52) scale(.800)">
            <Tangan pose="genggam" lengan={10} />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
