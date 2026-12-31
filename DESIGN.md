# Aturan desain GerakAI

Baca seluruhnya sebelum mengubah tampilan, ilustrasi, atau teks. Dokumen ini berisi aturan; nilai warna dan ukuran ada di kode. Kalau keduanya berbeda, kode yang benar, lalu perbaiki dokumen ini.

| Yang dicari | Sumbernya |
| --- | --- |
| Warna dasar, tata letak beranda | `src/depan/depan.css` |
| Warna tokoh, goresan gambar, aturan gerak bersama | `src/ilustrasi/tokoh.css` |
| Tokoh utuh, benang, bendera, surat | `src/ilustrasi/Panggung.tsx` (satu-satunya) |
| Kepala, layang-layang, tangan untuk close-up | `src/ilustrasi/potongan.tsx` (kepala dan layang-layang berasal dari `bagianTokoh.tsx`) |
| Gambar kecil: jam, rumah, tanda tanya | `src/ilustrasi/ikon.tsx` |
| Huruf untuk tulisan di dalam gambar | `src/ilustrasi/huruf.ts` |
| Kerangka ilustrasi: gambar, keterangan, tombol | `src/ilustrasi/KerangkaCerita.tsx` |
| Kapan cerita jalan, dan giliran antaradegan | `src/ilustrasi/usePemutarCerita.ts`, `src/ilustrasi/giliran.ts` |
| Gerak bawaan: duduk, mengetik, ngopi | `src/ilustrasi/Cerita.tsx`, `src/ilustrasi/gerak-bawaan.css` |
| Contoh bab kaya ilustrasi | `src/bab/isi/cara-menyuruh-ai.ts` |
| Adegan di sela isi | `src/ilustrasi/sela/` |
| Kendali `geser`, `racik`, `samar`, dan kerangka semua interaksi | `src/bab/Interaksi.tsx`, `src/bab/interaksi.css` |
| Kendali yang hanya dimuat bab pemakainya: `pilih`, `urut`, `setuju` | `src/bab/interaksi/<jenis>.tsx` |
| Gambar interaktif | `src/ilustrasi/interaktif/` |
| Contoh adegan dengan gerak bawaan | `src/beranda/CeritaHalo.tsx` |
| Contoh pembuka bertokoh utuh dengan gerak sendiri | `kalau-ai-salah` di `src/ilustrasi/adegan/` |
| Contoh bab modular | `src/bab/isi/edit-video.ts`, `src/bab/isi/hubungkan-aplikasi.ts` |
| Contoh pembuka bertempat (`CeritaLepas`) | `cara-menyuruh-ai`, `web-sederhana` di `src/ilustrasi/adegan/` |
| Ikon bab di beranda | `src/beranda/dataBab.ts` |
| Judul, ringkasan, jenjang, warna per bab | `src/bab/daftar.ts` |
| Tampilan dan komponen bab | `src/bab/bab.css`, `src/bab/KomponenBlok.tsx`, `src/bab/HalamanBab.tsx` |
| Bentuk data dan isi bab | `src/bab/tipe.ts`, `src/bab/isi/*.ts` |

`depan.html` dan `src/depan/main.ts` tidak ikut build. Itu prototipe: jangan dicontoh, diimpor, atau diperbarui.

## 1. Gagasan
AI yang mengerjakan, kamu yang memutuskan. Di halaman depan, gagasan itu digambar sebagai layang-layang yang benangnya kamu pegang. Halaman depan berhasil karena:
- Gambarnya menjelaskan. Tanpa membaca pun terlihat siapa menyuruh, siapa mengerjakan, dan apa yang salah.
- AI membuat kesalahan (HAOL), manusia memeriksanya, lalu hasilnya benar (HALO). Kesalahan adalah isi cerita.
- Tokohnya orang biasa: sandal jepit, kopi, bangku kayu. AI tidak punya wajah.
- Kuning hanya ada pada AI dan hasilnya, jadi mata langsung menemukan pekerjaan AI.
- Halamannya putih, satu kolom, tanpa bingkai. Hanya satu gambar yang bergerak pada satu waktu, dan ia diam setelah selesai.

| Benda | Selalu berarti | Jangan dipakai untuk |
| --- | --- | --- |
| Benda kuning (pisau, kuas, mobil, layang-layang, bendera, pesan) | AI atau hasil kerjanya | tulisan manusia, tempat, hiasan |
| Surat putih | perintah atau koreksi dari manusia | hasil AI |
| Tokoh atau tangannya | pembaca, yang memutuskan | AI |
| Layang-layang, bila dipakai | AI | hiasan, logo aplikasi lain |
| Benang layang-layang, bila dipakai | kendali dan jalur perintah | garis dekorasi |
| Benang putus atau kusut | kendali lepas, hasil melenceng | kesalahan kecil yang masih bisa dikoreksi |

**Memilih gambarnya.** Mulai dari konsepnya, lalu cari kejadian sehari-hari di Indonesia yang berubah dengan cara yang sama: lontong diiris untuk token, gerbang tol untuk pemakaian, kain spanduk yang habis untuk batas. Layang-layang hanya salah satu pilihan. Pakai bila memang paling cocok dengan konsepnya; kalau ceritanya sudah utuh tanpa layang-layang, tidak perlu ditambahkan.

Pembaca biasanya hadir sebagai tokoh, tangannya, atau benda miliknya, misalnya penanda di peta atau amplop. Tokohnya sendiri, wajah atau badan, muncul minimal sekali di tiap bab. Satu adegan memakai satu analogi. Jangan memakai roket, otak, robot, atau tongkat sihir.

**Yang membuat semua gambar terasa satu situs:** kuning untuk AI dan hasilnya, tokoh dan gaya garis yang sama, satu warna bab, benda sehari-hari Indonesia, gerak yang tidak mengulang adegan lain, dan animasi yang berhenti setelah selesai.

Pada teks, sebut layang-layang paling banyak satu kali per bab, hanya saat membahas siapa yang memegang keputusan. Jangan memakainya di judul bab, `istilah`, `prompt`, petunjuk latihan, label tombol, pesan galat, atau peringatan soal data dan uang. Di sana tulis artinya langsung.

## 2. Token
Pakai `var(--nama)`. Jangan menulis hex baru di komponen.

