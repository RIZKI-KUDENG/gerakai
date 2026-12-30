/** Gambar kecil satu garis, sekitar 40 x 40, titik `0 0` di tengah. */
const IKON = {
  tanya: 'M-10-8q0-11 10-11t10 11-10 13m0 13v.5',
  centang: 'M-14 2-4 12 15-11',
  silang: 'M-13-13 13 13M13-13-13 13',
  warga: 'M-16-8a6 6 0 1 0 12 0a6 6 0 1 0-12 0M4-8a6 6 0 1 0 12 0a6 6 0 1 0-12 0M-19 16q0-11 9-11t9 11M1 16q0-11 9-11t9 11',
  jam: 'M-17 0a17 17 0 1 0 34 0a17 17 0 1 0-34 0M0-10V1L7 6',
  rumah: 'M-19-2 0-18 19-2M-14-6V17H14V-6M-4 17V5H4V17',
  sapu: 'M12-20-1 0M-9-3 7 6 0 19-19 9ZM-10 14l4-7',
  kalender: 'M-17-13H17V17H-17ZM-17-4H17M-8-19v9M8-19v9M4 7h.5',
  paket: 'M-17-9 0-17 17-9V10L0 18-17 10ZM-17-9 0-1 17-9M0-1V18',
  uang: 'M-20-13H20V13H-20ZM-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0M-14 0h.5M14 0h.5',
  obrolan: 'M-18-15H18V9H-4L-13 18V9H-18Z',
  kartu: 'M-19-13H19V13H-19ZM-19-13 0 3 19-13',
  balon: 'M-11-7a11 13 0 1 0 22 0a11 13 0 1 0-22 0M0 6q-6 7 0 13',
  kue: 'M-18 1H18V17H-18ZM-18 8q6 6 12 0t12 0 12 0M-9 1V-9M0 1V-9M9 1V-9M-9-16v.5M0-16v.5M9-16v.5',
  tiga: 'M-9-13Q8-19 8-8 8-1-2-1 10-1 9 8 8 18-10 13',
} as const;

export type NamaIkon = keyof typeof IKON;

export function Ikon({ nama, kelas = 'ikon' }: { nama: NamaIkon; kelas?: string }) {
  return <path className={kelas} d={IKON[nama]} />;
}
