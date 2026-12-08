// Illustrated fallback scenes: land, farm and home themes in warm natural light.
// Real photos placed in public/media sit on top of these.
const Cloud = ({ top, w, d, delay, o = 0.6 }) => (
  <div className="cloud absolute left-0" style={{ top, animationDuration: `${d}s`, animationDelay: `${delay}s`, opacity: o }}>
    <div className="relative" style={{ width: w, height: w * 0.3 }}>
      <span className="absolute bottom-0 left-0 h-full w-full rounded-full bg-white blur-xl" />
      <span className="absolute -top-1/3 left-1/4 h-full w-1/2 rounded-full bg-white blur-xl" />
    </div>
  </div>
);

const Tree = ({ x, y, s = 1, c = "#2f7a3f" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-3" y="0" width="6" height="26" fill="#5a3b24" />
    <circle cx="0" cy="-8" r="24" fill={c} />
    <circle cx="-14" cy="4" r="16" fill={c} />
    <circle cx="14" cy="4" r="16" fill={c} />
  </g>
);

const Palm = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 C-6 -60 4 -120 14 -170" stroke="#6b4a2c" strokeWidth="9" fill="none" strokeLinecap="round" />
    {[-70, -40, -10, 25, 55].map((a, i) => (
      <path key={i} d={`M14 -170 q${a * 1.1} ${-30 - (i % 2) * 12} ${a * 1.7} ${28 + (i % 2) * 12}`} stroke="#2f8a3f" strokeWidth="7" fill="none" strokeLinecap="round" />
    ))}
    <circle cx="14" cy="-166" r="6" fill="#7a5a30" />
  </g>
);

// white boundary stone with red top, as seen on plot layouts
const Stone = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-5" y="-30" width="10" height="30" fill="#f4f1e8" />
    <rect x="-5" y="-30" width="10" height="9" fill="#d8402f" />
  </g>
);

function Dawn() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="skyD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bcd9ff" /><stop offset="0.5" stopColor="#eaf4ff" /><stop offset="1" stopColor="#fff3d6" /></linearGradient>
        <linearGradient id="fieldD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8dc063" /><stop offset="1" stopColor="#3f8a45" /></linearGradient>
        <radialGradient id="sunD" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff6d6" /><stop offset="0.35" stopColor="#ffe6a0" stopOpacity="0.8" /><stop offset="1" stopColor="#ffd070" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#skyD)" />
      <circle cx="760" cy="400" r="240" fill="url(#sunD)" className="glowpulse" />
      <circle cx="760" cy="400" r="78" fill="#fff8e0" />
      <path d="M0 520 Q260 400 540 490 T1100 470 T1600 500 V900 H0z" fill="#a9c79a" opacity="0.75" />
      <path d="M0 560 Q300 470 640 545 T1600 520 V900 H0z" fill="#79a86a" />
      <polygon points="0,585 1600,565 1600,900 0,900" fill="url(#fieldD)" />
      {Array.from({ length: 17 }).map((_, i) => (
        <line key={i} x1="800" y1="572" x2={-700 + i * 190} y2="900" stroke="#2f7a3a" strokeOpacity="0.28" strokeWidth="3" />
      ))}
      {/* dirt road */}
      <polygon points="760,574 840,574 1180,900 560,900" fill="#d9b985" opacity="0.92" />
      <polygon points="790,574 810,574 900,900 700,900" fill="#e8cfa0" opacity="0.6" />
      {/* plot boundary stones */}
      {[0, 1, 2, 3, 4, 5].map((i) => (<Stone key={`l${i}`} x={640 - i * 95 - i * i * 8} y={600 + i * 48} s={0.5 + i * 0.22} />))}
      {[0, 1, 2, 3, 4].map((i) => (<Stone key={`r${i}`} x={960 + i * 105 + i * i * 10} y={600 + i * 52} s={0.5 + i * 0.22} />))}
      {/* marked plot layouts either side of the road */}
      {[0, 1, 2].map((r) => (
        <g key={`pl${r}`}>
          <polygon points={`${520 - r * 120 - r * r * 10},${620 + r * 70} ${700 - r * 40},${620 + r * 70} ${690 - r * 30},${676 + r * 80} ${470 - r * 160 - r * r * 12},${676 + r * 80}`} fill="#fff" fillOpacity="0.07" stroke="#fff3c4" strokeWidth="3" strokeDasharray="12 9" />
          <polygon points={`${900 + r * 40},${620 + r * 70} ${1080 + r * 120 + r * r * 10},${620 + r * 70} ${1130 + r * 160 + r * r * 12},${676 + r * 80} ${910 + r * 30},${676 + r * 80}`} fill="#fff" fillOpacity="0.07" stroke="#fff3c4" strokeWidth="3" strokeDasharray="12 9" />
        </g>
      ))}
      {/* a home in the distance: the plot's future */}
      <g transform="translate(1150 470) scale(0.62)">
        <rect x="0" y="62" width="380" height="136" fill="#fbf7ec" />
        <rect x="-14" y="42" width="408" height="26" fill="#7a4a2c" />
        <rect x="40" y="0" width="230" height="46" fill="#fbf7ec" />
        <rect x="26" y="-14" width="258" height="18" fill="#a8603a" />
        {[40, 120, 248].map((x, i) => (<rect key={i} className="flicker" x={x} y="92" width="62" height="62" fill="#ffd98a" style={{ animationDelay: `${i * 1.1}s` }} />))}
        <rect x="190" y="104" width="48" height="94" fill="#7a4a2c" />
        <rect x="60" y="12" width="70" height="22" fill="#ffd98a" opacity="0.9" />
        <rect x="-10" y="198" width="400" height="12" fill="#cdbf9d" />
      </g>
      <Palm x={1480} y={640} s={1.15} />
      <Palm x={1560} y={660} s={0.9} />
      <Palm x={250} y={620} s={1} />
      <Tree x={420} y={560} s={0.8} />
    </svg>
  );
}