| Token | Dipakai untuk |
| --- | --- |
| `--tinta` | teks utama, garis gambar, benang, garis fokus |
| `--tinta-lembut` | teks pendamping |
| `--kertas`, `--kertas-muda` | hanya AI dan hasil kerjanya |
| `--kulit*`, `--rambut`, `--baju*`, `--celana*`, `--kopi` | hanya tokoh |
| `--dinding` | tempat: tembok, kain, tanah lapang |
| `--kayu` | meja, bangku, pintu, atap, tikar |
| `--benda` | mesin dan barang: kulkas, ponsel, kaca, panci |
| `--garis` (bab) | garis pemisah 1px |
| `--latar-halus` (bab) | hanya latar blok `prompt` |
| `--aksen` (bab), `--w` (ikon beranda) | warna bab: garis, tanda, bidang gambar |
| `--aksen-teks` (bab) | teks berwarna bab |

- Latar halaman putih, hanya mode terang.
- Warna bab diambil dari `warna` di `src/bab/daftar.ts`; `masuk.tsx` memasangnya sebagai `--aksen`. Urutan bab 1 sampai 7: merah muda, oranye, hijau, merah, biru, toska, ungu; bab 8 biru langit; bab 9 magenta; bab 10 hijau zamrud; bab 11 bata; bab 12 merah anggur; bab 13 petrol; bab 14 cokelat; bab 15 biru nila; bab 16 hijau zaitun; bab 17 abu kebiruan. Bab yang bersebelahan jangan memakai warna yang mirip.
- Satu halaman bab memakai satu warna aksen: miliknya sendiri. Kuning AI dan warna tokoh di dalam ilustrasi tidak dihitung. Beranda memakai semuanya hanya pada ikon daftar bab.
- `--aksen` tidak boleh menjadi warna teks karena kontrasnya kurang. Pakai `--aksen-teks`, dan hanya di atas putih: di atas `--latar-halus` sebagian turun di bawah 4,5:1.
- Bab baru: pilih `warna`, lalu gelapkan menjadi `warnaTeks` sampai kontrasnya terhadap putih minimal 4,8:1.
- Token warna dasar tertulis di `depan.css` dan `bab.css`. Kalau mengubahnya, ubah keduanya.

Huruf: Schibsted Grotesk (`src/depan/huruf/`, bobot 400 sampai 800). Pakai 400 dan 700. Monospace hanya untuk `.b-prompt-isi`. Judul memakai huruf besar di awal kalimat saja.

| Peran | Ukuran ada di selector |
| --- | --- |
| Judul halaman | `h1` di masing-masing CSS (`clamp`) |
| Judul bagian | `h2` (beranda), `.b-subjudul` (bab) |
| Judul kelompok jenjang di beranda | `.jenjang-judul` (`h3`) |
| Judul butir bab di beranda | `.bab h4` |
| Teks isi | `body` |
| Teks kecil | `.langkah` (beranda), `.meta-baca` (bab); jangan lebih kecil dari 0.9375rem |

Lebar: kolom 45rem termasuk padding (`main` dan `.halaman-bab`), teks bab 36em, pengantar 34em. Titik ubah satu: `max-width: 36rem`. Jarak antarblok diatur `.isi-bab > * + *`; jarak khusus hanya ada pada `subjudul` dan `prompt`. Sudut membulat paling besar 0.5rem. Tanpa bayangan dan gradasi.

## 3. Tata letak dan komponen
Beranda, berurutan: nama, `h1`, satu kalimat pengantar, adegan, empat keterangan, tombol putar, daftar bab. Tidak ada tombol ajakan di pembuka. Daftar bab dan menu `Bab` di navbar dikelompokkan menurut jenjang (`Dasar`, `Menengah`, `Lanjut`) dari satu sumber di `src/bab/daftar.ts`; jenjang tanpa bab tidak ditampilkan. Di beranda, tiap kelompok menampilkan judul `h3` di atas garis pemisah penuh, garis pemisah tipis antarbaris dimulai di kanan kolom ikon agar tidak memotong benang penyambung, dan tanda panah kanan tipis di ujung baris. Tiap baris daftar bab adalah satu tautan utuh (`.bab-tautan`) ke `/bab/<slug>/`; garis bawah muncul di judulnya saat disorot. Menu `Bab` di navbar bisa digulir bila lebih tinggi dari layar. Navbar menempel di atas layar saat digulir dengan latar putih penuh selebar layar dan garis pemisah tipis.

Halaman bab, berurutan: tautan pulang, kepala bab (nomor, judul, ringkasan, menit baca), ilustrasi bila ada, isi, navigasi bab sebelum dan sesudah. Semua satu kolom. Nomor, judul, dan ringkasan di kepala bab hanya diambil dari `daftar.ts`, supaya tidak berganti saat isi selesai dimuat; `ringkas` di `isi/*.ts` tidak ditampilkan.

Isi bab ditulis sebagai data `Blok`, tanpa HTML atau markdown di dalam teks.

| `jenis` | Pakai saat | Jangan |
| --- | --- | --- |
| `paragraf` | bawaan; satu gagasan, 1 sampai 6 kalimat | menulis daftar panjang dalam kalimat |
| `subjudul` | topik berganti; maksimal 6 kata | dua subjudul berurutan tanpa isi |
| `modul` | pengganti `subjudul` untuk bab yang bagiannya bisa dibaca terpisah; `hasil` wajib, `siapkan` bila ada; daftar pilihannya dibuat otomatis di atas modul pertama | bab yang bagiannya harus dibaca berurutan; mencampurnya dengan `subjudul`; menyebut "bagian sebelumnya" di dalamnya |
| `daftar` | butir setara, urutan tidak penting | kurang dari 3 butir |
| `langkah` | urutan atau bahan yang perlu dirujuk nomornya | pilihan sejajar, misalnya Windows dan Mac: pakai `istilah` |
| `istilah` | kata asing saat pertama muncul; arti 1 sampai 3 kalimat | kata yang sudah umum |
| `prompt` | perintah yang layak disalin; 1 sampai 3 per bab. Potongan kode pendek yang bisa disalin juga memakai blok ini, asal lebarnya muat di 390px dan sudah dijalankan | contoh potongan satu kalimat: tulis di `paragraf` |
| `catatan` | satu peringatan yang berakibat bila terlewat; 1 per bab | rangkuman atau pujian |
| `cerita` | pengalaman nyata penulis; maksimal 1 per bab | cerita karangan |
| `rincian` | penjelasan tambahan yang boleh dilewati; pembaca membukanya sendiri | hal yang wajib tahu, atau peringatan data dan uang |
| `adegan` | gagasan pokok yang berubah dari waktu ke waktu; lihat bagian 4 | dua adegan berurutan |
| `geser` | satu hal bertambah selangkah demi selangkah; `ujung` mengganti "Kabur" dan "Jelas", `kendali` menamai penggesernya | hal yang urutannya tidak penting |
| `racik` | 3 sampai 5 bahan yang boleh ditambah dalam urutan apa pun | pilihan benar atau salah |
| `samar` | satu kalimat dengan 2 sampai 4 kata yang perlu dijelaskan | paragraf panjang |
| `pilih` | 2 sampai 4 keadaan sejajar, tepat satu aktif, masing-masing dengan akibatnya | pilihan benar atau salah |
| `urut` | 3 potongan yang artinya berubah menurut urutannya; `selesai` memuat balasan untuk semua urutan | urutan yang hanya punya satu jawaban |
| `setuju` | satu draf AI yang bisa dibetulkan sebelum disetujui, dan akibatnya pada orang lain | persetujuan tanpa akibat yang terlihat |
| `latihan` | tepat 1, blok terakhir bab | `contoh` yang hanya mengulang tugas |

