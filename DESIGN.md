# Aturan desain GerakAI

Baca seluruhnya sebelum mengubah tampilan, ilustrasi, atau teks. Dokumen ini berisi aturan; nilai warna dan ukuran ada di kode. Kalau keduanya berbeda, kode yang benar, lalu perbaiki dokumen ini.

| Yang dicari | Sumbernya |
| --- | --- |
| Warna dasar, warna tokoh, goresan gambar, gerak | `src/depan/depan.css` |
| Adegan contoh (tokoh lengkap) | `src/beranda/Panggung.tsx` |
| Pemutar gerak | `src/beranda/usePemutarCerita.ts`, dipakai di `src/beranda/Beranda.tsx` |
| Ikon bab di beranda | `src/beranda/dataBab.ts` |
| Judul, ringkasan, warna per bab | `src/bab/daftar.ts` |
| Tampilan dan komponen bab | `src/bab/bab.css`, `src/bab/KomponenBlok.tsx`, `src/bab/HalamanBab.tsx` |
| Bentuk data dan isi bab | `src/bab/tipe.ts`, `src/bab/isi/*.ts` |

`depan.html`, `src/depan/main.ts`, `src/App.tsx`, `src/components/`, `src/context/`, `src/data/`, `src/hooks/`, dan `src/styles/` tidak ikut build. Itu desain lama atau prototipe: jangan dicontoh, diimpor, atau diperbarui.

## 1. Gagasan
AI adalah layang-layang, dan "kamu yang pegang benangnya". Halaman depan berhasil karena:
- Gambarnya menjelaskan. Tanpa membaca pun terlihat siapa menyuruh, siapa mengerjakan, dan apa yang salah.
- AI membuat kesalahan (HAOL), manusia memeriksanya, lalu hasilnya benar (HALO). Kesalahan adalah isi cerita.
- Tokohnya orang biasa: sandal jepit, kopi, bangku kayu. AI tidak punya wajah.
- Kuning hanya ada pada layang-layang dan hasilnya, jadi mata langsung menemukan pekerjaan AI.
- Halamannya putih, satu kolom, tanpa bingkai. Hanya ada satu gambar besar, dan ia diam setelah selesai.

| Benda | Selalu berarti | Jangan dipakai untuk |
| --- | --- | --- |
| Layang-layang | AI | hiasan, logo aplikasi lain |
| Benang | kendali dan jalur perintah | garis dekorasi |
| Surat putih di benang | perintah atau koreksi dari manusia | hasil AI |
| Bendera kuning di ekor | hasil kerja AI | tulisan manusia |
| Benang putus atau kusut | kendali lepas, hasil melenceng | kesalahan kecil yang masih bisa dikoreksi |
| Tokoh | pembaca, yang memutuskan | AI |

Pada ilustrasi, pakai minimal tokoh atau tangannya, benang, dan layang-layang. Jangan mencampur metafora kedua (roket, otak, robot, tongkat sihir).

Pada teks, sebut layang-layang paling banyak satu kali per bab, hanya saat membahas siapa yang memegang keputusan. Jangan memakainya di judul bab, `istilah`, `prompt`, petunjuk latihan, label tombol, pesan galat, atau peringatan soal data dan uang. Di sana tulis artinya langsung.

## 2. Token
Pakai `var(--nama)`. Jangan menulis hex baru di komponen.

| Token | Dipakai untuk |
| --- | --- |
| `--tinta` | teks utama, garis gambar, benang, garis fokus |
| `--tinta-lembut` | teks pendamping |
| `--kertas`, `--kertas-muda` | hanya AI: dua sisi layang-layang dan bendera hasil |
| `--kulit*`, `--rambut`, `--baju*`, `--celana*`, `--kopi` | hanya tokoh |
| `--garis` (bab) | garis pemisah 1px |
| `--latar-halus` (bab) | hanya latar blok `prompt` |
| `--aksen` (bab), `--w` (ikon beranda) | warna bab: garis, tanda, bidang gambar |
| `--aksen-teks` (bab) | teks berwarna bab |

