import { CeritaLepas } from '../KerangkaCerita';
import { tulisan } from '../huruf';
import { JariJepit, Kepala, Tangan } from '../potongan';
import './rag.css';

/** Yang dicari di buku: kode E3 dan artinya. AI yang belum membaca bukunya menebak pintunya. */
export default function AdeganRag() {
  return (
    <CeritaLepas
      kelas="rg"
      tinggi={440}
      label="Mesin cuci berhenti dan menampilkan E3. AI menebak pintunya, pintunya ditekan, tetapi E3 tetap menyala. Lalu halaman E3 di buku petunjuk ditemukan: saringannya kotor. Saringannya dikeluarkan dan mesinnya jalan lagi."
      langkah={[
        { judul: 'Tanya', teks: 'E3 itu apa?' },
        { judul: 'AI menebak', teks: 'Pintunya, mungkin.' },
        { judul: 'Cari di buku', teks: 'Ini halaman E3.' },
        { judul: 'Ikuti', teks: 'Saringannya kotor.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V404H0Z" />
      <path className="tanah" d="M0 404H680V440H0Z" />

      {/* Mesin cuci */}
      <path className="surat benda" d="M430 66H654V404H430Z" />
      <path className="surat benda" d="M430 66H654V136H430Z" />
      <path className="surat" d="M542 78H640V124H542Z" />
      <path className="tinta" d="M452 101a10 10 0 1 0 20 0a10 10 0 1 0-20 0M488 101a10 10 0 1 0 20 0a10 10 0 1 0-20 0" />
      <path className="ikon g-beres" d="M576 101 586 111 606 88" />
      <g transform="translate(591 101)">
        <g className="g-kode"><path className="ikon" transform="translate(-23 16) scale(.900)" d={tulisan('E3')} /></g>
      </g>
      <path className="surat" d="M464 232a78 78 0 1 0 156 0a78 78 0 1 0-156 0" />
      <path className="surat benda" d="M484 232a58 58 0 1 0 116 0a58 58 0 1 0-116 0" />
      <g transform="translate(542 232)">
        <path className="baju g-cucian" d="M-46 22Q-30-4-8 14 10-8 26 10 40 0 48 20 28 50 0 50-30 50-46 22Z" />
      </g>

      {/* Lubang saringan: penutupnya rebah ke lantai */}
      <path className="surat siluet" d="M566 340H632V386H566Z" />
      <g transform="translate(599 386)">
        <path className="surat benda g-tutup" d="M-33-46H33V0H-33Z" />
      </g>

      {/* Pertanyaan pembaca, lalu tebakan AI: pintunya */}
      <g transform="translate(290 176)">
        <g className="g-tanya">
          <path className="surat" d="M-84-56H84V56H-84Z" />
          <path className="ikon" transform="translate(-60 19) scale(1.100)" d={tulisan('E3')} />
          <path className="ikon" transform="translate(44 -4) scale(1.200)" d="M-10-8q0-11 10-11t10 11-10 13m0 13v.5" />
        </g>
      </g>
      <g transform="translate(290 100)">
        <g className="g-tebak">
          <path className="kertas" d="M-64-60H64V60H-64Z" />
          <path className="ikon" d="M-36-34H36V38H-36ZM-20 2a20 20 0 1 0 40 0a20 20 0 1 0-40 0" />
        </g>
      </g>
      <g transform="translate(384 44)"><path className="coret g-coret" d="M-14-14 14 14M14-14-14 14" /></g>

      <path className="baju" d="M-6 404V352Q0 312 46 306H118Q164 312 168 352V404Z" />
      <g transform="translate(78 318) scale(1.250)"><g className="g-kepala"><Kepala /></g></g>

      {/* Buku petunjuk; AI menandai halaman yang cocok dengan kuning */}
      <g transform="translate(292 300)">
        <g className="g-buku">
          <path className="kertas g-tab" d="M58-96H92V-54L75-66 58-54Z" />
          <path className="surat" d="M0-78Q-54-98-108-80V84Q-54 66 0 86 54 66 108 84V-80Q54-98 0-78ZM0-78V86" />
          <path className="garis-tipis" d="M-90-52H-20M-90-32H-32M-90 2H-20M-90 22H-40M-90 42H-26" />
          <path className="surat aksen" d="M14-68H96V70H14Z" />
          <path className="ikon putih" transform="translate(33 -18) scale(.950)" d={tulisan('E3')} />
          <path className="ikon putih sedang" transform="translate(55 30) scale(1.500)" d="M-14-14H14V-6L8 16H-8L-14-6ZM-14-6H14M-5 0-3 10M5 0 3 10" />
        </g>
      </g>

      <g transform="translate(470 250)">
        <g className="g-dorong"><g transform="rotate(-24)"><Tangan pose="genggam" /></g></g>
      </g>

      {/* Saringan kotor, ditarik keluar dari lubangnya */}
      <g transform="translate(496 372)">
        <g className="g-tangan"><g transform="rotate(-84) scale(.900)"><JariJepit /></g></g>
      </g>
      <g transform="translate(496 322)">
        <g className="g-saringan">
          <g transform="scale(1.700)">
            <path className="surat" d="M-22-26H22V-12L14 28H-14L-22-12ZM-22-12H22" />
            <path className="kayu" d="M-16-8Q-6-18 2-8 12-16 16-6 12 8 4 4-8 12-16-8Z" />
          </g>
        </g>
      </g>
      <g transform="translate(496 372)">
        <g className="g-tangan"><g transform="rotate(-84) scale(.900)"><Tangan pose="jepit" /></g></g>
      </g>
    </CeritaLepas>
  );
}