- Isian dalam `prompt` memakai kurung siku: `[nama acara]`.
- Kalimat bawaan `racik` dan `samar` tentang perintah bisa diganti: `sisa` untuk keadaan belum lengkap, `akibat` untuk tiap kata `samar`.
- Garis tegak berwarna di sisi kiri hanya milik `prompt`. Blok lain dibedakan dengan jarak, garis mendatar `--garis`, atau tebal huruf.
- Hanya `prompt` yang punya latar. Tidak ada blok di dalam blok berlatar atau berbingkai.
- Jenis `Blok` baru hanya bila jenis di atas tidak bisa memuat isinya; ubah `tipe.ts` dan `KomponenBlok.tsx` bersama.
- Area sentuh tombol dan tautan mandiri minimal 2.75rem. Fokus papan ketik: garis 3px `--tinta`.

Bab baru: isi di `src/bab/isi/<slug>.ts`, entri di `daftar.ts`, ikon di `dataBab.ts`, `bab/<slug>/index.html` (salin dari bab lain, ganti judul, deskripsi, dan `data-bab`), dan entri `input` di `vite.config.ts`.

Ikon bab: `viewBox="0 0 96 96"`, benang masuk dan keluar di `x=48` agar tersambung ke ikon berikutnya. Kelas: `w` warna bab, `m` warna bab muda, `k` putih, `t` garis tinta, `p` garis putih. Paling banyak 6 path, tanpa gerak.

## 4. Tokoh dan ilustrasi
Satu tokoh untuk seluruh situs. Gambarnya hanya ada di `Panggung.tsx` dan `bagianTokoh.tsx`; adegan tidak menyalin tokoh, cukup mengisi surat, hasil kerja AI, dan benda lain lewat prop. Perbaikan tokoh dilakukan di sana dan berlaku di semua halaman.

- **Wajib tetap:** rambut tebal berjambul ke depan, kacamata bulat, hoodie dengan tudung, celana pendek, sandal jepit, kulit cokelat, mata titik, badan menghadap kanan. Tinggi duduk sekitar 3 kali tinggi kepala beserta rambut. Laptop di pangkuan dan bangku tetap ada selama ia duduk; keduanya hilang saat berdiri.
- **Boleh berubah:** duduk atau berdiri, sudut kedua lengan, kepala, letak mata, alis, mulut (`g-senyum` atau `g-kaget`), isi surat, hasil kerja AI, isi kedua tangan, dan satu benda besar di kanan (halaman web, ponsel). Pakaian lain perlu izin pemilik, kecuali baju kuning buatan AI di pembuka bab 2. Orang lain hanya boleh berupa siluet tanpa wajah (`.siluet`), dan hanya di `edit-video-layar`, `hubungkan-aplikasi-balai`, serta `cara-menyuruh-ai-racik`.
- **Harus beda antarbab:** jangan mengulang gabungan pose, isi tangan, dan benda kanan milik bab lain. Lihat tabel "Adegan yang sudah ada" sebelum memilih.
- **Mewarnai:** bidang rata tanpa garis tepi untuk tokoh dan AI. Bagian jauh memakai warna `-gelap`, bagian dekat memakai warna dasar. Garis tinta hanya untuk benda tipis atau putih, misalnya surat, gelas, kacamata, bangku, atau benang. Tanpa gradasi, bayangan, filter, atau tekstur, kecuali elips `.tanah` di lantai.
- **Mewarnai tempat:** beri bidang warna rata pada tempat dan benda utamanya supaya gambar tidak tampak seperti garis kosong. Pakai `.dinding`, `.kayu`, dan `.benda`; tambah `surat` di depannya bila perlu garis tepi. Putih dipakai untuk kertas dan layar. Paling banyak tiga warna netral per gambar, dan benda pokok tetap yang paling mencolok. Jangan memakai kuning untuk tempat.
- **Warna bab di adegan:** hanya untuk satu jenis benda, yaitu pokok bab itu (lihat tabel "Adegan yang sudah ada"), dengan `fill: var(--aksen)`. Bab 2: surat perintah dan alat ukurnya, serta papan di gerobak risol; bab 3: surat rencana dan tanda cek; bab 4: penanda waktu, ujung potongan, dan penunjuk aplikasi, serta bunga di gambar pembukanya; bab 5: tombol, akhiran nama file, dan benang kode; bab 6: benda izin; bab 7: alat pembetulan; bab 8: label ukuran model; bab 9: tulisan pembaca, yaitu huruf di lontong, keping di cetakan, dan mobil kiriman, serta tepi kain sambungannya; bab 10: catatan "jangan pedas" milik pembaca, dan sandal yang dicari; bab 11: hal yang sedang dicari atau ditaruh di peta; bab 12: potongan dokumen yang dibaca AI; bab 13: tool, label, dan hasil yang dibawanya (di atas papan gelap diberi tepi putih); bab 14: keterangan dari pembaca, yaitu papan pantangan, buku panduan, coretan pembetul, dan kartu "rekap kas"; bab 15: bahan dan pesan dari pembaca, yaitu kartu tugas, kain batik dan celupannya, tiket, dan corak gapura; bab 16: batas dan pengaman dari pembaca, yaitu garis selesai di bak, papan syarat selesai, penghitung batas 3, rak berkas asli, tutup gembok, palang tahan kirim, dan coretan penolak titipan; bab 17: aturan yang berlaku dan nomor sumbernya. Goresan di atasnya putih setebal 4 sampai 5, paling banyak 3 garis per surat supaya terbaca di ponsel. Surat lain tetap putih. AI dan hasil kerjanya tetap kuning di semua bab.
- **Bahu:** lengan dekat sewarna badan (`--baju`) dan pangkalnya di belakang tudung, jadi bahunya menyatu. Tepi lengan di atas badan ditunjukkan oleh `.lipatan`: garis `--baju-gelap` yang sedikit lebih lebar, dipotong bentuk badan, dan dimulai di bawah bahu. Jangan memberi lengan warna lain atau garis penuh sampai ke bahu; keduanya membuatnya tampak seperti tempelan.
- **Garis:** pakai kelas yang ada di bagian "Warna dan goresan gambar" `tokoh.css`, dengan ujung dan sudut membulat. Benang 2, wajah dan rangka 3, bangku 6; lengan, betis, dan paha adalah garis tebal, bukan bidang. Garis baru minimal 2 satuan karena di ponsel gambar mengecil menjadi separuh.
- **Bidang gambar tokoh utuh:** `viewBox="0 0 680 480"`; pada layar lebar 1 satuan = 1px. Tokoh di kiri dengan kaki di lantai `y` sekitar 455, AI di kanan atas. Benda besar di kanan memakai `x` 450 sampai 656 dan berhenti sebelum `y` 460. `CeritaLepas` boleh menggambar sampai tepi. Tulisan di surat paling banyak 4 huruf atau satu simbol, kecuali akhiran `.html`; di bendera satu huruf per bendera. Kata utuh boleh dipakai bila tulisannya sendiri yang dijelaskan, seperti di bab 9 dan 11, atau untuk menamai bagian yang belum dikenal, seperti "model" dan "aplikasi" di bab 13, asal terbaca pada lebar 390px. Gambar huruf sebagai path, bukan `<text>`: pakai `tulisan()` dari `huruf.ts`, dan tambahkan huruf yang belum ada di sana. Bendera digambar pada `y` 0 sampai 54 dan hurufnya pada `y` 8 sampai 39.

