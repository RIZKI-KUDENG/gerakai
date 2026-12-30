/**
 * Pemutar cerita di halaman depan. Geraknya seluruhnya CSS; berkas ini hanya mengurus kapan ia jalan:
 * sekali putar, jeda saat di luar layar atau tab tersembunyi, lalu benar-benar diam.
 */
const panggung = document.querySelector<SVGSVGElement>('.panggung');
const cerita = document.querySelector<HTMLElement>('.cerita');
const tombol = document.querySelector<HTMLButtonElement>('.putar');
const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)');

if (panggung && cerita && tombol) {
  let bermain = true;
  let dijeda = false;
  let terlihat = true;

  const perbarui = () => {
    cerita.classList.toggle('main', bermain);
    cerita.classList.toggle('jeda', bermain && (dijeda || !terlihat || document.hidden));
    tombol.textContent = !bermain ? 'Putar ulang' : dijeda ? 'Lanjutkan' : 'Jeda';
    tombol.hidden = kurangiGerak.matches;
  };

  const selesai = () => {
    bermain = false;
    dijeda = false;
    perbarui();
  };

  // Semua bagian memakai durasi yang sama; penanda ini selesai bersama yang lain.
  panggung.addEventListener('animationend', (e) => {
    if (e.animationName === 'benang') selesai();
  });

  tombol.addEventListener('click', () => {
    if (bermain) dijeda = !dijeda;
    else bermain = true;
    perbarui();
  });

  new IntersectionObserver(
    ([e]) => {
      terlihat = e.isIntersecting;
      perbarui();
    },
    { threshold: 0.4 },
  ).observe(panggung);

  document.addEventListener('visibilitychange', perbarui);
  kurangiGerak.addEventListener('change', () => (kurangiGerak.matches ? selesai() : perbarui()));

  if (kurangiGerak.matches) selesai();
  else perbarui();
}
