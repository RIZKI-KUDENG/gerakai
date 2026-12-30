import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Play, Pause } from 'lucide-react';
import {
  AUTHOR_HANDLE,
  AUTHOR_NAME,
  GITHUB_PROFILE_URL,
  GITHUB_REPO_URL,
  SOURCE_URL,
  TOC_ITEMS,
} from './data/tutorialContent';
import { useViewportActive } from './hooks/useViewportActive';
import { Header } from './components/Header';
import { ChapterRail } from './components/ChapterRail';
import { Footer } from './components/Footer';
import { StudioPlate } from './components/StudioPlate';
import { IntroShowcase } from './components/demos/IntroShowcase';
import { ToolsComparison } from './components/demos/ToolsComparison';
import { IdeationPlates } from './components/demos/IdeationPlates';
import { StoryboardingPlate } from './components/demos/StoryboardingPlate';
import { SmallAnimationsPlate } from './components/demos/SmallAnimationsPlate';
import { MultiComponentPlate } from './components/demos/MultiComponentPlate';
import { CalibrationWorkflowPlate } from './components/demos/CalibrationWorkflowPlate';
import { TheRigPlate } from './components/demos/TheRigPlate';
import { RestraintPlate } from './components/demos/RestraintPlate';

const ThreeKinetStage = lazy(() => import('./components/three/ThreeKinetStage'));