### Prop Panggung
`surat` dan `bendera` mengisi benang dan ekor. Sisanya opsional; tanpa prop itu gambarnya duduk memangku laptop.

| Prop | Isi | Catatan |
| --- | --- | --- |
| `kelas` | singkatan dua huruf, misalnya `ev` | wajib di semua adegan dan tidak boleh sama; membatasi pose dan gerak adegan itu |
| `berdiri` | tanpa bangku dan laptop | badan naik 56 satuan; `g-tubuh` mencondongkannya dengan tumpuan di kaki |
| `tangan` | benda di tangan dekat, digambar di belakang kepalan di `0 0` | kopi bila memakai `Cerita`, kepalan kosong bila memakai `KerangkaCerita`; jari memakai kelas `jari` |
| `genggam` | benda di tangan jauh, di pangkal benang | misalnya gulungan |
| `ekor` | `d` pengganti garis ekor, mulai dari `0 0` | pendekkan bila hasil kerja AI tidak menggantung di ekor |
| `ulur` | benang bisa memanjang | gerakkan `g-tali` dengan `scaleX(s)` dan `g-jarak` dengan `translate((s − 1) × 214px)` pada persen yang sama |
| `belakang`, `depan` | benda di belakang atau di depan tokoh | koordinat panggung, tidak ikut bergerak dengan benang |

