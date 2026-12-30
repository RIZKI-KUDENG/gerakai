import { Ikon } from '../ikon';
import { CeritaLepas } from '../KerangkaCerita';
import { Kepala, Layang } from '../potongan';
import './edit-video-suara.css';

/** Tulisan "RT 5" masuk ke ponsel dan keluar sebagai gelombang yang patah-patah ke telinga pendengar. */
export default function EditVideoSuara() {
  return (
    <CeritaLepas
      kelas="es"
      tinggi={400}
      label="Tulisan RT 5 masuk ke ponsel dan suara buatan AI keluar patah-patah, sampai pendengarnya kaget. Tulisannya diganti menjadi tiga suku kata, er te lima, lalu suaranya keluar rapi dan pendengarnya tersenyum."
      langkah={[
        { judul: 'AI membaca', teks: 'Tulisannya RT 5.' },
        { judul: 'Kamu dengar', teks: 'Kok patah-patah?' },
        { judul: 'Tulis ulang', teks: 'Jadi: er te lima.' },
        { judul: 'Dengar lagi', teks: 'Nah, jelas.' },
      ]}
    >
      <g transform="translate(160 160)">
        <path className="benang g-benang" d="M0 0Q60-10 130-90" />
      </g>
      <g transform="translate(290 74) scale(.900)">
        <g className="g-layang">
          <Layang />
        </g>
      </g>
      <path
        className="surat benda"
        d="M44 126H140Q150 126 150 136V336Q150 346 140 346H44Q34 346 34 336V136Q34 126 44 126ZM80 142H104"
      />
      <g transform="translate(92 66)">
        <g className="g-kartu">
          <path className="surat" d="M-70-38H70V38H-70Z" />
          <g className="g-rt">
            <path
              className="ikon"
              d="M-48 18V-18H-38Q-26-18-26-8T-38 2H-48M-36 2-26 18M-16-18H12M-2-18V18M50-18H32V-2Q48-6 50 7 49 19 30 16"
            />
          </g>
          <g className="g-suku">
            <path
              className="ikon tipis"
              d="M-37 -16h14q0-8-7-8t-7 8 7 8h6M-17 -24v16m0-8q0-8 9-8M13 -31v17q0 6 6 6M8 -24h11M24 -16h14q0-8-7-8t-7 8 7 8h6M-30 0v25M-22 9v16m0-25v1M-14 9v16m0-9q0-7 6-7t6 7v9m0-9q0-7 6-7t6 7v9M30 9v16m0-8q0-8-6.5-8t-6.5 8 6.5 8 6.5-8"
            />
          </g>
        </g>
      </g>
      <g transform="translate(172 236)">
        <g className="g-patah">
          <path
            className="rute"
            d="M0 0 22-58 34 40 58-14 70 76 98-70 112 18 140-4 152 64 178-52 196 30 224-24 262 0"
          />
        </g>
      </g>
      <g transform="translate(172 236)">
        <g className="g-halus">
          <path
            className="rute"
            d="M0 0Q12 0 22-26T44-52 66-26 88 0 110-26 132-52 154-26 176 0 198-26 220-52 242-26 262 0"
          />
        </g>
      </g>
      <path className="latar" d="M42 160H142V322H42Z" />
      <g transform="translate(92 236) scale(1.900)">
        <Ikon nama="suara" kelas="ikon sedang" />
      </g>
      <path className="batas" d="M54 306H130" />
      <path className="kayu" d="M440 400V262Q440 226 480 226H680V400Z" />
      <path className="dinding" d="M456 400V266Q456 242 484 242H680V400Z" />
      <path className="baju" d="M700 400Q676 356 588 352T470 400Z" />
      <g transform="translate(572 380) scale(-1.550 1.550)">
        <g className="g-kepala">
          <Kepala />
          <path className="kabel" d="M-20-64Q-46-138 20-139" />
          <circle className="tinta" cx="-20" cy="-54" r="15" />
        </g>
      </g>
    </CeritaLepas>
  );
}
