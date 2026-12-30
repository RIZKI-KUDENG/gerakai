import type { ReactNode } from 'react';

/*
 * Potongan gambar untuk adegan close-up dan gambar interaktif. Pakai langsung di dalam
 * `<g transform="translate(...) scale(...)">`.
 */

export { Kepala, Layang } from './bagianTokoh';

/** Empat jari dari `x1` sampai `x2`, bertumpuk dari telunjuk ke kelingking. */
const jari = (x1: number, x2: number) =>
  `M${x1}-26H${x2 - 4}M${x1}-9H${x2}M${x1} 8H${x2 - 2}M${x1} 25H${x2 - 9}`;

const JEMPOL = {
  jepit: 'M-46-16Q-14-34 20-12',
  genggam: 'M-44-26Q-16-38-12-2',
  jempol: 'M-42-22Q-24-42-24-74',
};

/**
 * Tangan close-up dengan manset hoodie, untuk skala 1. Jari menghadap ke kanan; putar atau
 * cerminkan lewat grup luar. `lengan` memutar lengan baju di pergelangan, dalam derajat.
 *
 * - `jepit`: tepi kertas ada di `0 0`, jempol di depannya. Taruh `<JariJepit />` di belakang kertas.
 * - `genggam`: benang lewat di `0 0`, melintang terhadap jari.
 * - `jempol`: kepalan dengan jempol ke atas.
 */
export function Tangan({ pose, lengan = 0 }: { pose: keyof typeof JEMPOL; lengan?: number }) {
  return (
    <>
      <path
        className="kulit"
        d="M-96-19C-76-22-62-37-38-37-20-37-14-28-14-14V20C-14 32-22 36-36 36-60 36-76 24-96 21Z"
      />
      {pose !== 'jepit' && (
        <>
          <path className="kulit-gelap" d="M-34-36H0Q12-20 12-8T0 34H-34Z" />
          <path className="jari besar" d={jari(-26, 6)} />
        </>
      )}
      <path className="jari jempol gelap" d={JEMPOL[pose]} />
      <path className="jari jempol" d={JEMPOL[pose]} />
      <g transform={`translate(-88 1) rotate(${lengan})`}>
        <path className="baju" d="M0-30H-340V30H0Z" />
        <path className="baju-gelap" d="M-14-33H4Q10-33 10-27V27Q10 33 4 33H-14Z" />
      </g>
    </>
  );
}

/** Jari di balik kertas untuk pose `jepit`. Letak dan geraknya sama persis dengan tangannya. */
export function JariJepit() {
  return <path className="jari besar gelap" d={jari(-30, 14)} />;
}

/**
 * Untuk gambar interaktif: isinya muncul saat `saat` benar dan mengecil hilang saat salah.
 * Taruh letaknya di `<g transform>` luar.
 */
export function Muncul({ saat, children }: { saat: boolean; children: ReactNode }) {
  return <g className={saat ? 'g-muncul ya' : 'g-muncul'}>{children}</g>;
}