### Adegan yang sudah ada
| Bab | Pose | Tangan dekat | Yang bergerak khas | Warna bab pada |
| --- | --- | --- | --- | --- |
| Beranda (`hl`) | duduk | kopi | huruf bertukar | tidak ada |
| 1 `ai-itu-apa` (`ai`) | duduk di balik meja warung mi | menukar sendok dengan sumpit | sendok dari tumpukan contoh tertinggi jatuh ke mi | kartu sumpit |
| 1 sela `dapur` (`ad`) | tanpa tokoh, penampang warung dan kios pasar | tidak ada | pesanan masuk lewat loket, sepeda kuning ke pasar lalu pulang membawa sayur, baru hidangannya keluar | kertas pesanan |
| 1 sela `peta` (`ap`) | tanpa tokoh, peta dari atas | tidak ada | rute berhenti di sungai, lalu memutar lewat jembatan | penanda posisi pembaca |
| 2 `cara-menyuruh-ai` (`mj`) | setengah badan di kios jahit | memberi pesanan, memegang pita ukur, lalu jempol | baju menelan badan, lalu mengecil sampai pas | surat pesanan dan pita ukur |
| 2 sela `bahan` (`mb`) | close-up tangan | menempel baris | kartu terisi dan berbalik | surat perintah |
| 2 sela `tanya` (`mt`) | close-up tangan | memegang benang | kertas naik turun di benang | surat jawaban |
| 2 sela `percakapan` (`mp`) | close-up tangan | menyodorkan koreksi, lalu jempol | baris bertukar, kertas memendek | catatan koreksi |
| 3 `workflow-dasar` (`wd`) | setengah badan di balik meja | tidak ada | rantang 20 tingkat bergoyang lalu roboh; empat rantang pendek datang, dibuka, dan dicek bergiliran | tanda cek |
| 3 sela `kulkas` (`wk`) | close-up tangan | mencabut dan menempel kertas | kertas menempel di pintu kulkas | catatan pantangan |
| 3 sela `timbang` (`wt`) | tanpa tokoh | tidak ada | lengan timbangan jatuh, lalu rata | telur pengganti |
| 4 `edit-video` (`ev`) | buku tulis di meja, close-up tangan | membalik halaman, lalu memindahkan satu lembar | gambar di pojok buku berganti, bunga muncul sebelum tunas, lalu urutannya dibetulkan | bunga di dalam lembar |
| 4 sela `naskah` (`en`) | wajah dari dekat, membaca keras | tidak ada | pita naskah digunting di batas waktu | penanda dan batas waktu |
| 4 sela `ujung` (`eu`) | layar ponsel, telunjuk (tanpa AI) | menggeser kedua ujung video, lalu mengetuk centang | gambar lantai di awal dan akhir jatuh ke kiri dan kanan ponsel | ujung potongan |
| 4 sela `tonton` (`et`) | close-up tangan | memegang ponsel | bilah aplikasi menutup tulisan, tulisan ditarik naik | bilah kemajuan |
| 5 `web-sederhana` (`ws`) | di balik pagar, lalu melongok dari lubang halaman | memegang benang | bagian halaman dipasang, potongan jam menutup lubang | tombol halaman |
| 5 sela `simpan` (`sw`) | close-up tangan | membalik label akhiran file | mesin fotokopi mengeluarkan kode, lalu halaman | label .html |
| 5 sela `lebar` (`sl`) | tanpa tokoh | tidak ada | tepi jendela menutup seperti gorden, isi menjadi satu kolom | tombol halaman |
| 6 `hubungkan-aplikasi` (`ha`) | setengah badan di balik meja, menghadap kiri | menarik laci | satu laci dibuka, kalender terangkat, stabilo kuning menandai tanggalnya | laci yang dibuka |
| 6 sela `kurir` (`hk`) | close-up tangan | mengantar kertas, lalu mencolokkan | kertas mengalir di kabel | colokan |
| 6 sela `kail` (`hi`) | close-up tangan | menarik benang | layang-layang terseret, daftar membentur palang, lalu pulang | palang |
| 7 `kalau-ai-salah` (`ks`) | berdiri, badan condong | menarik benang | benang kusut digulung lalu diulur lagi | gulungan benang |
| 7 sela `iuran` (`ki`) | close-up tangan | memasangkan amplop, lalu mencoret | amplop mengisi baris, satu baris tetap kosong | alat coret |
| 7 sela `ralat` (`kr`) | tanpa tokoh | tidak ada | surat ralat mampir ke tiga rumah, jarum jam berputar | surat ralat |
| 8 `model-llm` (`md`) | setengah badan di jendela | tidak ada | motor melesat, dua dari lima kardusnya jatuh di polisi tidur; pikap lewat pelan dan utuh | label ukuran S, M, L |
| 8 sela `kios` (`mk`) | dermaga, close-up tangan | mengambil mesin, lalu mengangkat ikan | satu mesin tempel dipasang di perahu, perahunya melaut sendiri dan pulang membawa ikan | label ukuran |
| 8 sela `ganti` (`mg`) | close-up tangan dan ponsel | jempol naik ke label, lalu ke pilihan model | label di atas obrolan berbalik, jawabannya memendek, ponselnya tetap | label ukuran |
| 9 `token` (`tk`) | setengah badan di balik meja dapur | tidak ada | pisau mengiris lontong bertulisan, irisannya dihitung | huruf di lontong |
| 9 sela `balasan` (`tb`) | gerbang tol, close-up tangan | memasang angka 1 di mobil | mobil lewat bergiliran, palang naik turun, lembar uang di papan hilang | mobil kiriman |
| 9 sela `batas` (`tt`) | spanduk di antara tiang, close-up tangan | menarik kain sambungan | kuas menulis sampai kainnya habis, lalu melanjutkan di kain baru | tepi kain sambungan |
| 10 `konteks` (`kt`) | setengah badan di dalam ruangan, dekat jendela | memegang benang, menempel catatan | kertas di kaca bergeser, catatan pertama keluar ke dinding, lalu ditempel lagi | catatan "jangan pedas" |
| 10 sela `ramai` (`kd`) | close-up tangan | memegang benang | sandal memenuhi teras, yang salah terambil, lalu teras dikosongkan | sandal yang dicari |
| 10 sela `pindah` (`kb`) | pos ronda malam hari, close-up tangan | menempel catatan, lalu membawa lembar ringkasan | ringkasan muncul dari tumpukan kertas, syaratnya ditempel, lalu lembarnya dipindah ke meja kosong | catatan "jangan pedas" |
| 11 `embedding` (`em`) | setengah badan di depan rak kardus | memegang kartu "HP" | kartu dicocokkan ke tiga label, pita menyambungkannya ke "ponsel", kardusnya terbuka | kartu yang dicari |
| 11 sela `cari` (`ec`) | tikar dari atas, close-up tangan | menaruh pertanyaan, lalu mengangkat catatan | pita ukur memanjang ke semua catatan, tinggal yang terpendek | catatan pertanyaan |
| 11 sela `tutup` (`eo`) | deretan toko, close-up tangan | membawa kartu "BUKA" | jalur kuning ke toko terdekat yang tutup, lalu kartu diteruskan ke warung yang buka | kartu yang dicari |
| 12 `rag` (`rg`) | setengah badan di depan mesin cuci | menekan pintu, lalu memegang saringan | tebakan dicoret, buku petunjuk terbuka di halaman E3, saringannya dikeluarkan | halaman E3 |
| 12 sela `arsip` (`rs`) | rak map, close-up tangan | mencocokkan selembar aturan | tangga beroda bergeser lalu berhenti, selembar turun ke meja | lembar yang diambil |
| 12 sela `koper` (`rk`) | bagasi bus, close-up tangan | membuka lembar sumber, lalu memegang koper | sampul terbuka, angka 2 dibandingkan dengan 1, satu koper masuk bagasi | lembar sumber |
| 13 `tool-mcp` (`tm`) | setengah badan di teras, menghadap kiri | memegang tampah kerupuk | awan datang, teropong mendongak, tampah dipindah ke teras sebelum hujan | teropong |
| 13 sela `obeng` (`to`) | dua obeng mendatar, close-up tangan | memindahkan mata obeng | pangkal segitiga ditolak lubang kotak, semua menjadi segi enam, lalu masuk | mata obeng |
| 13 sela `papan` (`tu`) | papan tulis dan kotak pos, close-up tangan | menghapus, lalu menahan selebaran | kaca pembesar lewat, 12 menjadi 21 lalu dihapus, selebaran berhenti di mulut kotak | kaca pembesar, kapur, kotak pos |
| 14 `instruksi-skill-memori` (`im`) | setengah badan di samping rak pot | menaruh papan bertiang | tiga gembor bergantian, dua menyiram kaktus, yang ketiga melewatinya | papan pantangan |
| 14 sela `bibit` (`ib`) | rak buku dan pot, close-up tangan | menaruh buku panduan | bibit terbalik ditanam ulang menurut buku yang terbuka, lalu tumbuh | buku panduan |
| 14 sela `kucing` (`ik`) | mesin makan dan kucing, close-up tangan | mencoret angka, lalu menulis penggantinya | anak kucing datang, 1 dibetulkan jadi 4, mangkuknya menyusul | spidol, coretan, dan angka 4 |
| 15 `banyak-agent` (`bp`) | setengah badan di samping rumah terbuka, menghadap kiri | memegang daftar tiga kartu | satu pel sumbu membawa lumpur sampai ke kasur, daftarnya terbagi, tiga pel bergoyang bareng | kartu tugas |
| 15 sela `batik` (`bt`) | tali jemuran dan tiga wadah, close-up tangan | mengoper kain | kelopak digambar, kain turun ke bak lalu ke panci, bunganya jadi putih | kain dan celupannya |
| 15 sela `stasiun` (`bs`) | peron, close-up tangan | menunjukkan tiket | tiga jawaban keluar, yang beda bergoyang, dua dicoret, kereta datang | tiket |
| 16 `loop-pengaman` (`lp`) | setengah badan di samping bak bening | menempel garis batas | kunci inggris mencoba tiga kali memperbaiki pipa bocor dan siku meleset sampai air pas di garis | garis dan tanda batas selesai |
| 16 sela `batas` (`lb`) | meja dan kotak berlabel sobek, close-up tangan | menerima kartu laporan | pemindai mencoba tiga sudut pada label sobek, berhenti saat papan batas 3 penuh, lalu melapor | papan batas 3 |
| 16 sela `titipan` (`lt`) | meja surat masuk dan kotak uang, close-up tangan | mencoret perintah titipan | surat ke-2 mendorong lengan AI ke kotak uang, tertahan tutup bergembok, dicoret lalu lanjut surat ke-3 | tutup bergembok dan spidol pencoret |
| 17 `praktik-rag` (`pr`) | setengah badan di samping meja berkas | bertanya, kaget, lalu memindah berkas | KTP ikut keluar dari kotak AI, berkas lama dan rahasia pindah ke kotak bergembok | map aturan 2026 |
| 17 sela `noda` (`pn`) | meja dari atas, close-up tangan | menaruh kertas ketikan baru | kata tertutup kopi terbaca sebagian, lalu terbaca utuh | kertas ketikan baru |
| 17 sela `sumber` (`ps`) | depan pagar, close-up tangan | mengetuk angka di jawaban | aturan terbuka di barisnya, lalu gerobak mengangkut sampah | nomor sumber dan lembar aturan |

