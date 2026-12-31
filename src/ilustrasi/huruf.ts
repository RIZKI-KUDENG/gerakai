/**
 * Huruf satu garis untuk tulisan di dalam gambar: lebar, lalu garis relatif dari kaki kirinya.
 * Tinggi huruf besar 36, huruf kecil 24. Tambahkan huruf hanya kalau ada gambar yang memakainya.
 */
const HURUF: Record<string, [number, string]> = {
  ' ': [6, ''],
  '.': [4, 'm0-2a2 2 0 1 0 4 0a2 2 0 1 0-4 0'],
  A: [26, 'l13-36 13 36m-21-12h16'],
  B: [20, 'v-36h9q9 0 9 8.5t-9 8.5h-9m9 0q11 0 11 9.5t-11 9.5h-9'],
  D: [24, 'v-36h8q16 0 16 18t-16 18h-8'],
  E: [18, 'm18 0h-18v-36h18m-18 17h15'],
  G: [24, 'm23-29q-3-7-11-7-12 0-12 18t12 18q12 0 12-14h-11'],
  H: [24, 'v-36m24 0v36m-24-18h24'],
  I: [1, 'v-36'],
  K: [22, 'v-36m21 0-21 21m8-8 14 23'],
  L: [18, 'm0-36v36h18'],
  M: [30, 'v-36l15 24 15-24v36'],
  N: [23, 'v-36l23 36v-36'],
  O: [28, 'm0-18a14 18 0 1 0 28 0a14 18 0 1 0-28 0'],
  P: [20, 'v-36h10q10 0 10 10t-10 10h-10'],
  S: [22, 'm21-30q-3-6-10-6-10 0-10 9t10 9 10 9-10 9q-8 0-11-7'],
  T: [24, 'm12 0v-36m-12 0h24'],
  U: [24, 'm0-36v24q0 12 12 12t12-12v-24'],
  a: [18, 'm18-24v24m0-12a9 12 0 1 0-18 0a9 12 0 1 0 18 0'],
  b: [18, 'v-36m0 24a9 12 0 1 0 18 0a9 12 0 1 0-18 0'],
  c: [17, 'm17-20q-3-4-8-4-9 0-9 12t9 12q5 0 8-4'],
  d: [18, 'm18-36v36m0-12a9 12 0 1 0-18 0a9 12 0 1 0 18 0'],
  e: [18, 'm0-12h18q0-12-9-12t-9 12 9 12q5 0 8-4'],
  g: [18, 'm18-24v26q0 9-9 9-5 0-8-3m17-20a9 12 0 1 0-18 0a9 12 0 1 0 18 0'],
  h: [17, 'v-36m0 20q0-8 8.5-8t8.5 8v16'],
  i: [1, 'v-24m0-10v.1'],
  k: [16, 'v-36m16 12-16 14m5-4 12 14'],
  l: [1, 'v-36'],
  m: [32, 'v-24m0 8q0-8 8-8t8 8v16m0-16q0-8 8-8t8 8v16'],
  n: [17, 'v-24m0 8q0-8 8.5-8t8.5 8v16'],
  o: [18, 'm0-12a9 12 0 1 0 18 0a9 12 0 1 0-18 0'],
  p: [18, 'm0-24v35m0-23a9 12 0 1 0 18 0a9 12 0 1 0-18 0'],
  r: [10, 'v-24m0 9q1-9 10-9'],
  s: [14, 'm13-20q-2-4-6-4-6 0-6 6t6 6 6 6-6 6q-5 0-7-4'],
  t: [12, 'm5-34v27q0 7 7 7m-12-24h12'],
  u: [18, 'm0-24v16q0 8 9 8t9-8m0-16v24'],
  w: [26, 'm0-24 6.5 24 6.5-20 6.5 20 6.5-24'],
  0: [20, 'm0-18a10 18 0 1 0 20 0a10 18 0 1 0-20 0'],
  1: [8, 'm0-29 8-7v36'],
  2: [20, 'm0-27q1-9 10-9t9 9q0 8-19 27h20'],
  3: [18, 'm1-33q3-3 8-3 9 0 9 8t-9 8q9 0 9 10t-10 10q-6 0-9-5'],
  4: [20, 'm15 0v-36l-15 25h20'],
  6: [20, 'm16-36q-16 9-16 25a10 11 0 1 0 20 0a10 11 0 1 0-20 0'],
};
/** Jarak antarhuruf; rapatkan hanya untuk kata panjang di tempat sempit. */
const JARAK = 11;

export const lebarTulisan = (teks: string, jarak = JARAK) =>
  [...teks].reduce((x, h) => x + HURUF[h][0] + jarak, -jarak);

/** Isi `d` untuk satu tulisan. Kaki huruf pertama ada di `x`, `0`. */
export function tulisan(teks: string, x = 0, jarak = JARAK) {
  return [...teks]
    .map((h) => {
      const d = `M${x} 0${HURUF[h][1]}`;
      x += HURUF[h][0] + jarak;
      return d;
    })
    .join('');
}