export function App() {
  const [activeSectionId, setActiveSectionId] = useState(TOC_ITEMS[0].id);
  const [heroSpin, setHeroSpin] = useState(false);

  const hero = useViewportActive<HTMLDivElement>({
    id: 'pelat-00-hero',
    localPaused: !heroSpin,
  });

  // Track active section for TOC highlight
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const sections = TOC_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 },
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a href="#konten-utama" className="skip-link visually-hidden">
        Langsung ke isi panduan
      </a>

      <Header activeSectionId={activeSectionId} />

      <section id="beranda" className="hero-section">
        <div className="hero-inner">
          <div>
            <div className="hero-kicker">
              <span>Edisi Bahasa Indonesia</span>
              <span className="hero-meta-dot" aria-hidden="true">·</span>
              <span>Estimasi baca 6 menit</span>
              <span className="hero-meta-dot" aria-hidden="true">·</span>
              <span>GerakAI</span>
            </div>
            <h1 id="konten-utama" tabIndex={-1}>
              Menganimasikan dengan AI
            </h1>
            <p className="hero-subtitle">
              Prinsip panduan pribadi tentang animasi serta bagaimana proses merancang, mengarahkan, dan menyempurnakan animasi bersama AI — disusun ringan agar tetap nyaman dibaca.
            </p>
            <div className="hero-cta-row">
              <a href="#bagian-1" className="btn btn-primary">
                <span>Mulai Membaca</span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>
              <a href="#bagian-6" className="btn">
                Coba Simulator The Rig
              </a>
            </div>
            <div className="hero-credit-bar">
              <span>
                Oleh{' '}
                <a
                  href={GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="credit-link"
                >
                  {AUTHOR_NAME} ({AUTHOR_HANDLE})
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </span>
              <span>
                Adaptasi dari{' '}
                <a href={SOURCE_URL} target="_blank" rel="noreferrer">
                  agentiquette.dev/animating
                </a>
              </span>
              <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer">
                Repositori
              </a>
            </div>
          </div>

          <div ref={hero.containerRef}>
            <StudioPlate
              className="hero-plate"
              plateNumber="PELAT 00"
              title="Figur 3D Kinet"
              badge={heroSpin ? 'Orbit 30fps' : 'Siaga · Hemat Daya'}
              showPauseControl={false}
              extraControls={
                <button
                  type="button"
                  className="btn btn-sm btn-subtle"
                  onClick={() => setHeroSpin((s) => !s)}
                >
                  {heroSpin ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
                  <span>{heroSpin ? 'Hentikan Putar' : 'Putar Otomatis'}</span>
                </button>
              }
              caption="Maskot orisinal GerakAI. Panggung 3D ini hanya merender ulang saat kursor digerakkan atau saat mode putar otomatis diaktifkan."
            >
              <Suspense
                fallback={
                  <div className="three-viewport">
                    <div className="three-fallback">Memuat figur 3D Kinet…</div>
                  </div>
                }
              >
                <ThreeKinetStage mode="hero" active={hero.isVisible} autoOrbit={heroSpin} />
              </Suspense>
            </StudioPlate>
          </div>
        </div>
      </section>

      <main className="monograph-shell">
        <article className="monograph-article">
          {/* 01 · Pengantar (Above/near fold — NOT deferred) */}
          <section id="bagian-1" className="chapter-section" aria-labelledby="h-bagian-1">
            <span className="chapter-eyebrow">Bagian 01 · Pengantar</span>
            <h2 id="h-bagian-1" className="chapter-heading">
              Belajar Bereksperimen Lewat Agen
            </h2>
            <p>
              Saya masih tergolong baru dalam hal ini, namun sepanjang beberapa minggu terakhir saya menggunakan agen AI untuk membuat berbagai hal: mulai dari video peluncuran pemasaran penuh, interaksi kecil yang menggemaskan, hingga setiap karakter animasi yang ada di seluruh panduan ini.
            </p>
            <p>
              Saya memakai <strong>Fable 5.1</strong> untuk menganimasikan hampir semuanya — dan hasilnya benar-benar menyenangkan! Saya sendiri belum sempat mencoba <strong>Astra</strong>, tetapi sudah banyak mendengar kabar baik tentang kemampuannya.
            </p>
            <p>
              Kalau kamu penasaran seperti apa contoh hasilnya, berikut delapan artefak yang pernah saya buat bersama Claude (dihadirkan ulang sebagai simulasi interaktif ringan tanpa video berat atau duplikasi elemen):
            </p>

            <IntroShowcase />
          </section>

          {/* 02 · Fable 5.1 vs After Effects & Rive */}
          <section id="bagian-2" className="chapter-section section-deferred" aria-labelledby="h-bagian-2">
            <span className="chapter-eyebrow">Bagian 02 · Perbandingan Perangkat</span>
            <h2 id="h-bagian-2" className="chapter-heading">
              Fable 5.1 vs After Effects &amp; Rive
            </h2>
            <p>
              Ya, saya pernah menggunakan <strong>Rive</strong> maupun <strong>After Effects</strong> sebelumnya. Keduanya luar biasa di ranahnya masing-masing: After Effects unggul untuk animasi sinematik berskala besar, sementara Rive sangat cocok untuk animasi karakter yang ekspresif dan lincah. Meski begitu, sejujurnya saya sangat menikmati proses menganimasikan bersama Fable 5.1.
            </p>
            <p>
              Tantangan yang muncul saat menganimasikan bersama AI sangat berbeda. Alih-alih kesulitan memikirkan skala besar, ideasi, atau cakupan proyek, sebagian besar kendala justru berputar di sekitar presisi gerak, kurva <em>easing</em>, dan detail-detail halus yang sering kali kurang dipahami oleh agen.
            </p>
            <p>
              Perangkat khusus seperti Rive dan After Effects memberimu segudang alat untuk mengaudit detail mikro tersebut. Sebaliknya, alur kerja berbasis agen menukar sebagian kendali presisi itu demi kecepatan.
            </p>
            <div className="editorial-note">
              <strong>Contoh nyata:</strong> Membuat ledakan konfeti terasa <em>sangat</em> merepotkan di Rive karena tiap partikel harus dibuat satu per satu. Dengan Fable, hal itu selesai hanya lewat satu prompt. Namun di sisi lain, agen belum punya naluri relasional — ia tidak otomatis paham bahwa ketika mata melirik mengikuti objek, kepala dan kacamata seharusnya ikut bergeser dengan proporsi berbeda untuk memperlihatkan kedalaman.
            </div>

            <ToolsComparison />
          </section>

          {/* 03 · Coming up with ideas */}
          <section id="bagian-3" className="chapter-section section-deferred" aria-labelledby="h-bagian-3">
            <span className="chapter-eyebrow">Bagian 03 · Proses Ideasi</span>
            <h2 id="h-bagian-3" className="chapter-heading">
              Mencari &amp; Mengkalibrasi Ide
            </h2>
            <p>
              Saat pertama kali belajar animasi, saya rajin menelusuri marketplace Rive dan membuka file proyek yang saya sukai — khususnya untuk membedah susunan <em>keyframe</em> dan kurva <em>bezier</em>-nya.
            </p>
            <p>
              Saya juga dengan tekun mempelajari setiap video YouTube Shorts, Instagram, dan unggahan Twitter dari Duolingo, mengamati detail geraknya dengan saksama sambil mengambil tangkapan layar frame demi frame.
            </p>
            <p>
              Untuk menyelaraskan ide, saya biasanya memulai dengan menyusun <em>moodboard</em>. Khusus untuk panduan ini (dan gaya ilustrasi saya secara umum), saya banyak terinspirasi oleh{' '}
              <a href="https://design.duolingo.com/" target="_blank" rel="noreferrer">Duolingo</a>,{' '}
              <a href="https://brilliant.org/" target="_blank" rel="noreferrer">Brilliant</a>,{' '}
              <a href="https://family.co/" target="_blank" rel="noreferrer">Family</a>, dan{' '}
              <a href="https://kurzgesagt.org/" target="_blank" rel="noreferrer">Kurzgesagt</a>.
            </p>
            <p>
              Meskipun banyak animasi saya terpicu dari karya yang saya temui secara daring, sesekali saya tetap mengalami kebuntuan ide total. Walau saya bukan penggemar berat AI generatif untuk semua hal, terkadang saya meminta Fable membuat serangkaian eksplorasi <em>lo-fi</em> acak demi memantik percikan ide baru. Setelah menambahkan konteks yang cukup — foto referensi, animasi lama, moodboard, serta gambaran umum yang diinginkan — saya membiarkan Fable bereksperimen.
            </p>
            <p>
              Sebagian besar hasilnya memang belum terasa pas (karena geraknya kurang masuk akal atau belum menceritakan kisah yang bermakna), tetapi satu-dua di antaranya kerap menjanjikan dan layak dikembangkan lebih lanjut!
            </p>

            <IdeationPlates />
          </section>

          {/* 04 · Grounding your animations */}
          <section id="bagian-4" className="chapter-section section-deferred" aria-labelledby="h-bagian-4">
            <span className="chapter-eyebrow">Bagian 04 · Kerangka Narasi</span>
            <h2 id="h-bagian-4" className="chapter-heading">
              Membumikan Animasi dengan Cerita
            </h2>
            <p>
              Menurut saya, hal yang membuat sebuah animasi terasa memikat adalah kemampuannya menceritakan kisah singkat. Pendekatan ini membantu saya merumuskan animasi dengan cara yang lebih mudah dicerna.
            </p>
            <p>
              Untuk menuturkan cerita itu, saya memecah <em>storyboard</em> atau ide menjadi beberapa babak, di mana tiap babak menangkap satu emosi atau gagasan spesifik. Bayangkan misalnya animasi selebrasi agen: kita bisa membagi emosinya menjadi <strong>antusiasme yang menanjak</strong>, <strong>melakukan selebrasi</strong>, lalu <strong>mereda kembali</strong>.
            </p>

            <StoryboardingPlate />

            <p>
              Jumlah ketukan (<em>beat</em>) atau babak sepenuhnya terserah kamu dan sangat bergantung pada format cerita yang ingin disampaikan. Hal terpenting adalah animasi tersebut diatur oleh kerangka cerita, sehingga tetap berakar pada konteks apa pun yang sedang ia dukung, perjelas, atau hidupkan.
            </p>
          </section>

          {/* 05 · Getting great results */}
          <section id="bagian-5" className="chapter-section section-deferred" aria-labelledby="h-bagian-5">
            <span className="chapter-eyebrow">Bagian 05 · Alur Kerja &amp; Iterasi</span>
            <h2 id="h-bagian-5" className="chapter-heading">
              Mendapatkan Hasil yang Memuaskan
            </h2>
            <p>
              Sekarang, setelah ide, storyboard, atau iterasi kasar tersedia, bagaimana cara membuatnya tampil benar-benar mantap?
            </p>
            <p>
              Saya mendapati bahwa hasil yang konsisten sangat bergantung pada pemahaman tentang jenis gerakan apa yang dikuasai Fable (atau AI pada umumnya), dan bagian mana yang sering membuatnya tersandung. Tidak ada jalan pintas ajaib untuk sekadar melempar satu prompt (<em>one-shot</em>) lalu berharap sempurna. Saya tetap percaya bahwa kualitas dengan niat yang kuat selalu lahir dari proses iteratif.
            </p>

            {/* 5.1 Small animations */}
            <div id="bagian-5-1" className="subchapter">
              <h3 className="subchapter-title">
                <span className="subchapter-code">5.1</span>
                <span>Animasi Kecil</span>
              </h3>
              <p>
                Fable biasanya sangat mumpuni untuk animasi berskala kecil — umumnya ketika hanya ada satu elemen utama yang bergerak di layar, seperti perubahan skala, efek muncul-tenggelam (<em>pop</em>), animasi teks berganti (<em>slot</em>), serta pengelolaan banyak partikel sekaligus.
              </p>
              <SmallAnimationsPlate />
            </div>

            {/* 5.2 Multi-component animations */}
            <div id="bagian-5-2" className="subchapter">
              <h3 className="subchapter-title">
                <span className="subchapter-code">5.2</span>
                <span>Animasi Multi-Komponen</span>
              </h3>
              <p>
                Adegan seperti ini tersusun dari beberapa elemen dan animasi yang saling bergantung pada ketepatan gerak satu sama lain untuk menceritakan kisah lebih besar, atau melibatkan perubahan tampilan yang lebih luas.
              </p>
              <p>
                Saat menanganinya, saya lebih memilih membuat storyboard di Figma terlebih dahulu, lalu meminta Fable merangkai storyboard tersebut dan mengisi celah transisinya. Karena Fable cenderung berhalusinasi di bagian tengah transisi, saya biasanya menuliskan deskripsi secara sangat preskriptif tentang bagaimana urutan geraknya harus berlangsung.
              </p>
              <MultiComponentPlate />
            </div>

            {/* 5.3 Calibrating intent */}
            <div id="bagian-5-3" className="subchapter">
              <h3 className="subchapter-title">
                <span className="subchapter-code">5.3</span>
                <span>Mengkalibrasi Niat</span>
              </h3>
              <p>
                Tentu saja, 99% dari waktu percobaan pertama Fable tidak langsung cocok persis dengan storyboard. Ada detail kecil yang melenceng, gerak terasa kurang menyatu, atau jeda aneh yang muncul karena kurangnya naluri visual. Untuk menanganinya, saya memakai beberapa alat bantu:
              </p>
              <ul>
                <li>
                  <strong>Penyesuaian kecil:</strong> Kombinasi{' '}
                  <a href="https://www.agentation.com/" target="_blank" rel="noreferrer">Agentation</a>{' '}
                  (alat tunjuk-dan-klik karya Benji Taylor yang mengubah elemen yang ditunjuk menjadi prompt) dan alat bantu dev internal yang dibuat sendiri bersama Fable, untuk menargetkan elemen serta momen waktu spesifik yang ingin diubah.
                </li>
                <li>
                  <strong>Penyesuaian besar:</strong> Jika saya sudah punya visi jelas, saya meminta Fable memakai <strong>Figma MCP</strong> untuk mengirim seluruh <em>keyframe</em> animasi ke dalam file Figma. Di atas keyframe itu saya menggambar panah dan menulis catatan. Saya memakai warna <strong>merah</strong> karena kontrasnya tinggi dan mudah terbaca oleh agen — tentu saja, jika ilustrasimu dominan merah, pakailah biru atau warna lain yang kontras.
                </li>
              </ul>

              <p>
                Di kesempatan lain, ketika menjelaskan koreksi lewat panah terasa terlalu sulit, saya menarik seluruh keyframe lewat Claude, menempelkannya sebagai SVG ke Figma menggunakan MCP, lalu mengedit titik-titik SVG tersebut secara manual memakai <em>pen tool</em>.
              </p>

              <CalibrationWorkflowPlate />
            </div>
          </section>

          {/* 06 · Creating personal tools */}
          <section id="bagian-6" className="chapter-section section-deferred" aria-labelledby="h-bagian-6">
            <span className="chapter-eyebrow">Bagian 06 · Rekayasa Presisi</span>
            <h2 id="h-bagian-6" className="chapter-heading">
              Membangun Alat Bantu Pribadi
            </h2>
            <p>
              Ketika revisi sudah terlalu rinci dan presisi untuk sekadar dijelaskan lewat prompt, saya mulai membangun alat bantu pribadi bersama agen untuk membantu pekerjaan tersebut.
            </p>
            <p>
              Tidak ada waktu yang “benar” atau “salah” untuk membuat alat bantu sendiri. Saya biasanya membangunnya saat punya kebutuhan sangat spesifik: melacak posisi keyframe tertentu untuk menambah konteks, menyetel gerak secara presisi, memahami lini masa (<em>timeline</em>) yang tumpang tindih, atau mereplikasi animasi utuh. Intinya, kapan pun saya ingin melihat atau mengunci angka pasti pada keyframe, bezier, atau animasi — di situlah alat bantu pribadi sangat membantu.
            </p>
            <p>
              <strong>Contoh: The Rig.</strong> Alat ini sangat menyenangkan untuk dibuat. Saya membangunnya guna mengkalibrasi gerak sinkron antara mata dan kacamata karakter — menetapkan secara logis kapan kacamata tetap di tengah, kapan bingkai mulai menjulur, serta seberapa besar ia mengikuti arah mata. Karena Fable kesulitan menjaga sinkronisasi itu lewat kata-kata, saya memilih menegakkan aturannya secara matematis agar mudah dikembangkan.
            </p>

            <TheRigPlate />
          </section>

          {/* 07 · A final note on exercising restraint */}
          <section id="bagian-7" className="chapter-section section-deferred" aria-labelledby="h-bagian-7">
            <span className="chapter-eyebrow">Bagian 07 · Penutup</span>
            <h2 id="h-bagian-7" className="chapter-heading">
              Catatan Penutup: Menahan Diri
            </h2>
            <p>
              Sangat mudah tergoda untuk menambahkan segudang kilauan, putaran, dan elemen yang melompat ke sana kemari (karena memang seru!).
            </p>
            <p>
              Namun penting diingat bahwa setiap elemen tambahan ikut menyumbang kebisingan visual di layar. Kebisingan ini makin berlipat ganda oleh animasi — sebab gerakan secara alami menyedot perhatian mata.
            </p>
            <p>
              Jadilah sangat selektif terhadap setiap elemen yang kamu hadirkan. Jika suatu animasi justru mengaburkan maksud utama yang ingin kamu sampaikan, berarti kamu sudah kehilangan arah cerita.
            </p>

            <RestraintPlate />
          </section>
        </article>

        <ChapterRail activeSectionId={activeSectionId} />
      </main>

      <Footer />
    </>
  );
}
export default App;