### Struktur grup
Urutan di berkas menentukan yang di depan:

```
tanah
belakang
g-tubuh (hanya saat berdiri), membungkus semua sampai lengan dekat:
  lengan jauh > siku > benang > (g-jarak > layang-layang > ekor > bendera), surat, genggam, lalu kepalan tangan
  bangku, kaki, celana, laptop      (berdiri: kaki dan celana saja)
  baju
  lengan dekat: lipatan, lalu lengan atas
  kepala > leher, tudung, wajah, rambut, mata, kacamata, alis, mulut
  lengan dekat: siku > lengan bawah > g-kopi berisi benda dan kepalan     (di depan wajah supaya bisa minum)
depan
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
berdiri: bahu jauh (146, 194), bahu dekat (115, 200); badan condong ikut menambah sudut benang
```

Kalau lengan bergerak, ubah `g-benang` agar jumlah ketiganya antara −45 dan −25 derajat. Untuk tangan dekat: bahu (115, 256), panjang 58 lalu 52, dan `g-kopi` membuat jumlah ketiganya 0 bila bendanya harus tegak. Jarak bahu ke tangan paling jauh 108 (lengan jauh) dan 110 (lengan dekat).

Pose siap pakai; ambil sudutnya dari `@keyframes` di `gerak-bawaan.css` pada persen yang disebut. Untuk pose berdiri, ambil dari CSS adegan di tabel sebelumnya.
| Pose | Lengan jauh, siku, benang | Lengan dekat, siku, kopi | Kepala, mata |
| --- | --- | --- | --- |
| Mengetik | 8% | 0% | 7% |
| Menunggu, melihat AI | 19% | 0% | 20% |
| Minum | 19% | 35% (kopi), 31% (lengan) | 34% |
| Kaget, menarik benang | 51% | 47% | 48%, dengan `g-kaget` |
| Selesai | aturan "Pose akhir" | aturan "Pose akhir" | aturan "Pose akhir" |

### Membuat adegan bab
Sebelum menggambar, tulis tiga hal: masalah pembaca, kejadian fisik sehari-hari yang menggambarkannya, dan apa yang berubah di akhir. Gerak, tempat, dan bendanya lahir dari situ. Bila adegannya bisa dipindah ke bab lain tanpa janggal, atau susunan dan alurnya mirip adegan di tabel, rancang ulang. Jangan meniru gambar situs lain.

1. Tulis cerita dalam 2 sampai 4 keterangan: kata kerja tebal, lalu paling banyak 20 karakter supaya muat satu baris. Salah satu babak menunjukkan manusia memeriksa atau memutuskan. Cerita berakhir berhasil. Keterangan menyebut hal yang terlihat di gambar pada saat itu.
2. Buat `src/ilustrasi/adegan/<slug>.tsx` dengan ekspor bawaan. Kembalikan `<KerangkaCerita kelas="xx">` bila tokohnya utuh dengan gerak sendiri, `<CeritaLepas>` bila gambarnya sebuah tempat (lihat "Membuat adegan sela"), atau `<Cerita>` bila memakai gerak bawaan (duduk, mengetik, ngopi). Untuk adegan baru, jangan memakai `Cerita` supaya tidak semua bab ngopi. Nama berkas harus sama dengan slug; `HalamanBab.tsx` memuatnya sendiri di antara `.kepala-bab` dan `.isi-bab`. Bab tanpa berkas adegan tetap tampil biasa.
3. Isi `label` dengan cerita dari awal sampai akhir, 1 sampai 3 kalimat.
4. Untuk `KerangkaCerita` dan `Cerita`, isi `surat` dengan `<Surat ke={1}>` dan `<Surat ke={2}>`; kertasnya sudah digambar. Hasil kerja AI memakai `<Bendera ke={1..4} kelas="g-...">`, atau benda kuning lain di `bendera` (ikut ekor) dan `depan` (tetap di tempat).
5. Lihat dulu pose akhirnya dengan `prefers-reduced-motion: reduce`. Ceritanya harus terbaca tanpa gerak.
6. Buat `<slug>.css` di folder yang sama dan impor dari adegan. Pose akhir ditulis sebagai `.xx .g-...`, geraknya dipasang lewat `.xx.main .g-...`, dan semua `@keyframes` berawalan `xx-`, misalnya `ev-tangan`. Awalan ini wajib karena nama `@keyframes` berlaku untuk seluruh halaman. Bagian yang tidak dipasangi nama gerak akan diam.
7. Benda yang menahan atau menghalangi harus tetap terlihat saat ditahan. Lihat juga detik di sela pose, misalnya 1.8, 4.5, dan 7.3.

### Bab kaya ilustrasi
Pembaca sering hanya melihat gambarnya dan mencoba tombolnya. Inti bab harus tetap sampai. Contohnya "Cara menyuruh AI".

