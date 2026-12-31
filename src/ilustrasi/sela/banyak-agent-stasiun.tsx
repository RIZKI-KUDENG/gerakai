import { CeritaLepas } from '../KerangkaCerita';
import { tulisan } from '../huruf';
import { Ikon } from '../ikon';
import { JariJepit, Tangan } from '../potongan';
import './banyak-agent-stasiun.css';

/** "Jam 2": gambar jam dan angkanya, `0 0` di tengah. */
function Pukul({ angka, kelas = 'ikon' }: { angka: string; kelas?: string }) {
  return (
    <>
      <g transform="translate(-26 0) scale(1.250)"><Ikon nama="jam" kelas={kelas} /></g>
      <path className={kelas} transform="translate(12 22) scale(1.250)" d={tulisan(angka)} />
    </>
  );
}

const TOA: [number, string][] = [
  [116, '2'],
  [340, '2'],
  [564, '3'],
];

/** Tiga pengeras suara menjawab soal yang sama. Dua yang sepakat keliru; tiketnya yang memastikan. */
export default function SelaStasiun() {
  return (
    <CeritaLepas
      kelas="bs"
      tinggi={420}
      label="Di stasiun, tiga pengeras suara kuning ditanya jam berapa keretanya. Dua menjawab jam 2, satu menjawab jam 3. Pembaca melihat tiketnya: jam 3. Kedua jawaban yang sama dicoret, lalu kereta jam 3 datang."
      langkah={[
        { judul: 'Tanya tiga', teks: 'Kereta jam berapa?' },
        { judul: 'Bandingkan', teks: 'Satu jawab beda.' },
        { judul: 'Cek tiket', teks: 'Tertulis jam 3.' },
        { judul: 'Berangkat', teks: 'Dua tadi keliru.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V372H0Z" />
      <path className="surat kayu" d="M-9-9H689V30H-9Z" />

      {/* Pertanyaan pembaca */}
      <g transform="translate(150 292)">
        <g className="g-tanya">
          <path className="surat" d="M-90-46H90V46H-50L-76 72-74 46H-90Z" />
          <g transform="translate(-38 0) scale(1.500)"><Ikon nama="jam" kelas="ikon sedang" /></g>
          <g transform="translate(34 2) scale(1.600)"><Ikon nama="tanya" kelas="ikon sedang" /></g>
        </g>
      </g>

      {/* Kereta datang sesudah tiketnya dicek */}
      <g className="g-kereta">
        <path className="tinta" d="M40 360a20 20 0 1 0 40 0a20 20 0 1 0-40 0M130 360a20 20 0 1 0 40 0a20 20 0 1 0-40 0M280 360a20 20 0 1 0 40 0a20 20 0 1 0-40 0" />
        <path className="surat benda" d="M-60 232H320Q376 236 392 330V356H-60Z" />
        <path className="surat" d="M-20 254H50V300H-20ZM72 254H142V300H72ZM164 254H234V300H164ZM312 254H334Q352 262 360 300H312Z" />
        <path className="siluet" d="M-60 318H388L392 332H-60Z" />
        <path className="surat" d="M250 250H298V304H250Z" />
        <path className="ikon" transform="translate(265 294)" d={tulisan('3')} />
      </g>
      <path className="tanah" d="M0 372H680V420H0Z" />

      {/* Tiga agent, soal yang sama */}
      {TOA.map(([x, angka], i) => (
        <g key={x}>
          <path className="bangku" d={`M${x - 46} 30V62`} />
          <path className="kertas" d={`M${x - 64} 50H${x - 34}L${x + 14} 36V94L${x - 34} 80H${x - 64}Z`} />
          <path className="siluet" d={`M${x + 6} 65a8 30 0 1 0 16 0a8 30 0 1 0-16 0`} />
          <g transform={`translate(${x + 14} 156)`}>
            <g className={`g-jawab-${i + 1}`}>
              <path className="kertas" d="M-76-42H-14L6-64 18-42H76V42H-76Z" />
              <Pukul angka={angka} />
              {i < 2 && <path className="coret g-coret" d="M-62 30 62-30" />}
            </g>
          </g>
        </g>
      ))}

      {/* Tiket pembaca, sumber yang memastikan */}
      <g transform="translate(630 334)"><g className="g-tiket"><g transform="scale(-.950 .950) rotate(-52)"><JariJepit /></g></g></g>
      <g transform="translate(546 278)">
        <g className="g-tiket">
          <path className="surat aksen" d="M-104-58H104V-14a14 14 0 0 0 0 28V58H-104V14a14 14 0 0 0 0-28Z" />
          <path className="ikon putih sedang" transform="translate(-62 -24) scale(.620)" d={tulisan('tiket')} />
          <g transform="translate(-28 22)"><Pukul angka="3" kelas="ikon putih" /></g>
        </g>
      </g>
      <g transform="translate(630 334)"><g className="g-tiket"><g transform="scale(-.950 .950) rotate(-52)"><Tangan pose="jepit" /></g></g></g>
    </CeritaLepas>
  );
}
