import { useCallback, useEffect, useState, type RefObject } from 'react';

const MEDIA_KURANGI_GERAK = '(prefers-reduced-motion: reduce)';

function bacaKurangiGerak(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia(MEDIA_KURANGI_GERAK).matches;
}

/**
 * Pemutar cerita di halaman depan. Geraknya seluruhnya CSS; hook ini hanya mengurus kapan ia jalan:
 * sekali putar, jeda saat di luar layar atau tab tersembunyi, lalu benar-benar diam.
 */
export function usePemutarCerita(panggungRef: RefObject<SVGSVGElement | null>) {
  const [kurangiGerak, setKurangiGerak] = useState<boolean>(bacaKurangiGerak);
  const [bermain, setBermain] = useState<boolean>(() => !bacaKurangiGerak());
  const [dijeda, setDijeda] = useState<boolean>(false);
  const [terlihat, setTerlihat] = useState<boolean>(true);
  const [tabTersembunyi, setTabTersembunyi] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.hidden : false,
  );

  const selesai = useCallback(() => {
    setBermain(false);
    setDijeda(false);
  }, []);

  useEffect(() => {
    const panggung = panggungRef.current;
    if (!panggung) return;

    const media = window.matchMedia(MEDIA_KURANGI_GERAK);

    const saatAnimationEnd = (e: AnimationEvent) => {
      if (e.animationName === 'benang') selesai();
    };

    const saatVisibilityChange = () => {
      setTabTersembunyi(document.hidden);
    };

    const saatPreferensiGerakBerubah = () => {
      setKurangiGerak(media.matches);
      if (media.matches) selesai();
    };

    const pengamat = new IntersectionObserver(
      ([entry]) => {
        setTerlihat(entry.isIntersecting);
      },
      { threshold: 0.4 },
    );

    panggung.addEventListener('animationend', saatAnimationEnd);
    document.addEventListener('visibilitychange', saatVisibilityChange);
    media.addEventListener('change', saatPreferensiGerakBerubah);
    pengamat.observe(panggung);

    // Sinkronkan state jika preferensi atau visibilitas berubah sebelum effect berjalan.
    setKurangiGerak(media.matches);
    setTabTersembunyi(document.hidden);
    if (media.matches) selesai();

    return () => {
      panggung.removeEventListener('animationend', saatAnimationEnd);
      document.removeEventListener('visibilitychange', saatVisibilityChange);
      media.removeEventListener('change', saatPreferensiGerakBerubah);
      pengamat.disconnect();
    };
  }, [panggungRef, selesai]);

  const tekanTombol = useCallback(() => {
    if (bermain) {
      setDijeda((sebelumnya) => !sebelumnya);
    } else {
      setDijeda(false);
      setBermain(true);
    }
  }, [bermain]);

  const sedangBermain = bermain && !kurangiGerak;
  const sedangDijeda = sedangBermain && (dijeda || !terlihat || tabTersembunyi);
  const labelTombol = !sedangBermain ? 'Putar ulang' : dijeda ? 'Lanjutkan' : 'Jeda';

  return {
    sedangBermain,
    sedangDijeda,
    labelTombol,
    sembunyikanTombol: kurangiGerak,
    tekanTombol,
  };
}
