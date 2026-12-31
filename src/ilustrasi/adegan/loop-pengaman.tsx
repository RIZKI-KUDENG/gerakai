import { CeritaLepas } from '../KerangkaCerita';
import { tulisan } from '../huruf';
import { Ikon } from '../ikon';
import { JariJepit, Kepala, Tangan } from '../potongan';
import './loop-pengaman.css';

/** Pembaca menaruh batas sekali; kunci inggris AI memutar pipa, mengecek bak, dan mengulang sendiri sampai pas. */
export default function AdeganLoopPengaman() {
  return (
    <CeritaLepas
      kelas="lp"
      tinggi={440}
      label="Pembaca menempel garis batas pada bak bening, lalu diam menonton. Kunci inggris kuning AI mencoba tiga kali: bocor di tengah, meleset di tepi bak, lalu pas mengisi bak sampai garis batas."
      langkah={[
        { judul: 'Pasang garis', teks: 'Cukup sekali di awal.' },
        { judul: 'Coba 1, bocor', teks: 'AI cek: bak kosong.' },
        { judul: 'Coba 2, meleset', teks: 'AI putar siku lagi.' },
        { judul: 'Coba 3, pas', teks: 'Garis tercapai, diam.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V396H0Z" />
      <path className="tanah" d="M0 396H680V440H0Z" />

      <path className="baju" d="M14 396V344Q20 304 62 298H120Q166 304 172 344V396Z" />
      <g transform="translate(88 310) scale(1.220)">
        <g className="g-kepala"><Kepala /></g>
      </g>

      {(['1', '2', '3'] as const).map((no, i) => (
        <g key={no} transform={`translate(${310 + i * 96} 44)`}>
          <g className={`g-log-${no}`}>
            <path className={i < 2 ? 'kertas muda' : 'kertas'} d="M-40-26H40V26H-40Z" />
            <path className="ikon sedang" transform="translate(-28 12) scale(.700)" d={tulisan(no)} />
            <g transform="translate(14 0) scale(.720)">
              {i < 2 ? (
                <Ikon nama="silang" />
              ) : (
                <>
                  <path className="surat aksen" d="M-22-22H22V22H-22Z" />
                  <Ikon nama="centang" kelas="ikon putih" />
                </>
              )}
            </g>
          </g>
        </g>
      ))}

      <path className="surat kayu" d="M652 90H686V170H652Z" />
      <path className="surat benda" d="M498 118H652V142H498ZM600 98H616V118H600ZM222 234H378V246H222Z" />
      <path className="bangku" d="M584 96H632" />

      <g transform="translate(480 130)">
        <g className="g-pipa-1">
          <path className="surat benda" d="M-148-12H-18V12H-148ZM-18-18H18V18H-18Z" />
        </g>
      </g>
      <g transform="translate(324 130)">
        <g className="g-siku-2">
          <path className="surat benda" d="M0-12H-18Q-34-12-34 4V56H-10V12H0ZM0-18H18V18H0Z" />
        </g>
      </g>

      <path className="ikon sedang g-bocor-1" d="M474 160V182M490 172V194M468 202V226M486 214V238" />
      <path className="ikon sedang g-bocor-2" d="M388 192 396 216M402 206 410 230M394 234 402 260" />
      <path className="ikon sedang g-curah" d="M294 196V220M306 210V234M294 236V262M306 250V276" />

      <path className="latar" d="M230 244H370V396H230Z" />
      <g transform="translate(300 396)">
        <g className="g-isi"><path className="benda" d="M-70 0V-110H70V0Z" /></g>
      </g>
      <path className="surat kosong" d="M230 244H370V396H230Z" />

      <g transform="translate(176 286)">
        <g className="g-tangan"><g transform="rotate(-12) scale(.880)"><JariJepit /></g></g>
      </g>
      <g transform="translate(230 286)">
        <g className="g-patokan">
          <path className="batas" d="M0 0H140" />
          <path className="surat aksen" d="M-54-22H0V22H-54Z" />
          <g transform="translate(-27 0) scale(.820)"><Ikon nama="centang" kelas="ikon putih" /></g>
        </g>
      </g>
      <g transform="translate(176 286)">
        <g className="g-tangan"><g transform="rotate(-12) scale(.880)"><Tangan pose="jepit" /></g></g>
      </g>

      <g transform="translate(466 218)">
        <g className="g-kunci">
          <path className="kertas" d="M8-16H132a16 16 0 0 1 0 32H8ZM-24-26A28 28 0 1 1-24 26L-6 13H10V-13H-6Z" />
          <path className="goresan" d="M22-16V16" />
          <path className="ikon sedang" transform="translate(54 11) scale(.660)" d={tulisan('AI')} />
        </g>
      </g>
    </CeritaLepas>
  );
}