function Land() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="skyL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bcd9ff" /><stop offset="0.55" stopColor="#eaf4ff" /><stop offset="1" stopColor="#fff3d6" /></linearGradient>
        <linearGradient id="fieldL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fc464" /><stop offset="1" stopColor="#3b8541" /></linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#skyL)" />
      <circle cx="1120" cy="400" r="95" fill="#fff6d8" opacity="0.95" />
      <circle cx="1120" cy="400" r="170" fill="#fff0c0" opacity="0.3" />
      <path d="M0 470 Q250 370 520 450 T1080 430 T1600 450 V900 H0z" fill="#a4c394" opacity="0.7" />
      <path d="M0 520 Q300 440 620 505 T1600 490 V900 H0z" fill="#72a463" />
      <polygon points="0,540 1600,520 1600,900 0,900" fill="url(#fieldL)" />
      {Array.from({ length: 15 }).map((_, i) => (
        <line key={i} x1="800" y1="525" x2={-600 + i * 190} y2="900" stroke="#2f7a3a" strokeOpacity="0.25" strokeWidth="3" />
      ))}
      <Tree x={180} y={500} s={1.2} /><Tree x={290} y={512} s={0.8} /><Tree x={1430} y={498} s={1.1} />
      <Palm x={1300} y={540} s={0.8} />
    </svg>
  );
}

function Survey() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="skyS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe3ff" /><stop offset="1" stopColor="#eef6ff" /></linearGradient>
        <linearGradient id="fieldS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9bc86a" /><stop offset="1" stopColor="#4a9248" /></linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#skyS)" />
      <path d="M0 440 Q300 350 640 430 T1600 410 V900 H0z" fill="#a9c99a" opacity="0.7" />
      <polygon points="0,500 1600,480 1600,900 0,900" fill="url(#fieldS)" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const x = 220 + c * 320 - r * 70, y = 560 + r * 100, w = 270 + r * 22, h = 70 + r * 22;
          return (
            <g key={`${r}${c}`}>
              <rect x={x} y={y} width={w} height={h} fill="#fff" fillOpacity="0.08" stroke="#fff3c4" strokeWidth="3" strokeDasharray="14 10" />
              <Stone x={x} y={y + 6} s={0.7} /><Stone x={x + w} y={y + 6} s={0.7} />
            </g>
          );
        })
      )}
      <g transform="translate(980 470)">
        <circle cx="0" cy="8" r="12" fill="#fff" opacity="0.5" style={{ animation: "pulse-ring 2.4s ease-out infinite", transformBox: "fill-box", transformOrigin: "center" }} />
        <path d="M0 -70 C-26 -70 -42 -52 -42 -30 C-42 -1 0 28 0 28 S42 -1 42 -30 C42 -52 26 -70 0 -70z" fill="#e8473a" />
        <circle cx="0" cy="-32" r="14" fill="#fff" />
      </g>
      <Tree x={110} y={470} s={1} /><Tree x={1500} y={462} s={1.1} />
    </svg>
  );
}

