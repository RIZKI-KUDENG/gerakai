/**
 * Giliran bergerak: dari semua cerita di satu halaman, hanya satu yang jalan pada satu waktu,
 * yaitu yang paling terlihat di antara yang belum selesai dan tidak dijeda.
 */
export type Peserta = {
  elemen: Element;
  /** Bagian gambar yang terlihat, 0 sampai 1. */
  rasio: number;
  /** Belum selesai dan tidak dijeda pembaca. */
  siap: boolean;
  kabari: (dapatGiliran: boolean, terlihat: boolean) => void;
};

/** Kurang dari ini dianggap tidak terlihat. */
const BATAS_TERLIHAT = 0.4;

const peserta = new Set<Peserta>();
let jalan: Peserta | undefined;
/** Yang tombolnya terakhir ditekan pembaca; didahulukan selama masih terlihat. */
let diminta: Peserta | undefined;
/** Terisi selama gambar interaktif sedang bergeser. */
let tahan: number | undefined;

/** Selisih kecil diabaikan supaya giliran tidak melompat bolak-balik saat halaman digulir. */
function nilai(p: Peserta) {
  return Math.round(p.rasio * 5) + (p === jalan ? 0.5 : 0) + (p === diminta ? 10 : 0);
}

export function aturGiliran() {
  if (diminta && diminta.rasio < BATAS_TERLIHAT) diminta = undefined;
  jalan = document.hidden || tahan
    ? undefined
    : [...peserta]
        .filter((p) => p.siap && p.rasio >= BATAS_TERLIHAT)
        .sort(
          (a, b) =>
            nilai(b) - nilai(a) ||
            // Sama-sama terlihat: yang lebih atas di halaman jalan lebih dulu.
            (a.elemen.compareDocumentPosition(b.elemen) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1),
        )[0];
  for (const p of peserta) p.kabari(p === jalan, p.rasio >= BATAS_TERLIHAT);
}

/** Satu pengamat untuk semua, supaya giliran dihitung sekali setelah semua angkanya baru. */
const pengamat = new IntersectionObserver(
  (catatan) => {
    for (const c of catatan) {
      for (const p of peserta) if (p.elemen === c.target) p.rasio = c.intersectionRatio;
    }
    aturGiliran();
  },
  { threshold: [0, 0.2, BATAS_TERLIHAT, 0.6, 0.8, 1] },
);

document.addEventListener('visibilitychange', aturGiliran);

export function mintaGiliran(p: Peserta) {
  diminta = p;
  aturGiliran();
}

/** Pembaca mengubah gambar interaktif: cerita lain berhenti dulu sampai gesernya selesai. */
export function tahanGiliran() {
  window.clearTimeout(tahan);
  tahan = window.setTimeout(() => {
    tahan = undefined;
    aturGiliran();
  }, 700);
  aturGiliran();
}

export function ikutGiliran(p: Peserta) {
  peserta.add(p);
  pengamat.observe(p.elemen);
  return () => {
    pengamat.unobserve(p.elemen);
    peserta.delete(p);
    aturGiliran();
  };
}
