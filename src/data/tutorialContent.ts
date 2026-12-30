export const GITHUB_PROFILE_URL = 'https://github.com/RIZKI-KUDENG';
export const GITHUB_REPO_URL = 'https://github.com/RIZKI-KUDENG/gerakai';
export const GITHUB_ISSUES_URL = 'https://github.com/RIZKI-KUDENG/gerakai/issues';
export const AUTHOR_NAME = 'M Rizki Arya Nanda';
export const AUTHOR_HANDLE = '@RIZKI-KUDENG';
export const SOURCE_URL = 'https://www.agentiquette.dev/animating';

export interface TocItem {
  id: string;
  num: string;
  label: string;
}

export const TOC_ITEMS: TocItem[] = [
  { id: 'bagian-1', num: '01', label: 'Pengantar & Galeri Karya' },
  { id: 'bagian-2', num: '02', label: 'Fable 5.1 vs AE & Rive' },
  { id: 'bagian-3', num: '03', label: 'Mencari & Mengkalibrasi Ide' },
  { id: 'bagian-4', num: '04', label: 'Membumikan dengan Cerita' },
  { id: 'bagian-5', num: '05', label: 'Mendapatkan Hasil Terbaik' },
  { id: 'bagian-6', num: '06', label: 'Alat Bantu Pribadi & The Rig' },
  { id: 'bagian-7', num: '07', label: 'Catatan Penutup: Menahan Diri' },
  { id: 'catatan-kaki', num: '08', label: 'Catatan Kaki' },
];

export interface ShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  model: string;
  kind: 'jams' | 'orb' | 'lanyard' | 'feedback' | 'bloat' | 'trace' | 'workspace' | 'presence';
  description: string;
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'show-jams',
    title: 'Film Peluncuran Ando Jams',
    subtitle: 'Ritme tipografi & peluncuran produk',
    model: 'Fable',
    kind: 'jams',
    description:
      'Adaptasi visual ringan dari film peluncuran Ando Jams yang dibuat dengan Fable — menonjolkan tempo ritmis dan energi peluncuran.',
  },
  {
    id: 'show-orb',
    title: 'Bola Prediksi dari Fundamentals',
    subtitle: 'Pulse konsentris berirama tenang',
    model: 'Fable',
    kind: 'orb',
    description:
      'Bola prediksi interaktif dari bab Fundamentals yang dibangun dengan Fable untuk memvisualisasikan fokus prediksi secara halus.',
  },
  {
    id: 'show-lanyard',
    title: 'Lanyard Sambutan Ando',
    subtitle: 'Kartu gantung dengan efek kemiringan',
    model: 'Fable',
    kind: 'lanyard',
    description:
      'Gerakkan kursor di atas kartu untuk merasakan efek kemiringan perspektif seperti lanyard sambutan Ando yang dibuat bersama Fable.',
  },
  {
    id: 'show-feedback',
    title: 'Catatan Tempel Umpan Balik RevisionDojo',
    subtitle: 'Sticky notes tersemat di atas prototipe',
    model: 'Sonnet',
    kind: 'feedback',
    description:
      'Visualisasi umpan balik pengguna RevisionDojo yang disematkan sebagai catatan tempel di atas rangka prototipe — dibangun dengan Sonnet.',
  },
  {
    id: 'show-bloat',
    title: 'Content Bloat: Relevan vs Tidak Relevan',
    subtitle: 'Menyaring sinyal dari tumpukan informasi',
    model: 'Fable',
    kind: 'bloat',
    description:
      'Studi kasus RevisionDojo: item yang relevan mengunci rapi ke pusat perhatian, sementara item yang tidak relevan meredup dan menyingkir.',
  },
  {
    id: 'show-trace',
    title: 'Jejak Konteks: Apa yang Dibaca Agen Pertama',
    subtitle: 'Mode terang/gelap & langkah yang bisa dibuka',
    model: 'Fable',
    kind: 'trace',
    description:
      'Simulasi interaktif pembacaan konteks agen. Coba ganti mode terang/gelap atau klik tiap langkah untuk melihat urutannya.',
  },
  {
    id: 'show-workspace',
    title: 'Diagram Workspace: Satu Loop yang Terpecah',
    subtitle: 'Kolaborasi terhubung vs bekerja terpisah',
    model: 'Fable',
    kind: 'workspace',
    description:
      '“Workspace adalah satu loop; bekerja bersama terasa lebih baik. Namun orang-orang kerap terpecah ke dalam tugas masing-masing.”',
  },
  {
    id: 'show-presence',
    title: 'Presence: Sisi Jauh Terus Bekerja',
    subtitle: 'Bola dunia wireframe 3D hemat daya',
    model: 'Opus',
    kind: 'presence',
    description:
      'Pratinjau 3D ringan bola dunia wireframe yang terus berputar pelan saat aktif di layar dan otomatis berhenti di luar viewport.',
  },
];