function Build() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="skyB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d5e6ff" /><stop offset="1" stopColor="#fbe7bf" /></linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#skyB)" />
      <path d="M0 520 Q300 460 640 515 T1600 500 V900 H0z" fill="#8aa77a" opacity="0.8" />
      <polygon points="0,610 1600,590 1600,900 0,900" fill="#9a7a52" />
      <rect x="470" y="520" width="520" height="110" fill="#b9b2a2" />
      <rect x="470" y="520" width="520" height="14" fill="#d6d0c2" />
      {[0, 1, 2, 3, 4].map((i) => (<rect key={i} x={490 + i * 110} y="360" width="16" height="160" fill="#a89f8c" />))}
      <rect x="470" y="352" width="520" height="12" fill="#c2baa8" />
      <line x1="1160" y1="610" x2="1160" y2="150" stroke="#f5c542" strokeWidth="14" />
      <g className="jib">
        <rect x="760" y="140" width="620" height="14" fill="#f5c542" />
        <line x1="1160" y1="154" x2="860" y2="320" stroke="#4a3a22" strokeWidth="2" />
        <rect x="840" y="320" width="60" height="30" fill="#1f7a4d" />
      </g>
      <rect x="1370" y="545" width="160" height="65" rx="6" fill="#f5c542" />
      <circle cx="1400" cy="615" r="14" fill="#3a2a18" /><circle cx="1500" cy="615" r="14" fill="#3a2a18" />
      <Palm x={260} y={640} s={1} />
    </svg>
  );
}

function Keys() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="skyK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a407a" /><stop offset="0.5" stopColor="#6a8fd8" /><stop offset="1" stopColor="#f6c98a" /></linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#skyK)" />
      <circle cx="1130" cy="560" r="70" fill="#ffe6a6" opacity="0.85" />
      <path d="M0 600 Q300 540 640 590 T1600 570 V900 H0z" fill="#4a5a3a" />
      <polygon points="0,650 1600,640 1600,900 0,900" fill="#33442c" />
      <rect x="470" y="400" width="660" height="260" fill="#f1e6cf" />
      <polygon points="440,404 800,270 1160,404" fill="#8a4a2c" />
      <rect x="470" y="400" width="660" height="10" fill="#c9b78d" />
      {[[520, 450], [680, 450], [880, 450], [1020, 450]].map(([x, y], i) => (
        <rect key={i} className="flicker" x={x} y={y} width="70" height="90" fill="#ffd07a" style={{ animationDelay: `${i * 0.9}s` }} />
      ))}
      <rect x="770" y="520" width="60" height="140" fill="#7a4a2c" />
      <polygon points="760,660 840,660 900,900 700,900" fill="#ffd07a" opacity="0.2" />
      <Palm x={330} y={640} s={1.1} /><Palm x={1300} y={650} s={1} />
    </svg>
  );
}

const scenes = { land: Land, survey: Survey, build: Build, keys: Keys, dawn: Dawn, city: Dawn };

export default function Scene({ name = "land", sky = true, still = false }) {
  const S = scenes[name] || Land;
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className={`${still ? "" : "kenburns"} absolute inset-0`}><S /></div>
      {sky && (name === "land" || name === "survey") && (
        <>
          <Cloud top="12%" w={260} d={70} delay={0} />
          <Cloud top="22%" w={180} d={95} delay={-40} o={0.45} />
        </>
      )}
      {/* clouds are HTML, so they sit beside the svg, never inside it (a div inside an svg breaks hydration) */}
      {sky && (name === "dawn" || name === "city") && (
        <>
          <Cloud top="12%" w={280} d={80} delay={0} />
          <Cloud top="24%" w={190} d={110} delay={-50} o={0.5} />
        </>
      )}
    </div>
  );
}