- Latar halaman putih, hanya mode terang.
- Warna bab diambil dari `warna` di `src/bab/daftar.ts`; `masuk.tsx` memasangnya sebagai `--aksen`. Urutan bab 1 sampai 7: merah muda, oranye, hijau, merah, biru, toska, ungu.
- Satu halaman bab memakai satu warna aksen: miliknya sendiri. Kuning AI dan warna tokoh di dalam ilustrasi tidak dihitung. Beranda memakai ketujuhnya hanya pada ikon daftar bab.
- `--aksen` tidak boleh menjadi warna teks karena kontrasnya kurang. Pakai `--aksen-teks`, dan hanya di atas putih: di atas `--latar-halus` sebagian turun di bawah 4,5:1.
- Bab baru: pilih `warna`, lalu gelapkan menjadi `warnaTeks` sampai kontrasnya terhadap putih minimal 4,8:1.
- Token warna dasar tertulis di `depan.css` dan `bab.css`. Kalau mengubahnya, ubah keduanya.

Huruf: Schibsted Grotesk (`src/depan/huruf/`, bobot 400 sampai 800). Pakai 400 dan 700. Monospace hanya untuk `.b-prompt-isi`. Judul memakai huruf besar di awal kalimat saja.

| Peran | Ukuran ada di selector |
| --- | --- |
| Judul halaman | `h1` di masing-masing CSS (`clamp`) |
| Judul bagian | `h2` (beranda), `.b-subjudul` (bab) |
| Judul butir bab di beranda | `.bab h3` |
| Teks isi | `body` |
| Teks kecil | `.langkah` (beranda), `.meta-baca` (bab); jangan lebih kecil dari 0.9375rem |

Lebar: kolom 45rem termasuk padding (`main` dan `.halaman-bab`), teks bab 36em, pengantar 34em. Titik ubah satu: `max-width: 36rem`. Jarak antarblok diatur `.isi-bab > * + *`; jarak khusus hanya ada pada `subjudul`, `prompt`, dan `banding`. Sudut membulat paling besar 0.5rem. Tanpa bayangan dan gradasi.

## 3. Tata letak dan komponen
Beranda, berurutan: nama, `h1`, satu kalimat pengantar, adegan, empat keterangan, tombol putar, daftar bab. Tidak ada tombol ajakan di pembuka. Tiap baris daftar bab adalah satu tautan utuh (`.bab-tautan`) ke `/bab/<slug>/`; garis bawah muncul di judulnya saat disorot.

Halaman bab, berurutan: tautan pulang, kepala bab (nomor, judul, ringkasan, menit baca), ilustrasi bila ada, isi, navigasi bab sebelum dan sesudah. Semua satu kolom.

Isi bab ditulis sebagai data `Blok`, tanpa HTML atau markdown di dalam teks.

| `jenis` | Pakai saat | Jangan |
| --- | --- | --- |
| `paragraf` | bawaan; satu gagasan, 1 sampai 6 kalimat | menulis daftar panjang dalam kalimat |
| `subjudul` | topik berganti; maksimal 6 kata | dua subjudul berurutan tanpa isi |
| `daftar` | butir setara, urutan tidak penting | kurang dari 3 butir |
| `langkah` | urutan atau bahan yang perlu dirujuk nomornya | pilihan sejajar, misalnya Windows dan Mac: pakai `istilah` |
| `istilah` | kata asing saat pertama muncul; arti 1 sampai 3 kalimat | kata yang sudah umum |
| `prompt` | perintah yang layak disalin; 1 sampai 3 per bab | contoh potongan satu kalimat: tulis di `paragraf` |
| `banding` | satu perintah yang sama versi kabur dan jelas; maksimal 1 per bab | membandingkan hal selain perintah, karena labelnya tetap "Kabur" dan "Jelas" |
| `catatan` | satu peringatan yang berakibat bila terlewat; 1 per bab | rangkuman atau pujian |
| `cerita` | pengalaman nyata penulis; maksimal 1 per bab | cerita karangan |
| `latihan` | tepat 1, blok terakhir bab | `contoh` yang hanya mengulang tugas |