export interface MoodboardItem {
  id: string;
  name: string;
  url: string;
  trait: string;
  description: string;
  theme: 'duo' | 'brilliant' | 'family' | 'kurz';
}

export const MOODBOARD_ITEMS: MoodboardItem[] = [
  {
    id: 'duo',
    name: 'Duolingo',
    url: 'https://design.duolingo.com/',
    trait: 'Ekspresif & kenyal',
    description: 'Bentuk geometris tegas dengan squash-and-stretch ceria yang langsung terbaca dalam sekejap.',
    theme: 'duo',
  },
  {
    id: 'brilliant',
    name: 'Brilliant',
    url: 'https://brilliant.org/',
    trait: 'Intuitif & presisi',
    description: 'Gerak matematis yang menjelaskan konsep abstrak melalui relasi visual sederhana.',
    theme: 'brilliant',
  },
  {
    id: 'family',
    name: 'Family',
    url: 'https://family.co/',
    trait: 'Halus & taktil',
    description: 'Transisi antarmuka yang terasa fisik, tenang, dan konsisten di setiap interaksi.',
    theme: 'family',
  },
  {
    id: 'kurz',
    name: 'Kurzgesagt',
    url: 'https://kurzgesagt.org/',
    trait: 'Berlayer & naratif',
    description: 'Komposisi ilustrasi kaya kedalaman yang memandu mata mengikuti alur cerita.',
    theme: 'kurz',
  },
];

export interface CharacterBeat {
  id: string;
  num: string;
  name: string;
  desc: string;
  animClass: string;
  picked?: boolean;
}

export const CHARACTER_BEATS: CharacterBeat[] = [
  {
    id: 'b1',
    num: '01',
    name: 'Ganti Bentuk',
    desc: 'Berpindah cepat antara prisma, berlian, oktagon, pentagon, lalu kembali lagi.',
    animClass: 'beat-shape',
  },
  {
    id: 'b2',
    num: '02',
    name: 'Putaran Piringan',
    desc: 'Mengambil ancang-ancang, berputar cepat hingga pipih seperti piringan, lalu kembali agak pusing.',
    animClass: 'beat-spin',
  },
  {
    id: 'b3',
    num: '03',
    name: 'Balon Mengembang',
    desc: 'Menarik napas menjadi balon besar, melayang ke atas, lalu mengempis kembali ke bentuk awal.',
    animClass: 'beat-balloon',
  },
  {
    id: 'b4',
    num: '04',
    name: 'Salto Penuh',
    desc: 'Melompat dan berbalik satu putaran penuh memperlihatkan punggung polos, lalu mendarat bergoyang.',
    animClass: 'beat-flip',
  },
  {
    id: 'b5',
    num: '05',
    name: 'Pantulan Karet',
    desc: 'Memantul seperti bola karet dengan tinggi pantulan yang mengecil hingga diam.',
    animClass: 'beat-rubber',
  },
  {
    id: 'b6',
    num: '06',
    name: 'Bersin Kacamata',
    desc: 'Menarik napas ke belakang, lalu bersin ke depan sampai kacamata ikut memantul.',
    animClass: 'beat-sneeze',
  },
  {
    id: 'b7',
    num: '07',
    name: 'Lompatan Roket',
    desc: 'Berjongkok rendah, meluncur tinggi seperti roket, melayang sebentar, lalu mendarat dengan squash.',
    animClass: 'beat-rocket',
  },
  {
    id: 'b8',
    num: '08',
    name: 'Ayunan Metronom',
    desc: 'Berayun ke kiri dan kanan dari poros di atas seperti metronom, berhenti tipis di tiap ujung.',
    animClass: 'beat-metronome',
    picked: true,
  },
];

