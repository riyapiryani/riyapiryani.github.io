// The hand-drawn cafe. Coordinates are in a 1120 x 560 drawing space.
export default function Cafe({ at, seed, evening }) {
  const boing = (n) => (at === n ? 'boing 0.7s ease-out' : 'none');
  const b0 = boing(0), b1 = boing(1), b2 = boing(2), b4 = boing(4);
  const ring = at === 3 ? 'swing 0.25s ease-in-out 6' : 'none';
  const sky = evening ? '#b9b3d4' : '#cfe8f3';
  const glow = evening ? 1 : 0;
  return (
    <svg aria-hidden="true" viewBox="0 0 1120 560">
        <defs>
          <filter id="scribble" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1160" height="600">
            <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed={seed} result="n"></feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="n" scale="6" xChannelSelector="R" yChannelSelector="G"></feDisplacementMap>
          </filter>
        </defs>
        <g filter="url(#scribble)" fill="none" stroke="#2f2620" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 500C300 495 800 505 1100 499M60 508c200-3 300 3 420-1"></path>

          <path d="M60 320V170a130 130 0 0 1 260 0v150z" fill={sky}></path>
          <path d="M62 270h34v-30h30v45h25v-60l22-18 22 18v55h30v-38h34v28h60" strokeWidth="2"></path>
          <g fill="#ffffff" stroke="none">
            <circle cx="90" cy="130" r="4" style={{ animation: 'snow 4s linear infinite' }}></circle><circle cx="135" cy="95" r="3" style={{ animation: 'snow 5s linear 1s infinite' }}></circle><circle cx="165" cy="215" r="4" style={{ animation: 'snow 4.5s linear 2s infinite' }}></circle><circle cx="225" cy="110" r="4" style={{ animation: 'snow 5.5s linear 0.5s infinite' }}></circle><circle cx="265" cy="220" r="3" style={{ animation: 'snow 4s linear 1.5s infinite' }}></circle><circle cx="290" cy="140" r="4" style={{ animation: 'snow 6s linear 3s infinite' }}></circle>
          </g>
          <path d="M190 40v280M60 190h260"></path>
          <path d="M48 320h284v12H48z" fill="#f7f1e6"></path>
          <g style={{ transformOrigin: '282px 292px', animation: 'swing 3.5s ease-in-out infinite' }}><path d="M282 292c-4-22-20-26-26-24 2 14 12 22 26 24zm0 0c2-26 18-34 28-32 0 18-12 28-28 32z" fill="#8fbf7f"></path></g>
          <path d="M270 320l-6-28h36l-6 28z" fill="#e07a52"></path>

          <g style={{ animation: b0 }}>
            <ellipse cx="185" cy="405" rx="112" ry="11" fill="#f0cfa0"></ellipse>
            <path d="M185 416v80M150 498c10-12 60-12 70 0"></path>
            <path d="M118 396c18-10 36-9 52 0 16-9 34-10 52 0l-4 8c-16-7-32-6-48 1-16-7-32-8-48-1z" fill="#fffdf8"></path>
            <path d="M170 396v9M130 395l20-3M190 393l24 3"></path>
            <path d="M240 378h34v14a17 14 0 0 1-34 0z" fill="#f29a8b"></path><path d="M274 382c12-2 12 14-2 12"></path>
          </g>
          <path d="M340 498v-78h-50l-4 78M340 420v-86M314 420v-74c0-10 26-12 26-12"></path>

          <g style={{ animation: b1 }}>
            <path d="M470 0L520 60M650 0L600 60"></path>
            <rect x="420" y="60" width="280" height="180" rx="14" fill="#3f5a4c"></rect>
            <rect x="430" y="70" width="260" height="160" rx="8" stroke="#c99a62" strokeWidth="5"></rect>
          </g>

          <path d="M382 362h556v138H382z" fill="#f0cfa0"></path>
          <path d="M370 348h580v16H370z" fill="#e07a52"></path>
          <path d="M430 364v136M486 364v136M542 364v136M598 364v136M654 364v136M710 364v136M766 364v136M822 364v136M878 364v136" strokeWidth="1.8"></path>

          <g style={{ animation: b2 }}>
            <path d="M430 348v-80c0-8 6-14 14-14h132c8 0 14 6 14 14v80h-24v-44H454v44z" fill="#8fbfa8"></path>
            <circle cx="462" cy="279" r="8" fill="#f6d77c"></circle><circle cx="490" cy="279" r="8" fill="#f29a8b"></circle>
            <path d="M548 274q5 6 10 0M568 274q5 6 10 0M554 288q9 8 18 0"></path>
            <path d="M490 304h40v12h-40zM530 310h28"></path>
            <path d="M496 326h28v14a14 8 0 0 1-28 0z" fill="#fffdf8"></path>
          </g>

          <path d="M632 348v-34a48 44 0 0 1 96 0v34z" fill="#fffdf8" fillOpacity="0.5"></path><circle cx="680" cy="265" r="6" fill="#e07a52"></circle>
          <path d="M650 346c-4-24 16-30 30-20 16-10 36-2 30 20z" fill="#e8a862"></path>

          <g style={{ transformOrigin: '870px 348px', animation: ring }}><path d="M832 340a38 34 0 0 1 76 0z" fill="#f6d77c"></path><path d="M870 306v-10M862 296h16"></path></g>
          <path d="M822 348h96v-8h-96z" fill="#f7f1e6"></path>

          <g style={{ transformOrigin: '780px 0px', animation: 'swing 4s ease-in-out infinite' }}><path d="M780 0v100"></path><path d="M752 128a28 28 0 0 1 56 0z" fill="#e07a52"></path><path d="M764 140l-10 18M780 142v22M796 140l10 18" stroke="#e3a52f" strokeOpacity={glow}></path></g>
          <g style={{ transformOrigin: '880px 0px', animation: 'swing 4s ease-in-out 1s infinite' }}><path d="M880 0v135"></path><path d="M852 163a28 28 0 0 1 56 0z" fill="#f29a8b"></path><path d="M864 175l-10 18M880 177v22M896 175l10 18" stroke="#e3a52f" strokeOpacity={glow}></path></g>

          <g style={{ animation: b4 }}>
            <path d="M975 200h110"></path><circle cx="1030" cy="200" r="5" fill="#2f2620"></circle>
            <g style={{ transformOrigin: '1030px 200px', animation: 'swing 3s ease-in-out infinite' }}>
              <path d="M1030 200l-28 52M1030 200l30 66"></path>
              <path d="M986 252h30l2 42 24 10c6 4 6 16-2 16h-52z" fill="#fffdf8"></path><path d="M990 320v12M1032 320v12M980 332h62c8 0 10-6 10-10M992 262l20 10M992 276l20 10"></path>
              <path d="M1044 266h30l2 42 22 10c6 4 6 16-2 16h-50z" fill="#f9d5de"></path><path d="M1048 334v12M1088 334v12M1040 346h60c8 0 10-6 10-10"></path>
            </g>
          </g>

          <g style={{ transformOrigin: '1058px 494px', animation: 'tail 1.8s ease-in-out infinite' }}><path d="M1056 494c30 6 46-12 30-32" strokeWidth="10" stroke="#e8a862"></path></g>
          <g style={{ transformOrigin: '1010px 498px', animation: 'breathe 3s ease-in-out infinite' }}>
            <path d="M975 498c-4-36 30-52 62-44 26 6 40 24 32 44z" fill="#e8a862"></path>
            <path d="M975 470l-2-28 18 14 18-4 8-14 6 30c2 30-46 34-48 2z" fill="#e8a862"></path>
            <path d="M984 473q5 4 10 0M1002 473q5 4 10 0M996 483l3 3 3-3M978 482l-18-3M1019 482l18-3M1040 462l8 12M1052 468l6 12"></path>
          </g>

          <g stroke="#8a7a6c" strokeWidth="2.5"><path d="M510 248c-10-10 10-12 0-24" style={{ animation: 'steam 2.6s ease-in-out infinite' }}></path><path d="M250 368c-10-9 10-13 0-24" style={{ animation: 'steam 2.6s ease-in-out 0.8s infinite' }}></path><path d="M265 368c-10-9 10-13 0-24" style={{ animation: 'steam 2.6s ease-in-out 1.6s infinite' }}></path></g>
        </g>

        <g fontFamily="Gaegu, cursive" fill="#f7f1e6" style={{ animation: b1 }}>
          <text x="560" y="104" fontSize="28" textAnchor="middle">today’s menu</text>
          <text x="448" y="136" fontSize="21">iOS latte ........ apps</text>
          <text x="448" y="162" fontSize="21">web cortado ..... sites</text>
          <text x="448" y="188" fontSize="21">cold brew .... research</text>
          <path d="M642 150h28v14a14 12 0 0 1-28 0zM670 154c10-2 10 12-2 10M650 142q-6-8 0-14M662 142q-6-8 0-14" fill="none" stroke="#f7f1e6" strokeWidth="2"></path>
        </g>

        <g fill="none" stroke="#c96f4a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M370 36c20 4 30 16 42 32M412 68l-14-4M412 68l-1-15"></path>
          <path d="M212 352c-10-10-2-20 6-10 8-10 18 0 4 12l-4 4z" fill="#f29a8b" style={{ animation: 'float 2.5s ease-in-out infinite' }}></path>
          <path d="M722 60l5 12 13 2-10 9 3 13-11-7-11 7 3-13-10-9 13-2z" fill="#f6d77c" style={{ animation: 'twinkle 1.6s ease-in-out infinite' }}></path>
          <path d="M940 60v24M928 72h24" style={{ animation: 'twinkle 2s ease-in-out 0.5s infinite' }}></path>
          <path d="M604 236v20M594 246h20" style={{ animation: 'twinkle 1.8s ease-in-out 1s infinite' }}></path>
          <g style={{ animation: 'float 3s ease-in-out infinite' }}><path d="M752 300v-30l22-6v28"></path><circle cx="746" cy="300" r="6" fill="#c96f4a"></circle><circle cx="768" cy="292" r="6" fill="#c96f4a"></circle></g>
        </g>
        <g fontFamily="Caveat, cursive" fill="#8f3f22">
          <text x="334" y="24" fontSize="24">psst, tap the menu!</text>
          <text x="1062" y="432" fontSize="26" style={{ animation: 'float 2s ease-in-out infinite' }}>zzz</text>
        </g>
      </svg>
  );
}
