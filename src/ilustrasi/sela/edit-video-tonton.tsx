import { Ikon } from '../ikon';
import { CeritaLepas } from '../KerangkaCerita';
import { JariJepit, Layang, Tangan } from '../potongan';
import './edit-video-tonton.css';

/** Di ponsel, bilah dan tombol aplikasi masuk dan menutup tulisan di bagian bawah video. */
export default function EditVideoTonton() {
  return (
    <CeritaLepas
      kelas="et"
      tinggi={420}
      detik={8}
      label="Sebuah tangan memegang ponsel yang memutar video soto. Tombol aplikasi muncul dan menutup tulisan di bagian bawah. Layang-layang menarik tulisan itu ke atas sampai terbaca, lalu video dilanjutkan."
      langkah={[
        { judul: 'Tonton di ponsel', teks: 'Seperti penonton.' },
        { judul: 'Tertutup', teks: 'Teksnya kena tombol.' },
        { judul: 'Revisi', teks: 'Naikkan sedikit.' },
      ]}
    >
      <g transform="translate(442 300)">
        <g className="g-jari">
          <g transform="scale(-.950 .950) rotate(-24)">
            <JariJepit />
          </g>
        </g>
      </g>
      <g className="g-ponsel">
        <path
          className="surat benda"
          d="M254 10H426Q444 10 444 28V392Q444 410 426 410H254Q236 410 236 392V28Q236 10 254 10Z"
        />
        <path className="dinding" d="M238 40H442V384H238Z" />
        <path className="kayu" d="M238 232H442V384H238Z" />
        <g transform="translate(340 170)">
          <g className="g-soto">
            <g transform="scale(3.200)">
              <Ikon nama="mangkuk" kelas="ikon tipis" />
            </g>
          </g>
        </g>
        <g transform="translate(340 264)">
          <g className="g-teks">
            <path className="kertas" d="M-88-24H60V24H-88Z" />
            <path className="ikon" d="M-72-7H44M-72 9H10" />
          </g>
        </g>
        <g transform="translate(340 384)">
          <g className="g-tombol">
            <path className="surat" d="M-104-60H104V0H-104Z" />
            <path
              className="tanah"
              d="M-90-30a16 16 0 1 0 32 0a16 16 0 1 0-32 0M-46-40H60V-32H-46ZM-46-24H20V-16H-46Z"
            />
          </g>
        </g>
        <g transform="translate(419 200)">
          <g className="g-bulat">
            <path
              className="surat"
              d="M-15-46a15 15 0 1 0 30 0a15 15 0 1 0-30 0M-15 0a15 15 0 1 0 30 0a15 15 0 1 0-30 0M-15 46a15 15 0 1 0 30 0a15 15 0 1 0-30 0"
            />
          </g>
        </g>
        <path className="benang" d="M252 396H428" />
        <g transform="translate(252 396)">
          <g className="g-putar">
            <path className="batas" d="M0 0H176" />
          </g>
        </g>
      </g>
      <g transform="translate(252 264)">
        <g className="g-tarik">
          <path className="benang g-benang" d="M0 0Q-90 10-156-168" />
        </g>
      </g>
      <g transform="translate(96 96)">
        <g className="g-layang">
          <Layang />
        </g>
      </g>
      <g transform="translate(442 300)">
        <g className="g-tangan">
          <g transform="scale(-.950 .950) rotate(-24)">
            <Tangan pose="jepit" lengan={-12} />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