export interface PromptPreset {
  id: string;
  text: string;
  label: string;
  duration: string;
  slotDuration: string;
  easing: string;
}

export const SMALL_ANIM_PROMPTS: PromptPreset[] = [
  {
    id: 'p1',
    text: '“Buat berdurasi 0,5 detik dengan ease-in-out.”',
    label: '0.5s ease-in-out',
    duration: '0.9s',
    slotDuration: '2.6s',
    easing: 'ease-in-out',
  },
  {
    id: 'p2',
    text: '“Gunakan gaya animasi dari portofolio saya — atau rujuk easing yang saya pakai di bagian sebelah.”',
    label: 'Referensi easing konsisten',
    duration: '1.35s',
    slotDuration: '3.2s',
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
  {
    id: 'p3',
    text: '“Kurang berenergi, saya ingin kurva bezier yang naiknya lebih agresif.”',
    label: 'Ramp-up agresif',
    duration: '1.15s',
    slotDuration: '2.8s',
    easing: 'cubic-bezier(0.68, -0.2, 0.25, 1.3)',
  },
  {
    id: 'p4',
    text: '“Pakai gerakan pantul khas Apple (Apple bounce).”',
    label: 'Pegas pantul Apple',
    duration: '1.45s',
    slotDuration: '3.2s',
    easing: 'var(--ease-spring)',
  },
  {
    id: 'p5',
    text: '“Harus terasa lebih lambat.”',
    label: 'Tempo lebih tenang (2.2s)',
    duration: '2.2s',
    slotDuration: '5.2s',
    easing: 'ease-in-out',
  },
  {
    id: 'p6',
    text: '“Rekam sendiri lalu kritik tiap ketukan (beat) dibandingkan dengan contoh ini.”',
    label: 'Review & audit ketukan',
    duration: '1.6s',
    slotDuration: '3.6s',
    easing: 'var(--ease-bounce)',
  },
];

export const FOOTNOTES = [
  {
    id: 'fn1',
    text: 'Panduan ini masih jauh dari kata selesai, namun capaian yang berhasil dieksplorasi hanya dalam beberapa minggu bereksperimen terasa sangat menginspirasi.',
  },
  {
    id: 'fn2',
    text: 'Ini juga bukan panduan menyeluruh tentang seluruh teori animasi; fokus utamanya adalah bagaimana AI digunakan untuk mengartikulasikan animasi tersebut melalui poin-poin permukaan yang paling penting.',
  },
  {
    id: 'fn3',
    text: 'Menjadi “mahir” dalam animasi tetap membutuhkan banyak latihan dan kepekaan mengamati. Memperhatikan cara benda bergerak, perasaan yang ditimbulkannya, dan alasan mengapa ia bergerak adalah cara terbaik untuk membangun dasar yang kuat.',
  },
];

export const CHAPTER_MARKDOWN = `# GerakAI — Menganimasikan dengan AI

Prinsip dan alur kerja membuat animasi bersama AI.
Diadaptasi ke bahasa Indonesia oleh ${AUTHOR_NAME} (${GITHUB_PROFILE_URL}) dari ${SOURCE_URL}.

## 01. Pengantar
Saya masih tergolong baru di bidang ini, namun selama beberapa minggu terakhir saya menggunakan agen untuk membuat berbagai hal: mulai dari video peluncuran pemasaran penuh, interaksi kecil yang menggemaskan, hingga setiap karakter bergerak di panduan ini. Saya menggunakan Fable 5.1 untuk menganimasikan hampir semuanya — belum sempat mencoba Astra, meski banyak mendengar kabar baik tentangnya.

## 02. Fable 5.1 vs After Effects & Rive
After Effects sangat unggul untuk animasi sinematik berskala besar, sedangkan Rive kuat untuk karakter yang ekspresif. Masalah yang dihadapi saat menganimasikan bersama AI sangat berbeda: alih-alih kesulitan di ideasi atau skala besar, hambatan terbesarnya ada pada presisi gerak, easing, dan detail granular. Alur agen menukar sebagian kontrol presisi itu demi kecepatan. Misalnya, membuat konfeti di Rive merepotkan karena partikel harus dibuat satu per satu; bersama Fable cukup satu prompt. Sebaliknya, agen tidak memiliki naluri relasional: saat mata mengikuti objek, kepala dan kacamata seharusnya ikut mengikuti dengan porsi berbeda agar terasa berdimensi.

## 03. Mencari & Mengkalibrasi Ide
Awalnya saya mempelajari proyek di marketplace Rive (khususnya keyframe dan kurva bezier) serta menelaah video pendek Duolingo frame demi frame. Inspirasi utama moodboard saya berasal dari Duolingo, Brilliant, Family, dan Kurzgesagt. Saat mengalami kebuntuan ide, saya memberi banyak konteks (foto referensi, animasi lama, moodboard) lalu membiarkan Fable menghasilkan beberapa eksplorasi lo-fi untuk memantik inspirasi.

## 04. Membumikan Animasi dengan Cerita
Setiap animasi terasa hidup ketika menceritakan kisah pendek yang dibagi menjadi beberapa babak atau ketukan emosi — contohnya selebrasi agen: antusiasme menanjak -> melakukan selebrasi -> mereda/pusing. Kerangka cerita mengatur dan membumikan fungsi animasi.

## 05. Mendapatkan Hasil Terbaik
Tidak ada sihir satu kali prompt (one-shot). Hasil yang konsisten datang dari memahami apa yang dikuasai AI dan apa yang sering meleset.
- Animasi kecil (1 elemen: skala, pop, slot, partikel) mudah diarahkan dengan contoh prompt yang spesifik soal durasi, easing, referensi, dan review tiap beat.
- Animasi multi-komponen sebaiknya dibuat storyboard-nya dulu di Figma agar agen tidak berhalusinasi di antara transisi.
- Mengkalibrasi niat: 99% percobaan pertama butuh revisi. Untuk koreksi kecil gunakan Agentation dan alat bantu dev pribadi. Untuk koreksi besar gunakan Figma MCP untuk menaruh keyframe ke Figma lalu anotasi dengan panah kontras tinggi (merah, atau biru bila ilustrasi dominan merah), atau edit titik SVG langsung memakai pen tool.

## 06. Membangun Alat Bantu Pribadi — The Rig
Ketika revisi menjadi terlalu presisi untuk dijelaskan lewat prompt, bangun alat bantu pribadi untuk melihat dan mengunci angka pasti pada keyframe dan bezier. Contohnya The Rig: aturan matematis yang menyinkronkan posisi mata dan kacamata (tinggi kacamata: naik 8 / sejajar / turun 8; posisi tengah: -8.0 penuh / zona mati ±2.3 / +8.0 penuh).

## 07. Catatan Penutup: Menahan Diri
Mudah sekali tergoda menambahkan kilauan dan putaran di mana-mana karena memang menyenangkan. Namun tiap elemen baru menambah kebisingan visual, dan gerak secara alami menyedot perhatian. Bersikap selektiflah: jika suatu gerak justru mengurangi maksud yang ingin disampaikan, maka kita sudah kehilangan arah.
`;
