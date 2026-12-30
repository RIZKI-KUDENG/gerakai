import { Ikon } from '../ikon';
import { CeritaLepas } from '../KerangkaCerita';
import { Layang, Tangan } from '../potongan';
import './hubungkan-aplikasi-kail.css';

/** Dari sebuah pesan keluar kail pancing. Kail itu menyangkut layang-layang dan menyeretnya, bersama daftar nomor anggota, ke arah pengirim. */
export default function HubungkanAplikasiKail() {
  return (
    <CeritaLepas
      kelas="hi"
      tinggi={420}
      label="Sebuah pesan asing mengeluarkan kail yang menyangkut layang-layang dan menyeretnya bersama daftar nomor anggota. Palang jatuh, dan daftar itu tertahan di sisinya. Tangan yang memegang benang menarik layang-layang kembali, dan pesan asing itu dicoret."
      langkah={[
        { judul: 'Pesan asing', teks: 'Ada suruhan nyelip.' },
        { judul: 'AI terkecoh', teks: 'Nomornya dibawa.' },
        { judul: 'Tertahan', teks: 'Belum kamu setujui.' },
        { judul: 'Tolak', teks: 'Nomornya aman.' },
      ]}
    >
      <path className="dinding" d="M0 150H400V382H0Z" />
      <path className="kayu" d="M0 128 40 84H360L416 128V150H0ZM300 236H372V382H300Z" />
      <path className="benda" d="M150 206H250V290H150Z" />
      <path className="tanah" d="M0 382H680V392H0Z" />
      <g transform="translate(596 130)">
        <g className="g-asing">
          <path className="tanah" d="M-66-52H66V52H34L48 74 10 52H-66Z" />
          <path className="ikon" d="M-46-28H20M-46-10H-4" />
          <path className="ikon" d="M40-34V8q0 14-13 14t-13-13l8 6" />
          <g transform="translate(-20 24)">
            <g className="g-tolak">
              <path className="coret" d="M-40-70 70 30M70-70-40 30" />
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(54 330)">
        <g className="g-tali">
          <path className="benang g-benang" d="M0 0Q90-70 176-220" />
        </g>
      </g>
      <g transform="translate(230 110)">
        <g className="g-layang">
          <Layang />
          <g transform="translate(0 120)">
            <g className="g-daftar">
              <path className="benang" d="M0-56V-40" />
              <path className="kertas muda" d="M-46-40H46V52H-46Z" />
              <g transform="translate(-24-14) scale(.700)">
                <Ikon nama="orang" />
              </g>
              <g transform="translate(-24 24) scale(.700)">
                <Ikon nama="orang" />
              </g>
              <path className="ikon" d="M-4-14H32M-4 24H32" />
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(560 170)">
        <g className="g-pancing">
          <path className="benang" d="M0 0Q-150-90-300-56" />
          <path className="ikon" d="M-300-60V-34q0 12-11 12t-11-11l7 5" />
        </g>
      </g>
      {/* Palang jatuh di antara dua tiang, jadi sisinya benar-benar menghalangi */}
      <g className="g-portal">
        <path className="surat aksen" d="M482 40H514V380H482Z" />
        <path
          className="ikon putih"
          d="M491 88 505 74M491 158 505 144M491 228 505 214M491 298 505 284M491 368 505 354"
        />
      </g>
      <path className="bangku" d="M480 0V382M516 0V382" />
      <g transform="translate(54 330)">
        <g className="g-tangan">
          <path className="benang" d="M-6 0Q-34 10-40 44" />
          <g transform="translate(8 -4) rotate(-60) scale(.900)">
            <Tangan pose="genggam" lengan={24} />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
