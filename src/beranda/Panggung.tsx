import type { RefObject } from 'react';

type PanggungProps = {
  refPanggung: RefObject<SVGSVGElement | null>;
};

export function Panggung({ refPanggung }: PanggungProps) {
  return (
    <svg
      ref={refPanggung}
      className="panggung"
      viewBox="0 0 680 480"
      role="img"
      aria-label="Seorang programmer berkacamata duduk memangku laptop sambil memegang benang layang-layang. Ia mengirim perintah lewat benang, layang-layang menulis HAOL, ia memeriksa sambil ngopi, lalu mengirim perbaikan sampai tulisannya menjadi HALO."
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
                      {/* Ekor: hasil kerja AI */}
                      <g transform="translate(0 64) rotate(17)">
                        <g className="g-ekor">
                          <path className="benang" d="M0 0C40 34 120 22 214 88" />
                          <g transform="translate(40 17) rotate(4)">
                            <g className="g-huruf g-h">
                              <path className="kertas" d="M-24 0H24L22 54 0 47-22 54Z" />
                              <path className="tinta" d="M-14 8h9v11H5V8h9v31H5V28H-5v11h-9Z" />
                            </g>
                          </g>
                          <g transform="translate(94 28) rotate(9)">
                            <g className="g-huruf g-a">
                              <path className="kertas muda" d="M-24 0H24L22 54 0 47-22 54Z" />
                              <path
                                className="tinta"
                                fillRule="evenodd"
                                d="M-6 8H6l11 31H7l-2-6H-5l-2 6h-10ZM-3 25H3L0 16Z"
                              />
                            </g>
                          </g>
                          <g transform="translate(147 47) rotate(17)">
                            <g className="g-huruf g-l">
                              <path className="kertas" d="M-24 0H24L22 54 0 47-22 54Z" />
                              <path className="tinta" d="M-12 8h10v22h15v9h-25Z" />
                            </g>
                          </g>
                          <g transform="translate(198 77) rotate(24)">
                            <g className="g-huruf g-o">
                              <path className="kertas muda" d="M-24 0H24L22 54 0 47-22 54Z" />
                              <path
                                className="tinta"
                                fillRule="evenodd"
                                d="M0 7a15 16.500 0 1 1 0 33a15 16.500 0 1 1 0-33Zm0 9.500a5.500 7 0 1 0 0 14a5.500 7 0 1 0 0-14Z"
                              />
                            </g>
                          </g>
                        </g>
                      </g>
                      {/* Layang-layang: AI */}
                      <path className="kertas" d="M0-58 48-10 0 64-48-10Z" />
                      <path className="kertas muda" d="M0-58-48-10 0 64Z" />
                      <path className="rangka" d="M0-58V64M-48-10Q0-34 48-10" />
                    </g>
                  </g>

                  {/* Surat pertama dan surat perbaikan */}
                  <g className="g-surat-1">
                    <path className="surat" d="M112-9h50v30h-50Z" />
                    <path
                      className="goresan"
                      d="M119 0v12m0-6h6m0-6v12m4 0 4-12 4 12m-7-4h6m5-8v12h6m8-6a4 6 0 1 0-8 0a4 6 0 1 0 8 0"
                    />
                  </g>
                  <g className="g-surat-2">
                    <path className="surat" d="M48-9h50v30H48Z" />
                    <path
                      className="goresan"
                      d="M58 3q15-12 30 0m0-7v7h-7M88 9q-15 12-30 0m0 7V9h7"
                    />
                  </g>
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
        <path
          className="baju"
          d="M103 344C97 312 98 276 107 256 116 236 156 232 164 252 171 280 167 316 164 344Z"
        />
        <path className="baju-gelap" d="M99 338H168V346Q168 352 162 352H105Q99 352 99 346Z" />
      </g>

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

      {/* Lengan dekat: memegang kopi */}
      <g transform="translate(115 256)">
        <g className="g-lengan-dekat">
          <path className="baju-terang lengan" d="M0 0V58" />
          <g transform="translate(0 58)">
            <g className="g-siku-dekat">
              <path className="baju-terang lengan" d="M0 0V36" />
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
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
