import { CeritaLepas } from '../KerangkaCerita';
import { Ikon } from '../ikon';
import { Layang, Tangan } from '../potongan';
import './web-sederhana-lebar.css';

/** Layar laptop: tepi jendela disempitkan bersama tangan, lalu isi disusun satu kolom. */
export default function SelaLebar() {
  return (
    <CeritaLepas
      kelas="sl"
      tinggi={430}
      label="File diklik dua kali dan halaman undangan terbuka di laptop. Sebuah tangan menarik tepi jendela sampai sempit, dan daftar bawaannya kepotong. Setelah diminta memperbaiki, halamannya tersusun satu kolom dan terbaca utuh."
      langkah={[
        { judul: 'Klik dua kali', teks: 'Undangannya terbuka.' },
        { judul: 'Sempitkan', teks: 'Daftarnya kepotong.' },
        { judul: 'Minta ubah', teks: 'Muat di ponsel, ya.' },
        { judul: 'Cek lagi', teks: 'Satu kolom, terbaca.' },
      ]}
    >
      <path className="kayu" d="M0 380H680V404H0Z" />
      <path className="surat benda" d="M20 356H660Q656 384 630 384H50Q24 384 20 356Z" />
      <g className="g-jendela">
        <path className="surat" d="M70 20H610V346H70Z" />
        <g className="g-lapang">
          <path className="kertas" d="M110 66H570V108H110Z" />
          <path className="ikon" d="M140 87H400" />
          <path className="kertas muda" d="M110 124H330V276H110ZM350 124H570V276H350Z" />
          <path className="ikon" d="M374 156H546M374 188H520M374 220H546M374 252H480" />
          <g transform="translate(220 200) scale(2.300)">
            <Ikon nama="rumah" kelas="ikon tipis" />
          </g>
          <path className="tombol" d="M250 292H430V328H250Z" />
        </g>
        <g className="g-sempit">
          <path className="kertas" d="M86 58H284V92H86Z" />
          <path className="ikon" d="M104 75H240" />
          <path className="kertas muda" d="M86 100H284V188H86ZM86 196H284V282H86Z" />
          <path className="ikon" d="M104 218H262M104 240H236M104 262H262" />
          <g transform="translate(185 144) scale(1.700)">
            <Ikon nama="rumah" kelas="ikon sedang" />
          </g>
          <path className="tombol" d="M104 294H266V328H104Z" />
        </g>
        <path className="surat" d="M70 20H610V46H70Z" />
        <path className="garis" d="M84 33h.1M96 33h.1M108 33h.1" />
      </g>
      <g transform="translate(300 0)">
        <g className="g-gorden">
          <path className="latar" d="M2 21H330V345H2Z" />
          <path className="bangku" d="M0 20V346" />
          <path className="ikon" d="M12 168 22 178 12 188M-12 168-22 178-12 188" />
        </g>
      </g>
      <g transform="translate(470 150)">
        <g className="g-muncul-ai">
          <path className="benang g-benang" d="M0 0Q-70 90-184 40" />
          <g transform="scale(.900)">
            <Layang />
          </g>
        </g>
      </g>
      <path className="surat benda" fillRule="evenodd" d="M58 28Q58 8 78 8H602Q622 8 622 28V356H58ZM70 20V346H610V20Z" />
      <g transform="translate(330 196)">
        <g className="g-tangan">
          <g transform="scale(-.950 .950) rotate(-40)">
            <Tangan pose="jepit" lengan={-16} />
          </g>
        </g>
      </g>
      <g transform="translate(330 190)">
        <g className="g-ikon-file">
          <path className="kertas" d="M-34-44H18L34-28V44H-34Z" />
          <path className="ikon" d="M-10-14-20-4-10 6M10-14 20-4 10 6" />
          <path className="tinta" d="M22 26V66L32 57 40 72 47 68 39 54 52 53Z" />
        </g>
      </g>
    </CeritaLepas>
  );
}
