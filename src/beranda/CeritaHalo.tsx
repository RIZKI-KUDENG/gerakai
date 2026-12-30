import { Cerita } from '../ilustrasi/Cerita';
import { Bendera, Surat } from '../ilustrasi/Panggung';

/** Cerita halaman depan: minta HALO, jadi HAOL, lalu diperbaiki. Gerak hurufnya ada di depan.css. */
export function CeritaHalo() {
  return (
    <Cerita
      kelas="hl"
      label="Seorang programmer berkacamata duduk memangku laptop sambil memegang benang layang-layang. Ia mengirim perintah lewat benang, layang-layang menulis HAOL, ia memeriksa sambil ngopi, lalu mengirim perbaikan sampai tulisannya menjadi HALO."
      langkah={[
        { judul: 'Suruh', teks: 'Tulis HALO, ya.' },
        { judul: 'AI mengerjakan', teks: 'Kamu ngopi dulu.' },
        { judul: 'Periksa', teks: 'Eh, kok jadi HAOL?' },
        { judul: 'Perbaiki', teks: 'Tukar L dan O.' },
      ]}
      surat={
        <>
          <Surat ke={1}>
            <path
              className="goresan"
              d="M119 0v12m0-6h6m0-6v12m4 0 4-12 4 12m-7-4h6m5-8v12h6m8-6a4 6 0 1 0-8 0a4 6 0 1 0 8 0"
            />
          </Surat>
          <Surat ke={2}>
            <path className="goresan" d="M58 3q15-12 30 0m0-7v7h-7M88 9q-15 12-30 0m0 7V9h7" />
          </Surat>
        </>
      }
      bendera={
        <>
          <Bendera ke={1} kelas="g-h">
            <path className="tinta" d="M-14 8h9v11H5V8h9v31H5V28H-5v11h-9Z" />
          </Bendera>
          <Bendera ke={2} kelas="g-a">
            <path
              className="tinta"
              fillRule="evenodd"
              d="M-6 8H6l11 31H7l-2-6H-5l-2 6h-10ZM-3 25H3L0 16Z"
            />
          </Bendera>
          <Bendera ke={3} kelas="g-l">
            <path className="tinta" d="M-12 8h10v22h15v9h-25Z" />
          </Bendera>
          <Bendera ke={4} kelas="g-o">
            <path
              className="tinta"
              fillRule="evenodd"
              d="M0 7a15 16.500 0 1 1 0 33a15 16.500 0 1 1 0-33Zm0 9.500a5.500 7 0 1 0 0 14a5.500 7 0 1 0 0-14Z"
            />
          </Bendera>
        </>
      }
    />
  );
}