- Isian dalam `prompt` memakai kurung siku: `[nama acara]`.
- Garis tegak berwarna di sisi kiri hanya milik `prompt`. Blok lain dibedakan dengan jarak, garis mendatar `--garis`, atau tebal huruf.
- Hanya `prompt` yang punya latar. Tidak ada blok di dalam blok berlatar atau berbingkai.
- Jenis `Blok` baru hanya bila sepuluh jenis di atas tidak bisa memuat isinya; ubah `tipe.ts` dan `KomponenBlok.tsx` bersama.
- Area sentuh tombol dan tautan mandiri minimal 2.75rem. Fokus papan ketik: garis 3px `--tinta`.

Bab baru: isi di `src/bab/isi/<slug>.ts`, entri di `daftar.ts`, ikon di `dataBab.ts`, `bab/<slug>/index.html` (salin dari bab lain, ganti judul, deskripsi, dan `data-bab`), dan entri `input` di `vite.config.ts`.

Ikon bab: `viewBox="0 0 96 96"`, benang masuk dan keluar di `x=48` agar tersambung ke ikon berikutnya. Kelas: `w` warna bab, `m` warna bab muda, `k` putih, `t` garis tinta, `p` garis putih. Paling banyak 6 path, tanpa gerak.

## 4. Tokoh dan ilustrasi
Satu tokoh untuk seluruh situs. Salin path-nya dari `Panggung.tsx`; jangan menggambar ulang dari ingatan.

- **Wajib tetap:** rambut tebal berjambul ke depan, kacamata bulat, hoodie dengan tudung, celana pendek, sandal jepit, kulit cokelat, mata titik, badan menghadap kanan. Tinggi duduk sekitar 3 kali tinggi kepala beserta rambut. Laptop di pangkuan dan bangku tetap ada selama ia duduk.
- **Boleh berubah:** sudut kedua lengan, kepala, letak mata, alis, mulut (`g-senyum` atau `g-kaget`), isi surat, isi bendera, satu benda tambahan, dan isi tangan dekat (kopi boleh dilepas). Pose berdiri, tokoh kedua, atau pakaian lain perlu izin pemilik.
- **Mewarnai:** bidang rata tanpa garis tepi untuk tokoh dan AI. Bagian jauh memakai warna `-gelap`, bagian dekat memakai `-terang` atau warna dasar. Garis tinta hanya untuk benda tipis atau putih: benang, rangka, surat, gelas, kacamata, bangku. Tanpa gradasi, bayangan, filter, atau tekstur, kecuali elips `.tanah` di lantai.
- **Warna bab di adegan:** hanya untuk satu jenis benda, yaitu pokok bab itu (bab 2: surat perintahnya), dengan `fill: var(--aksen)` dan goresan putih. Surat lain tetap putih. Layang-layang dan bendera tetap kuning di semua bab.
- **Garis:** pakai kelas yang ada di bagian "Warna dan goresan gambar" `depan.css`, dengan ujung dan sudut membulat. Benang 2, wajah dan rangka 3, bangku 6; lengan, betis, dan paha adalah garis tebal, bukan bidang. Garis baru minimal 2 satuan karena di ponsel gambar mengecil menjadi separuh.
- **Bidang gambar:** `viewBox="0 0 680 480"`; pada layar lebar 1 satuan = 1px. Tokoh di kiri dengan kaki di lantai `y` sekitar 455, AI di kanan atas. Tulisan di surat paling banyak 4 huruf atau satu simbol; di bendera satu huruf per bendera. Gambar huruf sebagai path seperti H, A, L, O, bukan `<text>`. Bendera digambar pada `y` 0 sampai 54 dan hurufnya pada `y` 8 sampai 39.