**Susunan:** adegan pembuka, lalu 2 sampai 3 adegan sela dan 2 sampai 3 interaksi, berselang-seling. Satu bagian isi: `subjudul`, gambar, lalu paling banyak satu paragraf pendek. Jangan ada tiga blok teks berurutan tanpa gambar, kecuali di akhir bab. Pertahankan `prompt`, `catatan`, `cerita`, dan `latihan`; penjelasan lain dipotong atau masuk `rincian`.

**Memilih yang digambar:** tulis tiap bagian menjadi satu kalimat, lalu pilih bentuknya.

| Kalimatnya berbunyi | Bentuk |
| --- | --- |
| "Mula-mula A, lalu B, akhirnya C" | adegan sela |
| "Kalau kamu melakukan X, hasilnya berubah" | interaksi |
| "X artinya Y", atau harus disalin | teks biasa |
| peringatan data atau uang | teks biasa, `catatan` |

Tiap gambar hanya untuk satu gagasan. Gambar yang tidak bisa dipahami saat teksnya ditutup harus diganti.

**Supaya tidak berulang:** paling banyak dua gambar bertokoh utuh per bab. Sisanya tempat, benda, close-up tangan, atau wajah. Bedakan analogi, arah gerak, dan benda utamanya dari adegan lain, termasuk di bab lain.

**Membuat adegan sela:**
1. Buat `src/ilustrasi/sela/<slug>-<nama>.tsx` dan `.css`. Pakai `<CeritaLepas kelas="xx" tinggi={400}>`; bidangnya 680 lebar, dan yang keluar tepi terpotong.
2. Gambar tempat dan bendanya, lalu pakai `Tangan`, `Kepala`, `Ikon`, atau `Layang` bila perlu. `Tangan` punya pose `jepit`, `genggam`, dan `jempol`, dipakai pada skala 0,9 sampai 1; untuk `jepit`, taruh `JariJepit` di belakang kertas dengan letak dan gerak yang sama. `Kepalan` hanya untuk tokoh utuh karena terlalu polos bila diperbesar. Letak di grup luar, gerak di grup `g-*` di dalamnya, seperti adegan pembuka. Ikon yang diperbesar lebih dari 1,5 kali memakai kelas `ikon sedang` atau `ikon tipis`.
3. Benda yang dibawa tangan memakai jarak dan persen yang sama dengan tangannya.
4. Gambar yang sama persis boleh diulang dengan `<use>` (id berawalan kelas adegan). Salinannya tidak mengenali kelas di luar gambarnya, jadi aturan CSS-nya jangan bergantung pada `.xx`; contohnya `.tiup` di `edit-video-ujung`.
5. Tambahkan `{ jenis: 'adegan', nama: '<slug>-<nama>' }` di isi bab, lalu catat di tabel "Adegan yang sudah ada".

### Interaksi
- Buat `src/ilustrasi/interaktif/<slug>-<nama>.tsx` yang menerima `GambarInteraktif`: `aktif`, `label`, dan `urutan` (hanya `urut`). Arti `aktif`: hal yang sudah jelas pada `geser`, `racik`, dan `samar`; pilihan yang aktif pada `pilih`; potongan yang sudah dipasang pada `urut`; `[dibetulkan, disetujui]` pada `setuju`. Kendali, teks, dan fokus sudah diurus; gambar tidak punya tombol sendiri.
- Tiap aksi mengubah gambar, bukan hanya teks: satu tanda tanya hilang, satu benda muncul. Saat semuanya lengkap, ada perubahan yang lebih besar, misalnya wajah tersenyum.
- Keadaan awal menunjukkan masalahnya. Semua aksi bisa dibatalkan, dan tidak ada jawaban salah atau nilai.
- Pakai `<Muncul saat={...}>` atau ubah `transform` bagian `g-*` di dalam kelas `interaktif`. Bagian itu bergeser sekali selama 0,5 detik, lalu diam. Jangan memakai `@keyframes` di sini.
- Selama bergeser, cerita yang sedang jalan berhenti dulu (`tahanGiliran`), sehingga tetap satu yang bergerak.
- Semua hasil sudah ditulis di `isi/*.ts`. Jangan memanggil AI atau memberi kesan bahwa AI sungguhan sedang menjawab.
- Kendalinya `button` atau `input` bawaan, tinggi minimal 2.75rem. Balasan ada di `role="status"` dan paling panjang dua baris di ponsel, sekitar 64 huruf.
- Jenis kendali baru: buat `src/bab/interaksi/<jenis>.tsx` dari `Wadah`, `Kertas`, dan `Tombol` di `Interaksi.tsx`, lalu tambahkan bentuk datanya di `tipe.ts`.

Jangan mengimpor `depan.css` di halaman bab; `main`, `h1`, dan `h2`-nya menimpa gaya bab.

Empat keterangan berganti pada 26, 46, dan 60 persen; tiga keterangan pada 33 dan 66 persen; dua keterangan pada 50 persen. Kolom kedua berlaku untuk adegan yang memakai `Cerita`.

| Persen | Gerak bawaan | Contoh "Cara menyuruh AI" (`CeritaLepas`) |
| --- | --- | --- |
| 0–26 | mengetik, surat 1 naik (13–25) | **Suruh** Jahitkan baju, ya. Surat pesanan oranye digantung, isian ukurannya kosong. |
| 26–46 | layang-layang mengibas empat kali (28, 33, 38, 43), tokoh minum | **AI menebak** Dikira-kira saja. Baju kuning dijahit, lalu menelan badan pemesan. |
| 46–60 | kaget, menarik benang | **Periksa** Lho, kok kebesaran? Pita ukur dibentangkan di bahu. |
| 60–86 | mengetik, surat 2 naik (67–76), layang-layang bereaksi (77) | **Lengkapi** Ini ukuran badanku. Isian surat terisi, baju mengecil sampai pas. |
| 86–100 | kopi diangkat | diam pada hasil yang benar |

