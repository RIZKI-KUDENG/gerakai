import { useEffect, useRef, useState, type RefObject } from 'react';
import { aturGiliran, ikutGiliran, mintaGiliran, type Peserta } from './giliran';

const media = window.matchMedia('(prefers-reduced-motion: reduce)');

/**
 * Pemutar satu cerita. Geraknya seluruhnya CSS; hook ini hanya mengurus kapan ia jalan: sekali
 * putar, jeda saat di luar layar, tab tersembunyi, atau bukan gilirannya, lalu benar-benar diam.
 */
export function usePemutarCerita(panggungRef: RefObject<SVGSVGElement | null>) {
  const [kurangiGerak, setKurangiGerak] = useState(media.matches);
  const [bermain, setBermain] = useState(!media.matches);
  const [dijeda, setDijeda] = useState(false);
  const [terlihat, setTerlihat] = useState(false);
  const [giliran, setGiliran] = useState(false);
  const refPeserta = useRef<Peserta | null>(null);

  useEffect(() => {
    const panggung = panggungRef.current;
    if (!panggung) return;

    const peserta: Peserta = {
      elemen: panggung,
      rasio: 0,
      siap: false,
      kabari(dapatGiliran, tampak) {
        setGiliran(dapatGiliran);
        setTerlihat(tampak);
      },
    };
    refPeserta.current = peserta;
    const keluar = ikutGiliran(peserta);

    const selesai = () => {
      setBermain(false);
      setDijeda(false);
    };

    // Benang selalu bergerak sampai akhir cerita, apa pun nama @keyframes-nya di adegan itu.
    const saatAnimationEnd = (e: AnimationEvent) => {
      if ((e.target as Element).classList.contains('g-benang')) selesai();
    };

    const saatPreferensiGerakBerubah = () => {
      setKurangiGerak(media.matches);
      if (media.matches) selesai();
    };

    panggung.addEventListener('animationend', saatAnimationEnd);
    media.addEventListener('change', saatPreferensiGerakBerubah);

    return () => {
      panggung.removeEventListener('animationend', saatAnimationEnd);
      media.removeEventListener('change', saatPreferensiGerakBerubah);
      keluar();
    };
  }, [panggungRef]);

  const siap = bermain && !dijeda;

  useEffect(() => {
    if (!refPeserta.current) return;
    refPeserta.current.siap = siap;
    aturGiliran();
  }, [siap]);

  // Terlihat dan belum selesai, tetapi cerita lain sedang jalan.
  const menunggu = siap && terlihat && !giliran;

  const tekanTombol = () => {
    const akanJalan = !siap || menunggu;
    setBermain(true);
    setDijeda(!akanJalan);
    if (akanJalan && refPeserta.current) mintaGiliran(refPeserta.current);
  };

  return {
    sedangBermain: bermain,
    sedangDijeda: bermain && !(siap && giliran),
    labelTombol: !bermain ? 'Putar ulang' : dijeda ? 'Lanjutkan' : menunggu ? 'Putar' : 'Jeda',
    sembunyikanTombol: kurangiGerak,
    tekanTombol,
  };
}