### Struktur grup
Urutan di berkas menentukan yang di depan:

```
tanah
lengan jauh > siku > benang > (layang-layang > ekor > bendera), surat, lalu kepalan tangan
bangku, kaki, celana, laptop, baju
kepala > leher, tudung, wajah, rambut, mata, kacamata, alis, mulut
lengan dekat > siku > kopi
```

Letak dan gerak selalu di grup berbeda. Grup luar menaruh sendi dengan atribut `transform`; grup dalam berkelas `g-*` berputar di titik `0 0`. Jangan memberi keduanya pada satu elemen: transform CSS menimpa atribut.

```tsx
<g transform="translate(146 250)">   {/* letak bahu */}
  <g className="g-lengan-jauh">      {/* hanya CSS yang memutar */}
```

Lengan menggantung ke bawah pada 0 derajat dan sudut negatif mengangkatnya ke kanan (ke depan). Sudut anak menambah sudut induk. Dengan bahu `a` dan siku `b`, letak tangan jauh:

```
x = 146 − 54·sin(a) − 54·sin(a+b)
y = 250 + 54·cos(a) + 54·cos(a+b)
sudut benang di layar = a + b + sudut g-benang     (0 = mendatar ke kanan, negatif = naik)
layang-layang ada 214 satuan dari tangan, searah benang
surat di benang: x 112–162 (pertama) dan 48–98 (kedua), y −9 sampai 21
```

Kalau lengan bergerak, ubah `g-benang` agar jumlah ketiganya antara −45 dan −25 derajat. Untuk tangan dekat: bahu (115, 256), panjang 58 lalu 52, dan `g-kopi` membuat jumlah ketiganya 0 bila gelas harus tegak.

Pose siap pakai; ambil sudutnya dari `@keyframes` di `depan.css` pada persen yang disebut:
| Pose | Lengan jauh, siku, benang | Lengan dekat, siku, kopi | Kepala, mata |
| --- | --- | --- | --- |
| Mengetik | 8% | 0% | 7% |
| Menunggu, melihat AI | 19% | 0% | 20% |
| Minum | 19% | 35% (kopi), 31% (lengan) | 34% |
| Kaget, menarik benang | 51% | 47% | 48%, dengan `g-kaget` |
| Selesai | aturan "Pose akhir" | aturan "Pose akhir" | aturan "Pose akhir" |

### Membuat adegan bab
1. Tulis cerita dalam empat keterangan: kata kerja tebal, lalu paling banyak 18 karakter supaya muat satu baris. Babak 3 atau 4 menunjukkan manusia memeriksa atau memutuskan. Cerita berakhir berhasil.
2. Adegan bab pertama saja: pindahkan token tokoh serta `--kertas*`, blok "Cerita" beserta aturan ponsel `.langkah`, blok "Warna dan goresan gambar" selain aturan `.bab`, dan aturan umum pemutar (`.main [class*='g-']`, `.jeda`) dari `depan.css` ke `src/ilustrasi/tokoh.css`. Impor berkas itu dari `src/main.tsx` sebelum `depan.css`. Jangan mengimpor `depan.css` di halaman bab, karena `main`, `h1`, dan `h2`-nya akan menimpa gaya bab. Setelah itu perbarui rujukan `depan.css` di dokumen ini.
3. Buat `src/ilustrasi/adegan/<slug>.tsx` (ekspor bawaan) dan `<slug>.css`. Komponen mengimpor `../tokoh.css` lalu CSS-nya sendiri, dan mengembalikan `<figure>` dengan susunan sama seperti di `Beranda.tsx`.
4. Salin SVG dari `Panggung.tsx`, lalu ubah hanya yang boleh berubah. Salin juga aturan "Pose akhir" dan `transform-origin` surat ke CSS adegan. Susun pose akhir dulu, tanpa animasi.
5. Di `HalamanBab.tsx`, muat adegan dengan `import.meta.glob('../ilustrasi/adegan/*.tsx')` dalam `Promise.all` bersama isi bab, supaya halaman tidak melompat. Tampilkan di antara `.kepala-bab` dan `.isi-bab`. Bab tanpa adegan tetap tampil biasa.
6. Baru tambahkan gerak: salin `@keyframes` dan pemasangan `animation-name` dari `depan.css` ke CSS adegan, lalu ubah yang perlu (bagian 5). Isi `aria-label` dengan cerita dari awal sampai akhir, 1 sampai 3 kalimat.

