import { KerangkaCerita } from '../KerangkaCerita';
import { Surat } from '../Panggung';
import './hubungkan-aplikasi.css';

export default function AdeganHubungkanAplikasi() {
  return (
    <KerangkaCerita
      kelas="ha"
      label="Layang-layang menyiapkan pesan untuk grup chat di ponsel, tetapi pesannya tertahan jepitan di benang. Seseorang membacanya dulu, memberi jempol, lalu jepitannya lepas dan pesan masuk ke grup."
      langkah={[
        { judul: 'Suruh', teks: 'Balas grup RT, ya.' },
        { judul: 'AI menyiapkan', teks: 'Pesannya ditahan.' },
        { judul: 'Periksa', teks: 'Tunggu, kubaca dulu.' },
        { judul: 'Setujui', teks: 'Oke, baru terkirim.' },
      ]}
      berdiri
      ekor="M0 0Q14 12 2 24T8 46"
      tangan={
        <>
          <path className="jari g-telapak" d="M-3-10V-27M4-10V-31M11-9V-27M-6 0-15-11" />
          <path className="jari g-jempol" d="M0-10-2-25" />
        </>
      }
      surat={
        <>
          <Surat ke={1}>
            <path className="goresan" d="M122-3h30V11H136l-7 6V11h-7Z" />
          </Surat>
          <Surat ke={2} kelas="surat surat-setuju">
            <path className="centang-setuju" d="M62 6 70 14 85-2" />
          </Surat>
        </>
      }
      belakang={
        <>
          <ellipse className="tanah" cx="594" cy="462" rx="82" ry="7" />
          <path className="benang" d="M407 75 594 216" />
          {/* Ponsel: tiga orang di kepala grup, dua pesan lama */}
          <path
            className="ponsel"
            d="M544 216H644Q656 216 656 228V446Q656 458 644 458H544Q532 458 532 446V228Q532 216 544 216ZM532 262H656"
          />
          <path
            className="tinta"
            d="M550 254a11 11 0 0 1 22 0ZM556 235a5 5 0 1 0 10 0a5 5 0 1 0-10 0M583 254a11 11 0 0 1 22 0ZM589 235a5 5 0 1 0 10 0a5 5 0 1 0-10 0M616 254a11 11 0 0 1 22 0ZM622 235a5 5 0 1 0 10 0a5 5 0 1 0-10 0"
          />
          <path className="tanah" d="M544 274H610V300H556L544 309ZM544 316H594V338H556L544 347Z" />
          <path className="garis" d="M556 287H598M556 327H582M584 449H604" />
        </>
      }
      depan={
        <>
          <g transform="translate(556 187) rotate(37)">
            <path className="jepit g-jepit" d="M-8-20H8V24H2V6H-2V24H-8ZM-8-4H8" />
          </g>
          <g transform="translate(606 352)">
            <g className="g-pesan">
              <g className="g-ayun">
                <path className="kertas" d="M-36 4H38V50H-24L-36 60Z" />
                <path className="garis" d="M-24 17H26M-24 27H20M-24 37H4" />
              </g>
            </g>
          </g>
          <g transform="translate(630 428)">
            <path className="garis g-terkirim" d="M-12 0-6 6 5-6M0 5 1 6 12-6" />
          </g>
        </>
      }
    />
  );
}