## 5. Gerak
- Hanya `transform` dan `opacity`, lewat `@keyframes` CSS. Tidak ada `requestAnimationFrame`, `setInterval`, SMIL, kanvas, WebGL, video, Lottie, atau pustaka animasi.
- Cerita berputar sekali, 8 sampai 11 detik (bawaan 10, atur lewat `detik`), lalu diam. Tidak ada `infinite`. Di luar cerita, yang bergerak hanya gambar interaktif sesaat setelah pembaca bertindak. Tidak ada animasi saat gulir atau muncul.
- Satu halaman boleh memuat beberapa adegan, tetapi hanya satu yang bergerak pada satu waktu: yang paling terlihat di antara yang belum selesai. Yang lain diam di tempatnya. Kalau sama-sama terlihat, yang lebih atas jalan dulu; kalau pembaca menekan tombol sebuah adegan, adegan itu didahulukan.
- Aturan dasar `g-*` di CSS adalah pose akhir. Keyframes boleh berhenti sebelum 100%; sisanya kembali ke pose akhir. Dengan begitu pengguna `prefers-reduced-motion` langsung melihat hasil yang benar.
- Semua `animation-name` dipasang di bawah kelas adegan dan `.main` di dalam `@media (prefers-reduced-motion: no-preference)`. Durasi satu cerita, kurva, dan `backwards` sudah diatur untuk semua `g-*`; jangan diubah per bagian.
- Bahu, siku, dan benda yang dipegang (benang atau kopi) memakai persen yang sama di keyframes masing-masing, supaya tangan tidak lepas dari jalurnya.
- Benda muncul dengan `scale(0)` ke `scale(1)`; atur `transform-origin` di pusatnya bila tidak berada di `0 0`. Ganti ekspresi dengan `opacity` dalam jarak 1%. Untuk mengganti isi bendera, balik benderanya dengan `scaleX(0)` dan tukar `opacity` isinya tepat saat ia setipis garis.
- Awalan `g-` hanya untuk bagian yang bergerak.

Pemicunya `usePemutarCerita`, sudah dipasang di `KerangkaCerita.tsx`; adegan tidak memanggilnya sendiri. Hook memutar otomatis, menjeda saat kurang dari 40% gambar terlihat, tab tersembunyi, atau bukan gilirannya, dan mematuhi preferensi gerak. Giliran dihitung di `giliran.ts`. Kelas `main` dipasang saat bermain dan `jeda` saat dijeda; semua gerak bergantung pada dua kelas itu.

Hook menganggap cerita selesai saat gerak keterangan pertama (`.l-1`) berakhir. Keterangan itu ada di semua adegan dan lamanya selalu satu putaran, jadi gambarnya tidak perlu penanda apa pun, dengan atau tanpa benang. Karena itu jangan mengubah lama atau jeda gerak `.langkah li`.

## 6. Batas berat
Batas gambar berlaku untuk tiap adegan, bukan untuk jumlah adegan dalam satu halaman. Kerangka dan gerak bawaan dimuat sekali walaupun adegannya banyak.

| Yang diukur | Batas | Acuan saat ditulis |
| --- | --- | --- |
| Halaman tanpa ilustrasi, JS + CSS, gzip, tanpa `react-vendor` dan huruf | 13 kB | bab 12,0 sampai 13,0 kB; bab 14 paling besar, 12.970 bita setelah bab 17 masuk, jadi hampir penuh: bab berikutnya perlu mengurangi kode bersama lebih dulu. Naik dari 12 kB karena tiap bab baru menambah entri `daftar.ts`, sekitar 150 bita, ke semua halaman |
| Kerangka bersama (`KerangkaCerita`), sekali per halaman | 4,8 kB | 4,7 kB, hampir penuh |
| Gerak bawaan (`Cerita`), sekali per halaman yang memakainya | 1,5 kB | 1,3 kB |
| Isi satu adegan, gzip, JS + CSS | 2 kB | bab 2 2,0; bab 3 1,4; bab 4 1,6; bab 5 2,0; bab 6 1,9; bab 7 2,0; bab 8 2,1 (termasuk label ukuran yang dipakai kelima gambarnya); bab 9 1,7; bab 10 1,7; bab 11 1,7; bab 12 2,0; bab 13 1,9; bab 14 2,0; bab 15 2,0; bab 16 1,9; bab 17 1,9 kB |
| Bekal bab kaya ilustrasi (`muatGambar`, `Interaksi`, `ikon`, `potongan`), sekali per halaman | 6 kB | 5,5 kB; ditambah `pilih` 0,4, `urut` 0,5, `setuju` 0,5 bila dipakai |
| Satu adegan sela atau gambar interaktif, gzip, JS + CSS | 2 kB | sela 1,2 sampai 2,0; interaktif 0,7 sampai 1,5 kB; huruf untuk gambar bab 2, 9, dan 11 sampai 17 0,9 kB, dimuat sekali |
| Seluruh bab kaya ilustrasi, tanpa `react-vendor` dan huruf | 32 kB | bab 2 29,1; bab 3 25,5; bab 4 29,0; bab 6 28,5; bab 8 28,2; bab 9 27,9; bab 10 27,1; bab 11 29,0; bab 12 29,6; bab 13 30,4; bab 14 30,3; bab 15 30,4; bab 16 30,3; bab 17 30,2 kB |
| Bagian bergerak (`g-*` dan keterangan) per adegan | 35 | beranda 26; bab 2 18; bab 3 26; bab 4 10; bab 5 19; bab 6 17; bab 7 28; bab 8 20; bab 9 23; bab 10 15; bab 12 22; bab 13 20; bab 14 15; sela 8 sampai 23; interaktif 6 sampai 33 |
| Elemen bentuk SVG (`path`, `circle`, `ellipse`) per adegan | 60 | beranda 54; bab 2 46; bab 3 53; bab 4 28; bab 5 46; bab 6 44; bab 7 47; bab 8 41; bab 9 45; bab 10 38; bab 12 53; bab 13 38; bab 14 50; sela 20 sampai 55; interaktif 26 sampai 58 |
| Adegan yang bergerak bersamaan | 1 | 1 |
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
- [ ] Tiap interaksi dicoba dengan klik, sentuh, dan papan ketik; gambarnya ikut berubah dan bisa dikembalikan.
- [ ] Dengan teks ditutup, inti tiap gambar masih terbaca.
- [ ] Adegan dilihat pada 1.2, 3.9, 5.5, 8.2 detik dan setelah selesai: tangan menyambung ke benda yang dipegang. Bila ada benang, ujungnya tidak lepas dan suratnya menempel.
- [ ] Tokoh terlihat minimal sekali di bab itu, dan tempatnya berwarna.
- [ ] Pose, isi tangan, dan benda kanannya tidak sama dengan adegan bab lain.
- [ ] Bila halaman punya beberapa adegan, hanya satu yang bergerak pada satu waktu.
- [ ] Dengan `prefers-reduced-motion: reduce`, yang tampil adalah pose akhir dan tombol putar hilang.
- [ ] Tombol berurutan "Jeda", "Lanjutkan", lalu "Putar ulang" setelah cerita selesai.
- [ ] Kuning hanya pada AI dan hasilnya; warna bab hanya milik bab itu.
- [ ] Bisa dipakai dengan papan ketik, dan fokusnya terlihat.
- [ ] Teks dibaca keras sekali dan dicek dengan bagian 7.