Contoh penerapan untuk "Cara menyuruh AI" (belum disetujui pemilik):
| Persen | Keterangan | Yang terlihat |
| --- | --- | --- |
| 0–26 | **Suruh** Buatkan undangan. | mengetik; surat oranye dengan satu goresan putih naik |
| 26–46 | **AI menebak** Undangan apa, ya? | layang-layang mengibas; empat bendera bertanda tanya muncul |
| 46–60 | **Periksa** Isinya kok kosong? | tokoh kaget, menarik benang |
| 60–100 | **Lengkapi** Tulis yang kurang. | surat oranye dengan empat goresan naik; bendera menjadi J, A, D, I |

## 5. Gerak
- Hanya `transform` dan `opacity`, lewat `@keyframes` CSS. Tidak ada `requestAnimationFrame`, `setInterval`, SMIL, kanvas, WebGL, video, Lottie, atau pustaka animasi.
- Cerita berputar sekali, 10 detik, lalu diam. Tidak ada `infinite`. Di luar cerita tidak ada gerak: tanpa animasi saat gulir atau muncul.
- Paling banyak satu ilustrasi bergerak per halaman.
- Aturan dasar `g-*` di CSS adalah pose akhir. Keyframes boleh berhenti sebelum 100%; sisanya kembali ke pose akhir. Dengan begitu pengguna `prefers-reduced-motion` langsung melihat hasil yang benar.
- Semua `animation-name` dipasang di bawah `.main` di dalam `@media (prefers-reduced-motion: no-preference)`. Durasi, kurva, dan `backwards` sudah diatur untuk semua `g-*`; jangan diubah per bagian.
- Bahu, siku, dan benang (atau kopi) memakai persen yang sama di keyframes masing-masing, supaya tangan tidak lepas dari jalurnya.
- Benda muncul dengan `scale(0)` ke `scale(1)`; atur `transform-origin` di pusatnya bila tidak berada di `0 0`. Ganti ekspresi atau isi bendera dengan `opacity` dalam jarak 1%.
- Awalan `g-` hanya untuk bagian yang bergerak.

Pemicunya `usePemutarCerita(ref)`. Pasang `ref` pada `<svg className="panggung">`, lalu susun kelas `<figure>`: `cerita`, tambah `main` bila `sedangBermain`, tambah `jeda` bila `sedangDijeda`. Tombol `.putar` memakai `labelTombol`, `tekanTombol`, dan `hidden={sembunyikanTombol}`. Hook memutar otomatis, menjeda saat kurang dari 40% gambar terlihat atau tab tersembunyi, dan mematuhi preferensi gerak.

**Wajib:** hook menganggap cerita selesai saat animasi bernama `benang` berakhir. Tiap adegan harus punya `@keyframes benang` pada satu elemen di dalam SVG; tanpa itu tombol tidak pernah kembali ke "Putar ulang".

## 6. Batas berat
| Yang diukur | Batas | Acuan saat ditulis |
| --- | --- | --- |
| JS + CSS satu halaman, gzip, tanpa `react-vendor` dan huruf | 15 kB | beranda 7 kB, bab 9 kB |
| Tambahan satu ilustrasi, gzip, JS + CSS | 6 kB | adegan uji bab 2: 5 kB |
| Bagian bergerak (`g-*` dan keterangan) per adegan | 35 | beranda 23, adegan uji 31 |
| Elemen bentuk SVG (`path`, `circle`, `ellipse`) per adegan | 60 | beranda 41 |
| Berkas huruf | 1 | 47 kB |
| Dependensi baru, permintaan ke domain lain, gambar bitmap | 0 | 0 |
| Animasi berjalan setelah cerita selesai | 0 | 0 |

