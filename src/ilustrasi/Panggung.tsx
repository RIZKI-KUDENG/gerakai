import type { ReactNode, RefObject } from 'react';

const BADAN =
  'M103 344C97 312 98 276 107 256 116 236 156 232 164 252 171 280 167 316 164 344Z';

/** Letak tiap bendera di garis ekor, dari yang paling dekat dengan layang-layang. */
const LETAK_BENDERA = [
  'translate(40 17) rotate(4)',
  'translate(94 28) rotate(9)',
  'translate(147 47) rotate(17)',
  'translate(198 77) rotate(24)',
];

/** Satu bendera hasil kerja AI. `kelas` memberi nama gerak, misalnya `g-h`. */
export function Bendera({
  ke,
  kelas,
  children,
}: {
  ke: 1 | 2 | 3 | 4;
  kelas: string;
  children: ReactNode;
}) {
  return (
    <g transform={LETAK_BENDERA[ke - 1]}>
      <g className={kelas}>
        <path
          className={ke % 2 === 0 ? 'kertas muda' : 'kertas'}
          d="M-24 0H24L22 54 0 47-22 54Z"
        />
        {children}
      </g>
    </g>
  );
}

/** Surat perintah di benang: 1 naik lebih dulu, 2 perbaikannya. Isinya digambar dalam koordinat benang. */
export function Surat({
  ke,
  kelas = 'surat',
  children,
}: {
  ke: 1 | 2;
  kelas?: string;
  children: ReactNode;
}) {
  return (
    <g className={`g-surat-${ke}`}>
      <path className={kelas} d={ke === 1 ? 'M112-9h50v30h-50Z' : 'M48-9h50v30H48Z'} />
      {children}
    </g>
  );
}

/**
 * Lengan dekat digambar tiga kali dengan sendi yang sama: lipatan baju dan lengan atas di belakang
 * tudung supaya bahunya menyatu, lalu lengan bawah di depan wajah supaya gelasnya bisa diminum.
 */
function LenganDekat({ atas, bawah }: { atas?: ReactNode; bawah?: ReactNode }) {
  return (
    <g transform="translate(115 256)">
      <g className="g-lengan-dekat">
        {atas}
        {bawah && (
          <g transform="translate(0 58)">
            <g className="g-siku-dekat">{bawah}</g>
          </g>
        )}
      </g>
    </g>
  );
}

type PanggungProps = {
  refPanggung: RefObject<SVGSVGElement | null>;
  /** Cerita lengkap untuk pembaca layar. */
  label: string;
  surat: ReactNode;
  bendera: ReactNode;
};

/** Satu-satunya gambar tokoh, benang, dan layang-layang. Adegan hanya mengisi surat dan bendera. */
export function Panggung({ refPanggung, label, surat, bendera }: PanggungProps) {
  return (
    <svg
      ref={refPanggung}
      className="panggung"
      viewBox="0 0 680 480"
      role="img"
      aria-label={label}
    >
      <ellipse className="tanah" cx="160" cy="462" rx="128" ry="7" />

      {/* Lengan jauh: memegang benang */}
      <g transform="translate(146 250)">
        <g className="g-lengan-jauh">
          <path className="baju-gelap lengan" d="M0 0V54" />
          <g transform="translate(0 54)">
            <g className="g-siku-jauh">
              <path className="baju-gelap lengan" d="M0 0V40" />
              <g transform="translate(0 54)">
                <g className="g-benang">
                  <path className="benang" d="M0 0Q110 16 214 0" />

                  <g transform="translate(214 0) rotate(20)">
                    <g className="g-layang">
                      {/* Ekor: hasil kerja AI. Bendera menggantung di garis ini. */}
                      <g transform="translate(0 64) rotate(17)">
                        <g className="g-ekor">
                          <path className="benang" d="M0 0C40 34 120 22 214 88" />
                          {bendera}
                        </g>
                      </g>
                      {/* Layang-layang: AI */}
                      <path className="kertas" d="M0-58 48-10 0 64-48-10Z" />
                      <path className="kertas muda" d="M0-58-48-10 0 64Z" />
                      <path className="rangka" d="M0-58V64M-48-10Q0-34 48-10" />
                    </g>
                  </g>

                  {surat}
                </g>
                <circle className="kulit-gelap" r="12" cy="-2" />
              </g>
            </g>
          </g>
        </g>
      </g>

      {/* Bangku */}
      <path className="bangku" d="M78 374h92M94 376l-8 84M154 376l8 84M90 424h68" />

      {/* Kaki, celana, sandal */}
      <g data-bagian="kaki">
        <path className="kulit-gelap betis" d="M220 356 236 436" />
        <path className="kulit-gelap" d="M227 432H246Q266 440 268 450H230Q226 446 227 432Z" />
        <path className="sandal" d="M229 453H270M246 449 254 438" />
        <path className="kulit betis" d="M205 356 201 438" />
        <path className="kulit" d="M191 434H211Q231 442 233 452H194Q190 448 191 434Z" />
        <path className="sandal" d="M193 456H236M211 451 219 440" />
      </g>
      <g data-bagian="celana">
        <path className="celana-gelap" d="M130 348H220" />
        <path className="celana" d="M128 350H206" />
      </g>

      {/* Laptop */}
      <g data-bagian="laptop">
        <path className="laptop" d="M172 326H240L262 270" />
      </g>

      {/* Badan */}
      <g data-bagian="baju">
        <path className="baju" d={BADAN} />
        <path className="baju-gelap" d="M99 338H168V346Q168 352 162 352H105Q99 352 99 346Z" />
      </g>

      {/* Lipatan baju di tepi lengan dekat, hanya terlihat di atas badan */}
      <clipPath id="tokoh-badan">
        <path d={BADAN} />
      </clipPath>
      <g clipPath="url(#tokoh-badan)">
        <LenganDekat
          atas={<path className="lipatan lengan" d="M0 22V58" />}
          bawah={<path className="lipatan lengan" d="M0 0V36" />}
        />
      </g>
      <LenganDekat atas={<path className="baju-dekat lengan" d="M0 0V58" />} />

      {/* Kepala: titik putar di pangkal leher */}
      <g transform="translate(140 238)">
        <g className="g-kepala">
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
          <g data-bagian="rambut">
            <path
              className="rambut"
              d="M-24-58C-46-66-50-104-26-118-20-138 14-144 30-132 52-138 66-116 54-98 40-84 14-92 2-90-2-78-10-76-14-66Z"
            />
          </g>
          <g className="g-mata">
            <circle className="tinta" cx="20" cy="-62" r="3.500" />
            <circle className="tinta" cx="43" cy="-62" r="3.200" />
          </g>
          <g data-bagian="kacamata">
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
        </g>
      </g>

      {/* Lengan bawah dekat: memegang kopi */}
      <LenganDekat
        bawah={
          <>
            <path className="baju-dekat lengan" d="M0 0V36" />
            <g transform="translate(0 52)">
              <g className="g-kopi" data-bagian="kopi">
                <path className="gagang" d="M-6-18H2Q9-18 9-8T1 4H-6" />
                <path className="gelas" d="M-36-28H-5L-8 14H-33Z" />
                <path className="kopi" d="M-33.500-16H-7.500L-9.500 11.500H-31.500Z" />
                <path
                  className="kulit"
                  d="M-8-10Q-8-14-3-14H5Q13-14 13-5V2Q13 11 3 11H-3Q-8 11-8 6Z"
                />
              </g>
            </g>
          </>
        }
      />
    </svg>
  );
}
