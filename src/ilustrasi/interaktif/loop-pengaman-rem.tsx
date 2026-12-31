import type { GambarInteraktif } from '../../bab/tipe';
import { lebarTulisan, tulisan } from '../huruf';
import { Ikon } from '../ikon';
import { Muncul, Tangan } from '../potongan';
import { PenaAI } from './loop-pengaman-syarat';
import '../tokoh.css';

/** Tiga pengaman meja kerja AI: bekerja di salinan, kunci tempat sampah hapus, tahan surat kirim. */
export default function RacikPengaman({ aktif, label }: GambarInteraktif) {
  const [salinan, izin, tanya] = aktif;
  const lengkap = salinan && izin && tanya;
  return (
    <svg className="panggung kanvas interaktif lr" viewBox="0 0 680 440" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V366H0Z" />
      <path className="surat kayu" d="M-9 366H689V446H-9Z" />

      {/* 1. Kiri: buku asli dipindah ke rak aman, pena kuning AI menulis di lembar salinan */}
      <g transform="translate(110 144)">
        <Muncul saat={salinan}>
          <path className="surat aksen" d="M-86 0H86V18H-86Z" />
        </Muncul>
      </g>
      <g
        className="g-asli"
        style={{ transform: salinan ? 'translate(110px, 82px)' : 'translate(110px, 286px)' }}
      >
        <path className="surat kayu" d="M-72-58H72V58H-72Z" />
        <path className="surat aksen" d="M-72-58H-52V58H-72Z" />
        <path className="surat" d="M-52-50H64V50H-52Z" />
        <path
          className="ikon sedang"
          transform="translate(6 -2) scale(.760)"
          d={tulisan('asli', -lebarTulisan('asli') / 2)}
        />
        <g transform="translate(6 26)">
          <Muncul saat={!salinan}>
            <path className="rute" d="M-40 0H40" />
          </Muncul>
        </g>
      </g>
      <g transform="translate(110 286)">
        <Muncul saat={salinan}>
          <path className="surat" d="M-74-56H74V56H-74Z" />
          <path
            className="ikon sedang"
            transform="translate(-10 -8) scale(.620)"
            d={tulisan('salinan', -lebarTulisan('salinan') / 2)}
          />
          <path className="rute" d="M-48 24H36" />
        </Muncul>
      </g>
      {/* Pena kuning AI yang bekerja langsung di meja, di pinggir kanan kertas supaya tidak menutupi tulisan */}
      <g
        className="g-pena"
        style={{
          transform: salinan
            ? 'translate(168px, 310px) rotate(16deg) scale(.84)'
            : 'translate(164px, 310px) rotate(22deg) scale(.84)',
        }}
      >
        <PenaAI />
      </g>

      {/* 2. Tengah: tong hapus terbuka dengan kertas masuk, atau ditutup gembok hijau zaitun */}
      <g transform="translate(332 188)">
        <Muncul saat={!izin}>
          <g transform="rotate(18)">
            <path className="surat" d="M-36-46H36V22H-36Z" />
            <path className="garis-tipis" d="M-22-22H22M-22-4H12" />
          </g>
        </Muncul>
      </g>
      <path className="surat benda" d="M268 220H396L384 366H280Z" />
      <g transform="translate(332 270) scale(.950)"><Ikon nama="sampah" /></g>
      <path
        className="ikon sedang"
        transform="translate(332 342) scale(.640)"
        d={tulisan('hapus', -lebarTulisan('hapus') / 2)}
      />
      <g transform="translate(332 202)">
        <Muncul saat={izin}>
          <path className="surat aksen" d="M-76-24H76V22H-76Z" />
          <g transform="translate(0 -2) scale(.850)"><Ikon nama="gembok" kelas="ikon putih" /></g>
        </Muncul>
      </g>

      {/* 3. Kanan: jendela keluar dan surat kirim yang meluncur atau ditahan di depan tangan pembaca */}
      <path className="latar" d="M566 108H680V296H566Z" />
      <path className="surat kayu" d="M552 94H686V110H552ZM552 110H568V296H552ZM552 296H686V312H552Z" />
      <g
        className="g-kirim"
        style={{
          transform: tanya
            ? 'translate(482px, 240px)'
            : 'translate(596px, 202px) rotate(-8deg)',
        }}
      >
        <path className="kertas" d="M-54-38H54V38H-54Z" />
        <path className="goresan" d="M-52-36 0 2 52-36" />
        <path
          className="ikon sedang"
          transform="translate(0 26) scale(.640)"
          d={tulisan('kirim', -lebarTulisan('kirim') / 2)}
        />
      </g>
      <g transform="translate(556 262)">
        <Muncul saat={tanya}>
          <path className="surat aksen" d="M-12-108H12V104H-12Z" />
        </Muncul>
      </g>
      <g transform="translate(604 334)">
        <Muncul saat={tanya}>
          <g transform="scale(-.720 .720)">
            <Tangan pose={lengkap ? 'jempol' : 'genggam'} />
          </g>
        </Muncul>
      </g>
    </svg>
  );
}