Cara mengukur: `npm run build` menampilkan ukuran gzip per berkas; jumlahkan yang dimuat halaman itu (lihat tab Network pada `npm run preview`). Untuk gerak, jalankan ini di konsol 11 detik setelah halaman terbuka, lalu ulangi saat ilustrasi digulir ke luar layar di tengah cerita. Hasilnya harus 0:

```js
document.getAnimations().filter((a) => a.playState === 'running').length
```

## 7. Suara tulisan
Bicara seperti teman yang sudah lebih dulu mencoba. Pembaca "kamu", AI "ia", dan "aku" hanya di dalam `prompt` atau kutipan ucapan pembaca. Penulis disebut "penulis panduan ini".

| Pas (dari isi bab) | Tidak pas |
| --- | --- |
| "AI akan salah. Itu bagian biasa dari memakainya." | "AI memiliki keterbatasan yang perlu dipahami secara komprehensif." |
| "Ide nama kucing tidak perlu diverifikasi." | "Sesuaikan tingkat verifikasi dengan kebutuhan." |
| "'Kurang bagus' tidak memberi petunjuk." | "Berikan umpan balik yang konstruktif!" |
| "Pesan baru terkirim setelah kamu bilang ya." | "Human-in-the-loop menjamin keamanan penuh." |
| "Beberapa putaran itu wajar." | "Jangan khawatir, kamu pasti bisa!" |

- Kalimat paling panjang sekitar 20 kata. Satu contoh nyata lebih baik daripada satu kata sifat: warung, grup RT, acara keluarga.
- Jangan membuka dengan pengumuman ("Ini hal terpenting di bab ini"); langsung tulis halnya.
- Hindari pola "bukan X, tapi Y", tanda pisah panjang, tanda seru, emoji, dan kata "revolusioner", "canggih", "maksimalkan", "era digital".
- Jangan menjanjikan hasil pasti. Tulis batasnya: "bisa menangkap sebagian kesalahan, tapi tidak semua".
- Contoh memakai data karangan. Jangan menyebut nama orang, klien, perusahaan, atau proyek kerja.
- Tombol memakai kata kerja satu atau dua kata: "Salin", "Putar ulang".

## 8. Larangan dan daftar periksa
Sudah ditolak pemilik; jangan diusulkan lagi: hijau lumut, maskot Kinet, maskot robot, mode gelap kebiruan, kotak di dalam kotak, badge atau pil, label kecil berhuruf besar semua, dan dua tombol di pembuka. Juga jangan memakai kisi kartu, gradasi, efek kaca, bayangan, ikon dari pustaka, atau emoji sebagai ikon.

Sebelum menyatakan selesai:
- [ ] `npm run build` lolos dan angka bagian 6 terpenuhi.
- [ ] Dilihat pada lebar 1440px dan 390px; tidak ada gulir ke samping.
- [ ] Adegan dilihat pada 1.2, 3.9, 5.5, 8.2 detik dan setelah selesai: tangan menyambung ke benang dan surat menempel pada benang.
- [ ] Dengan `prefers-reduced-motion: reduce`, yang tampil adalah pose akhir dan tombol putar hilang.
- [ ] Tombol berurutan "Jeda", "Lanjutkan", lalu "Putar ulang" setelah cerita selesai.
- [ ] Kuning hanya pada AI dan hasilnya; warna bab hanya milik bab itu.
- [ ] Bisa dipakai dengan papan ketik, dan fokusnya terlihat.
- [ ] Teks dibaca keras sekali dan dicek dengan bagian 7.
