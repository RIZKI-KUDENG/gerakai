import type { ReactNode } from 'react';

/*
 * Potongan gambar yang dipakai bersama. Panggung merangkainya menjadi tokoh utuh; adegan close-up
 * memakainya langsung di dalam `<g transform="translate(...) scale(...)">`.
 */

/** Kepala, titik `0 0` di pangkal leher. Wajahnya diatur `g-mata`, `g-alis`, `g-senyum`, `g-kaget`. */
export function Kepala() {
  return (
    <>
      <path className="kulit-gelap leher" d="M0 0 4-24" />
      <path
        className="baju-gelap tudung"
        d="M-32 12C-34-6-18-14-2-10 12-8 22 0 24 10 8 20-16 22-32 12Z"
      />
      <path
        className="kulit"
        d="M-26-66C-26-98 0-108 20-104 42-100 48-84 47-70L55-54Q56-49 48-48C48-28 36-16 16-16-10-16-26-36-26-66Z"
      />
      <circle className="kulit" cx="-20" cy="-54" r="10" />
      <path className="garis-tipis" d="M-23-57q5-2 5 5" />
      <g>
        <path
          className="rambut"
          d="M-24-58C-46-66-50-104-26-118-20-138 14-144 30-132 52-138 66-116 54-98 40-84 14-92 2-90-2-78-10-76-14-66Z"
        />
      </g>
      <g className="g-mata">
        <circle className="tinta" cx="20" cy="-62" r="3.500" />
        <circle className="tinta" cx="43" cy="-62" r="3.200" />
      </g>
      <g>
        <path
          className="kacamata"
          d="M7-62a12 12 0 1 0 24 0a12 12 0 1 0-24 0M36-62a10 11 0 1 0 20 0a10 11 0 1 0-20 0M31-63q3-3 5 0M7-64-18-58"
        />
      </g>
      <g className="g-alis">
        <path className="garis" d="M12-80q7-5 14-1M38-81q6-4 11 1" />
      </g>
      <path className="garis g-senyum" d="M22-34q10 9 20-1" />
      <ellipse className="tinta g-kaget" cx="33" cy="-32" rx="4.500" ry="5.500" />
    </>
  );
}

/** Layang-layang, titik `0 0` di tengah rangka. Ekornya mulai dari `0 64`. */
export function Layang() {
  return (
    <>
      <path className="kertas" d="M0-58 48-10 0 64-48-10Z" />
      <path className="kertas muda" d="M0-58-48-10 0 64Z" />
      <path className="rangka" d="M0-58V64M-48-10Q0-34 48-10" />
    </>
  );
}

/** Kepalan tangan dekat, titik `0 0` di tengah telapak. */
export function Kepalan() {
  return (
    <path
      className="kulit"
      d="M-8-10Q-8-14-3-14H5Q13-14 13-5V2Q13 11 3 11H-3Q-8 11-8 6Z"
    />
  );
}

/** Tangan dan lengan baju untuk close-up. Lengan ditarik dari pergelangan `dari` sampai `ke` di luar bidang. */
export function Tangan({
  dari = '3 15',
  ke,
  children,
}: {
  dari?: string;
  ke: string;
  children?: ReactNode;
}) {
  return (
    <>
      <path className="baju-dekat lengan" d={`M${dari} ${ke}`} />
      {children}
      <Kepalan />
    </>
  );
}

/**
 * Untuk gambar interaktif: isinya muncul saat `saat` benar dan mengecil hilang saat salah.
 * Taruh letaknya di `<g transform>` luar.
 */
export function Muncul({ saat, children }: { saat: boolean; children: ReactNode }) {
  return <g className={saat ? 'g-muncul ya' : 'g-muncul'}>{children}</g>;
}
