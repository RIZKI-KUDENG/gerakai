import { Ikon } from '../ikon';
import { CeritaLepas } from '../KerangkaCerita';
import { Kepala, Layang } from '../potongan';
import './edit-video-naskah.css';

/** Naskah berupa pita panjang yang keluar dari mulut pembaca. Penanda waktu berjalan; saat waktunya habis, pitanya masih tersisa dua kalimat. */
export default function EditVideoNaskah() {
  return (
    <CeritaLepas
      kelas="en"
      tinggi={400}
      label="Seseorang membaca keras pita naskah dari layang-layang. Penanda waktu sudah sampai batas, tetapi pitanya masih panjang. Gunting memotong sisanya, lalu naskah selesai dibaca tepat pada waktunya."
      langkah={[
        { judul: 'AI menulis', teks: 'Naskah 45 detik.' },
        { judul: 'Baca keras', teks: 'Lho, belum selesai.' },
        { judul: 'Potong', teks: 'Buang yang lebih.' },
        { judul: 'Pas', teks: 'Enak dibaca keras.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V400H0Z" />
      <path className="baju" d="M-20 400Q0 356 84 352T190 400Z" />
      <g transform="translate(78 372) scale(1.300)">
        <g className="g-kepala">
          <Kepala />
        </g>
      </g>
      <g className="g-pita">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${176 + i * 110} 262)`}>
            <path className={i % 2 ? 'kertas muda' : 'kertas'} d="M0 0H110V64H0Z" />
            <path className="ikon" d="M16 22H94M16 42H70" />
          </g>
        ))}
      </g>
      <g transform="translate(506 262)">
        <g className="g-sisa">
          <path className="kertas muda" d="M0 0H110V64H0Z" />
          <path className="kertas" d="M110 0H220V64H110Z" />
          <path className="ikon" d="M16 22H94M16 42H70M126 22H204M126 42H180" />
        </g>
      </g>
      <path className="bangku" d="M176 214H506M176 204V224M286 208V220M396 208V220" />
      <path className="batas" d="M506 176V236" />
      <g transform="translate(506 142) scale(1.200)">
        <Ikon nama="jam" />
      </g>
      <g transform="translate(176 214)">
        <g className="g-waktu">
          <path className="penanda" d="M-13-34H13V-16L0 0-13-16Z" />
        </g>
      </g>
      <g transform="translate(506 372) rotate(-6) scale(2.600)">
        <g className="g-gunting">
          <Ikon nama="gunting" kelas="ikon tipis" />
        </g>
      </g>
      <g transform="translate(612 74)">
        <path className="benang g-benang" d="M0 0Q20 130-106 188" />
      </g>
      <g transform="translate(612 74) scale(.900)">
        <g className="g-layang">
          <Layang />
        </g>
      </g>
    </CeritaLepas>
  );
}
