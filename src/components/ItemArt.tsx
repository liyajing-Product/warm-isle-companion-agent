import { ReactNode } from "react";

const S = "#463b2c"; // ink
const F = "round" as const;

/* 各物件以 viewBox 0 0 100 100 绘制，水墨线条 + 水彩填充 */
const ART: Record<string, ReactNode> = {
  cat: (
    <>
      <ellipse cx="50" cy="66" rx="34" ry="20" fill="#e8b98a" fillOpacity=".75" stroke={S} strokeWidth="2.6" />
      <path d="M70 60 q14 -6 12 -18" fill="none" stroke={S} strokeWidth="2.6" strokeLinecap={F} />
      <circle cx="24" cy="56" r="13" fill="#e8b98a" fillOpacity=".85" stroke={S} strokeWidth="2.6" />
      <path d="M15 47 l-2 -8 l8 4 z M33 47 l2 -8 l-8 4 z" fill="#e8b98a" stroke={S} strokeWidth="2.2" strokeLinejoin={F} />
      <path d="M18 57 q2.5 2.5 5 0 M27 57 q2.5 2.5 5 0" fill="none" stroke={S} strokeWidth="2" strokeLinecap={F} />
      <path d="M23 61 q1.5 1.6 3 0" fill="none" stroke={S} strokeWidth="1.8" strokeLinecap={F} />
      <path d="M42 60 q6 -3 12 0 M44 68 q6 -3 12 0 M46 76 q6 -3 12 0" fill="none" stroke={S} strokeWidth="2" strokeLinecap={F} opacity=".5" />
      <g className="anim-breathe" style={{ transformBox: "fill-box" }}>
        <ellipse cx="59" cy="52" rx="12" ry="7" fill="#f2d3ae" stroke={S} strokeWidth="2" />
      </g>
      <path d="M12 74 q8 5 16 3" fill="none" stroke={S} strokeWidth="2" strokeLinecap={F} opacity=".45" />
    </>
  ),
  "floor-lamp": (
    <>
      <ellipse cx="50" cy="88" rx="20" ry="5" fill="none" stroke={S} strokeWidth="2.4" />
      <path d="M50 88 v-42" stroke={S} strokeWidth="2.6" strokeLinecap={F} />
      <path d="M33 46 q0 -18 17 -18 q17 0 17 18 q0 4 -3 4 h-28 q-3 0 -3 -4 z" fill="#e9c98a" stroke={S} strokeWidth="2.6" strokeLinejoin={F} />
      <g className="anim-flicker" style={{ transformBox: "fill-box" }}>
        <circle cx="50" cy="44" r="15" fill="#f5d97e" opacity=".5" />
      </g>
      <path d="M62 50 v10" stroke={S} strokeWidth="1.8" strokeLinecap={F} />
      <circle cx="62" cy="63" r="2.4" fill="#c96f4a" stroke={S} strokeWidth="1.6" />
      <path d="M28 60 q-8 2 -10 10" fill="none" stroke={S} strokeWidth="1.6" strokeLinecap={F} opacity=".35" />
    </>
  ),
  rug: (
    <>
      <ellipse cx="50" cy="54" rx="44" ry="24" fill="#cf9078" fillOpacity=".35" stroke={S} strokeWidth="2.6" />
      <ellipse cx="50" cy="54" rx="33" ry="17" fill="none" stroke={S} strokeWidth="2.2" strokeDasharray="6 4" />
      <ellipse cx="50" cy="54" rx="22" ry="10.5" fill="#e3b78f" fillOpacity=".35" stroke={S} strokeWidth="2.2" />
      <ellipse cx="50" cy="54" rx="11" ry="4.8" fill="none" stroke={S} strokeWidth="2" strokeDasharray="4 3" />
      <path d="M8 50 q-3 3 0 7 M92 50 q3 3 0 7" fill="none" stroke={S} strokeWidth="1.8" strokeLinecap={F} />
    </>
  ),
  "sprout-pot": (
    <>
      <path d="M32 56 h36 l-4 26 q-1 4 -5 4 h-18 q-4 0 -5 -4 z" fill="#c9807a" fillOpacity=".65" stroke={S} strokeWidth="2.6" strokeLinejoin={F} />
      <path d="M30 54 h40" stroke={S} strokeWidth="3.4" strokeLinecap={F} />
      <path d="M50 54 v-14" stroke={S} strokeWidth="2.4" strokeLinecap={F} />
      <path d="M50 42 q-14 -1 -16 -14 q15 0 16 14" fill="#7fa08a" fillOpacity=".65" stroke={S} strokeWidth="2.4" strokeLinejoin={F} />
      <path d="M50 40 q13 -2 16 -15 q-15 1 -16 15" fill="#8fb49a" fillOpacity=".55" stroke={S} strokeWidth="2.4" strokeLinejoin={F} />
      <circle cx="40" cy="68" r="2" fill={S} opacity=".3" />
      <circle cx="60" cy="74" r="1.6" fill={S} opacity=".25" />
    </>
  ),
  "wind-chime": (
    <>
      <g className="anim-sway" style={{ transformBox: "fill-box" }}>
        <ellipse cx="50" cy="18" rx="20" ry="7" fill="#e3b78f" fillOpacity=".6" stroke={S} strokeWidth="2.4" />
        <path d="M50 11 v-7" stroke={S} strokeWidth="2.2" strokeLinecap={F} />
        <circle cx="50" cy="3" r="2.2" fill="none" stroke={S} strokeWidth="2" />
        <path d="M38 24 v12 M50 25 v16 M62 24 v12" stroke={S} strokeWidth="1.7" strokeLinecap={F} />
        <path d="M33 36 q5 -5 10 0 q-2 5 -5 5 q-3 0 -5 -5" fill="#dbeae6" stroke={S} strokeWidth="2" />
        <path d="M45 41 q5 -5 10 0 q-2 5 -5 5 q-3 0 -5 -5" fill="#f2e3c9" stroke={S} strokeWidth="2" />
        <path d="M57 36 q5 -5 10 0 q-2 5 -5 5 q-3 0 -5 -5" fill="#dbeae6" stroke={S} strokeWidth="2" />
        <path d="M50 46 v9" stroke={S} strokeWidth="1.7" />
        <path d="M45 55 h10 l-2 10 h-6 z" fill="#c96f4a" fillOpacity=".8" stroke={S} strokeWidth="2" strokeLinejoin={F} />
        <path d="M76 30 q5 2 0 6 M80 26 q8 4 0 10" fill="none" stroke={S} strokeWidth="1.5" strokeLinecap={F} opacity=".5" />
      </g>
    </>
  ),
  "koi-flag": (
    <>
      <path d="M18 96 v-86" stroke={S} strokeWidth="2.6" strokeLinecap={F} />
      <circle cx="18" cy="8" r="3" fill="#e0ac4e" stroke={S} strokeWidth="2" />
      <g className="anim-sway" style={{ transformBox: "fill-box", transformOrigin: "left center" }}>
        <path d="M20 16 C 40 10, 66 14, 88 22 C 80 28, 80 30, 88 36 C 66 42, 40 44, 20 38 Z" fill="#d98e6e" fillOpacity=".7" stroke={S} strokeWidth="2.6" strokeLinejoin={F} />
        <circle cx="30" cy="26" r="3.4" fill="#fbf5e6" stroke={S} strokeWidth="2" />
        <circle cx="30" cy="26" r="1.4" fill={S} />
        <path d="M44 18 q4 8 0 16 M56 19 q4 8 0 16 M68 21 q4 7 0 13" fill="none" stroke={S} strokeWidth="1.8" opacity=".55" />
        <path d="M76 28 l10 -6 M76 28 l10 7" fill="none" stroke={S} strokeWidth="1.6" strokeLinecap={F} opacity=".5" />
      </g>
    </>
  ),
  "tea-set": (
    <>
      <path d="M22 58 q-2 -16 20 -16 q22 0 20 16 q-2 12 -20 12 q-18 0 -20 -12 z" fill="#cbb99b" stroke={S} strokeWidth="2.6" />
      <path d="M22 52 q-8 -4 -8 4 q0 7 8 4" fill="none" stroke={S} strokeWidth="2.4" strokeLinecap={F} />
      <path d="M62 50 q10 -8 14 0 q-6 3 -12 6" fill="#cbb99b" stroke={S} strokeWidth="2.4" strokeLinejoin={F} />
      <path d="M36 42 q2 -5 6 -5 q4 0 6 5" fill="none" stroke={S} strokeWidth="2.4" />
      <circle cx="47" cy="36" r="2.6" fill="#e0ac4e" stroke={S} strokeWidth="1.8" />
      <path d="M70 74 h20 v-10 h-20 z" fill="#cbb99b" fillOpacity=".8" stroke={S} strokeWidth="2.4" />
      <path d="M70 68 q10 -2 20 0" fill="none" stroke={S} strokeWidth="2" />
      <path d="M40 28 q3 -4 0 -8 M50 28 q3 -4 0 -8" fill="none" stroke={S} strokeWidth="1.7" strokeLinecap={F} opacity=".6" />
    </>
  ),
  lantern: (
    <>
      <g className="anim-flicker" style={{ transformBox: "fill-box" }}>
        <ellipse cx="50" cy="50" rx="26" ry="30" fill="#f2cf9e" opacity=".45" />
      </g>
      <ellipse cx="50" cy="50" rx="24" ry="28" fill="#e9b27a" fillOpacity=".55" stroke={S} strokeWidth="2.6" />
      <path d="M28 50 h44 M32 34 q18 6 36 0 M32 66 q18 -6 36 0" fill="none" stroke={S} strokeWidth="1.8" opacity=".55" />
      <path d="M50 22 v56" stroke={S} strokeWidth="1.6" opacity=".4" />
      <path d="M40 21 h20 v-5 h-20 z" fill="#c96f4a" stroke={S} strokeWidth="2" />
      <path d="M44 79 h12 v-4 h-12 z" fill="#c96f4a" stroke={S} strokeWidth="2" />
      <path d="M50 79 v8" stroke={S} strokeWidth="1.8" />
      <path d="M46 87 l-2 6 M50 87 v7 M54 87 l2 6" stroke="#c96f4a" strokeWidth="2" strokeLinecap={F} />
      <path d="M45 42 l2.5 5 l5.5 1 l-4 3.8 l1 5.6 l-5 -2.8 l-5 2.8 l1 -5.6 l-4 -3.8 l5.5 -1 z" fill="#f7ecd6" stroke={S} strokeWidth="1.2" opacity=".9" />
    </>
  ),
  "woven-blanket": (
    <>
      <path d="M18 30 q32 -8 64 0 l0 40 q-32 8 -64 0 z" fill="#d98e6e" fillOpacity=".55" stroke={S} strokeWidth="2.6" strokeLinejoin={F} />
      <path d="M20 40 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6" fill="none" stroke={S} strokeWidth="2" strokeLinecap={F} strokeLinejoin={F} />
      <path d="M20 56 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6" fill="none" stroke="#7fa08a" strokeWidth="2.4" strokeLinecap={F} strokeLinejoin={F} />
      <path d="M22 70 v10 M34 71 v10 M46 72 v10 M58 72 v10 M70 71 v10 M80 70 v10" stroke={S} strokeWidth="1.8" strokeLinecap={F} opacity=".6" />
    </>
  ),
  "star-bottle": (
    <>
      <path d="M40 24 h20 v8 q14 6 14 22 q0 26 -24 26 q-24 0 -24 -26 q0 -16 14 -22 z" fill="#aabfd6" fillOpacity=".45" stroke={S} strokeWidth="2.6" strokeLinejoin={F} />
      <path d="M42 14 h16 v10 h-16 z" fill="#d9b48a" stroke={S} strokeWidth="2.4" />
      <path d="M42 19 h16" stroke={S} strokeWidth="1.6" />
      <g className="anim-twinkle" style={{ transformBox: "fill-box" }}>
        <path d="M44 52 l1.6 3.6 l3.6.6 l-2.6 2.8 l.6 3.8 l-3.2 -1.8 l-3.2 1.8 l.6 -3.8 l-2.6 -2.8 l3.6 -.6 z" fill="#f2d97e" stroke={S} strokeWidth="1.2" />
      </g>
      <g className="anim-twinkle" style={{ transformBox: "fill-box", animationDelay: ".9s" }}>
        <path d="M58 62 l1.2 2.8 l2.8.5 l-2 2.1 l.5 3 l-2.5 -1.4 l-2.5 1.4 l.5 -3 l-2 -2.1 l2.8 -.5 z" fill="#f2d97e" stroke={S} strokeWidth="1.1" />
      </g>
      <path d="M32 60 q4 10 14 14" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap={F} opacity=".55" />
    </>
  ),
  "snow-globe": (
    <>
      <path d="M50 12 a30 30 0 0 1 30 30 q0 6 -2 10 h-56 q-2 -4 -2 -10 a30 30 0 0 1 30 -30 z" fill="#cfe0ea" fillOpacity=".5" stroke={S} strokeWidth="2.6" />
      <path d="M38 30 q6 -14 18 -15" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap={F} opacity=".7" />
      <path d="M50 44 l-8 -10 h6 l-4 -8 h12 l-4 8 h6 z" fill="#4c6b55" stroke={S} strokeWidth="1.8" strokeLinejoin={F} transform="translate(-2 0)" />
      <circle cx="62" cy="30" r="1.8" fill="#fff" stroke={S} strokeWidth="1" />
      <circle cx="40" cy="24" r="1.5" fill="#fff" stroke={S} strokeWidth="1" />
      <circle cx="66" cy="40" r="1.4" fill="#fff" stroke={S} strokeWidth="1" />
      <path d="M24 52 h52 l4 14 q1 8 -8 8 h-44 q-9 0 -8 -8 z" fill="#b5855a" stroke={S} strokeWidth="2.6" strokeLinejoin={F} />
      <path d="M30 60 h40" stroke={S} strokeWidth="1.6" opacity=".5" />
      <path d="M56 18 q10 -6 16 2 q-8 -8 -16 -2" fill="#a08fc0" opacity=".5" />
    </>
  ),
  radio: (
    <>
      <rect x="16" y="34" width="68" height="42" rx="9" fill="#b5855a" fillOpacity=".85" stroke={S} strokeWidth="2.8" />
      <path d="M30 34 l24 -22" stroke={S} strokeWidth="2.4" strokeLinecap={F} />
      <circle cx="54" cy="12" r="3" fill="#e0ac4e" stroke={S} strokeWidth="1.8" />
      <rect x="24" y="42" width="30" height="26" rx="4" fill="#e9dcc0" stroke={S} strokeWidth="2.2" />
      <path d="M28 47 v16 M33 47 v16 M38 47 v16 M43 47 v16 M48 47 v16" stroke={S} strokeWidth="1.5" opacity=".6" />
      <circle cx="66" cy="50" r="7" fill="#e9dcc0" stroke={S} strokeWidth="2.2" />
      <path d="M66 46.5 v3.5 l3 1.5" stroke={S} strokeWidth="1.6" strokeLinecap={F} fill="none" />
      <circle cx="66" cy="66" r="4.4" fill="none" stroke={S} strokeWidth="2" />
      <path d="M88 40 q6 6 0 14 M93 36 q9 9 0 22" fill="none" stroke={S} strokeWidth="1.6" strokeLinecap={F} opacity=".55" />
    </>
  ),
  dreamcatcher: (
    <>
      <g className="anim-sway" style={{ transformBox: "fill-box" }}>
        <circle cx="50" cy="34" r="22" fill="#f2e8d3" fillOpacity=".4" stroke={S} strokeWidth="2.6" />
        <circle cx="50" cy="34" r="6" fill="none" stroke={S} strokeWidth="1.8" />
        <path d="M50 12 l8 13 l15 4 l-1 16 l-13 8 l-17 -4 l-5 -15 l6 -13 z" fill="none" stroke={S} strokeWidth="1.5" opacity=".7" />
        <path d="M50 34 l0 -22 M50 34 l21 -5 M50 34 l-13 9 M50 34 l9 19 M50 34 l-21 0" stroke={S} strokeWidth="1.1" opacity=".55" />
        <path d="M50 12 v-8" stroke={S} strokeWidth="2" strokeLinecap={F} />
        <path d="M36 52 v14 M50 56 v18 M64 52 v14" stroke={S} strokeWidth="1.7" strokeLinecap={F} />
        <path d="M33 66 q3 -12 8 0 q-1 10 -4 10 q-3 0 -4 -10" fill="#c9807a" fillOpacity=".7" stroke={S} strokeWidth="1.8" />
        <path d="M47 74 q3 -12 8 0 q-1 10 -4 10 q-3 0 -4 -10" fill="#6f8fb4" fillOpacity=".7" stroke={S} strokeWidth="1.8" />
        <path d="M61 66 q3 -12 8 0 q-1 10 -4 10 q-3 0 -4 -10" fill="#7fa08a" fillOpacity=".7" stroke={S} strokeWidth="1.8" />
        <circle cx="50" cy="30" r="2.4" fill="#e0ac4e" stroke={S} strokeWidth="1.4" />
      </g>
    </>
  ),
  monstera: (
    <>
      <path d="M34 62 h32 l-3 24 q-1 4 -5 4 h-16 q-4 0 -5 -4 z" fill="#8a6a52" fillOpacity=".8" stroke={S} strokeWidth="2.6" strokeLinejoin={F} />
      <path d="M50 62 v-16 M42 62 q-2 -12 -8 -20 M58 62 q2 -14 10 -22" stroke={S} strokeWidth="2.2" fill="none" strokeLinecap={F} />
      <path d="M50 46 q-16 2 -18 -14 q15 -3 18 14" fill="#4c7a58" fillOpacity=".75" stroke={S} strokeWidth="2.2" />
      <path d="M36 38 q6 2 8 4" fill="none" stroke={S} strokeWidth="1.2" opacity=".6" />
      <path d="M34 34 q-16 -8 -10 -24 q16 3 10 24" fill="#5d8f68" fillOpacity=".75" stroke={S} strokeWidth="2.2" />
      <path d="M68 40 q2 -20 16 -22 q2 17 -16 22" fill="#4c7a58" fillOpacity=".7" stroke={S} strokeWidth="2.2" />
      <path d="M80 24 q-6 6 -8 10" fill="none" stroke={S} strokeWidth="1.2" opacity=".6" />
    </>
  ),
  "paper-plane": (
    <>
      <path d="M10 62 q22 -4 34 -22" fill="none" stroke={S} strokeWidth="1.6" strokeDasharray="3 4" strokeLinecap={F} opacity=".5" />
      <g className="anim-float" style={{ transformBox: "fill-box" }}>
        <path d="M14 44 L86 14 L56 78 L44 52 Z" fill="#fbf5e6" stroke={S} strokeWidth="2.6" strokeLinejoin={F} />
        <path d="M44 52 L86 14 M44 52 l-8 -16 L86 14" fill="none" stroke={S} strokeWidth="1.8" strokeLinejoin={F} />
        <path d="M44 52 L56 78" stroke={S} strokeWidth="1.8" />
      </g>
    </>
  ),
  driftwood: (
    <>
      <path d="M14 66 q6 -10 20 -12 q14 -2 26 -4 q20 -3 26 6 q4 8 -6 12 q-26 8 -46 6 q-18 -1 -20 -8" fill="#a88a68" fillOpacity=".8" stroke={S} strokeWidth="2.6" strokeLinejoin={F} />
      <path d="M22 62 q18 -4 34 -6 M28 70 q16 -2 36 -6" fill="none" stroke={S} strokeWidth="1.6" strokeLinecap={F} opacity=".55" />
      <circle cx="36" cy="62" r="3" fill="none" stroke={S} strokeWidth="1.5" opacity=".5" />
      <path d="M54 52 q1 -10 7 -14" fill="none" stroke={S} strokeWidth="2.2" strokeLinecap={F} />
      <circle cx="62" cy="36" r="2.4" fill="#c96f4a" stroke={S} strokeWidth="1.6" />
      <path d="M64 30 q4 -6 -2 -10 q-4 -3 0 -8" fill="none" stroke={S} strokeWidth="1.6" strokeLinecap={F} opacity=".55" />
    </>
  ),
  "music-box": (
    <>
      <path d="M22 78 v-22 h56 v22 q0 6 -6 6 h-44 q-6 0 -6 -6 z" fill="#b5855a" fillOpacity=".8" stroke={S} strokeWidth="2.6" strokeLinejoin={F} />
      <path d="M22 56 l2 -16 q33 -10 52 2 l2 14 q-28 -8 -56 0" fill="#caa06c" stroke={S} strokeWidth="2.4" strokeLinejoin={F} />
      <rect x="36" y="60" width="28" height="14" rx="3" fill="#e9dcc0" stroke={S} strokeWidth="2" />
      <circle cx="50" cy="67" r="4" fill="none" stroke={S} strokeWidth="1.6" />
      <path d="M50 66 l8 -2" stroke={S} strokeWidth="1.6" strokeLinecap={F} />
      <path d="M82 62 q8 2 6 10" fill="none" stroke={S} strokeWidth="2.2" strokeLinecap={F} />
      <circle cx="86" cy="74" r="3" fill="#e0ac4e" stroke={S} strokeWidth="1.6" />
      <text x="30" y="34" fontSize="13" fill={S} fontFamily="Caveat, cursive" transform="rotate(-8 30 34)">♪</text>
      <text x="58" y="26" fontSize="16" fill={S} fontFamily="Caveat, cursive" transform="rotate(6 58 26)">♫</text>
    </>
  ),
  "cuckoo-clock": (
    <>
      <path d="M28 34 L50 16 L72 34 v42 q0 6 -6 6 h-32 q-6 0 -6 -6 z" fill="#8a6a52" fillOpacity=".85" stroke={S} strokeWidth="2.6" strokeLinejoin={F} />
      <path d="M24 35 L50 14 L76 35" fill="none" stroke={S} strokeWidth="3" strokeLinecap={F} />
      <rect x="40" y="36" width="20" height="16" rx="3" fill="#e9dcc0" stroke={S} strokeWidth="2.2" />
      <circle cx="50" cy="44" r="4" fill="#e9dcd2" stroke={S} strokeWidth="1.6" />
      <path d="M50 44 q-3 -3 -1 -6 M50 44 q3 1 5 -1" fill="none" stroke={S} strokeWidth="1.3" />
      <circle cx="50" cy="66" r="10" fill="#f2e8d3" stroke={S} strokeWidth="2.4" />
      <path d="M50 66 v-6 M50 66 l4 3" stroke={S} strokeWidth="1.8" strokeLinecap={F} fill="none" />
      <path d="M50 76 v8" stroke={S} strokeWidth="1.8" />
      <ellipse cx="50" cy="88" rx="4" ry="6" fill="#c96f4a" fillOpacity=".8" stroke={S} strokeWidth="1.8" />
      <path d="M30 46 q-6 2 -8 8 M70 46 q6 2 8 8" fill="none" stroke={S} strokeWidth="1.6" strokeLinecap={F} opacity=".5" />
    </>
  ),
  bookshelf: (
    <>
      <path d="M16 30 h68 v52 h-68 z" fill="#a88a68" fillOpacity=".7" stroke={S} strokeWidth="2.6" strokeLinejoin={F} />
      <path d="M16 52 h68 M16 68 h68" stroke={S} strokeWidth="2.2" />
      <path d="M22 52 v-16 h7 v16 z" fill="#c9807a" stroke={S} strokeWidth="1.8" />
      <path d="M31 52 v-18 h6 v18 z" fill="#6f8fb4" stroke={S} strokeWidth="1.8" />
      <path d="M39 52 l8 -17 l5 3 l-8 14 z" fill="#7fa08a" stroke={S} strokeWidth="1.8" />
      <path d="M56 52 v-13 h6 v13 z M64 52 v-13 h6 v13 z" fill="#e0ac4e" stroke={S} strokeWidth="1.8" />
      <path d="M22 68 v-10 h6 v10 z M30 68 v-12 h6.5 v12 z" fill="#a08fc0" stroke={S} strokeWidth="1.8" />
      <circle cx="64" cy="62" r="4.6" fill="#e9dcc0" stroke={S} strokeWidth="1.8" />
      <path d="M64 58 v4 l3 2" stroke={S} strokeWidth="1.2" fill="none" />
      <path d="M48 68 q4 -8 0 -12 M52 68 q6 -8 2 -14" fill="none" stroke="#5d8f68" strokeWidth="2.2" strokeLinecap={F} />
      <circle cx="38" cy="24" r="7" fill="#7fa08a" fillOpacity=".6" stroke={S} strokeWidth="2" />
      <path d="M38 31 q-4 4 -8 4 M38 31 q4 4 8 4" fill="none" stroke={S} strokeWidth="1.6" />
    </>
  ),
  "mini-globe": (
    <>
      <circle cx="50" cy="42" r="24" fill="#9db8cf" fillOpacity=".65" stroke={S} strokeWidth="2.6" />
      <ellipse cx="50" cy="42" rx="12" ry="24" fill="none" stroke={S} strokeWidth="1.5" opacity=".55" />
      <path d="M26 42 h48 M30 30 q20 6 40 0 M30 54 q20 -6 40 0" stroke={S} strokeWidth="1.5" fill="none" opacity=".55" />
      <path d="M36 32 q6 -4 10 2 q-6 4 -10 -2 M58 50 q8 -2 10 5 q-8 2 -10 -5" fill="#7fa08a" fillOpacity=".8" stroke={S} strokeWidth="1.4" />
      <path d="M50 18 a24 24 0 0 1 22 14" fill="none" stroke={S} strokeWidth="2.4" strokeLinecap={F} />
      <path d="M24 30 a27 27 0 0 1 8 -18" fill="none" stroke={S} strokeWidth="2.4" strokeLinecap={F} />
      <path d="M50 66 v10" stroke={S} strokeWidth="2.6" strokeLinecap={F} />
      <path d="M34 84 q16 -8 32 0" fill="none" stroke={S} strokeWidth="2.8" strokeLinecap={F} />
    </>
  ),
  "penguin-plush": (
    <>
      <ellipse cx="50" cy="54" rx="24" ry="30" fill="#53506b" fillOpacity=".85" stroke={S} strokeWidth="2.6" />
      <ellipse cx="50" cy="62" rx="15" ry="19" fill="#f4efe0" stroke={S} strokeWidth="2.2" />
      <circle cx="42" cy="38" r="2.6" fill={S} />
      <circle cx="58" cy="38" r="2.6" fill={S} />
      <path d="M46 44 q4 3 8 0 q-4 5 -8 0" fill="#e0ac4e" stroke={S} strokeWidth="1.8" strokeLinejoin={F} />
      <path d="M25 52 q-10 6 -6 16 q8 0 10 -8" fill="#53506b" stroke={S} strokeWidth="2.2" strokeLinejoin={F} />
      <path d="M75 52 q10 6 6 16 q-8 0 -10 -8" fill="#53506b" stroke={S} strokeWidth="2.2" strokeLinejoin={F} />
      <path d="M36 52 q14 6 28 0 l-2 8 q-12 4 -24 0 z" fill="#c96f4a" fillOpacity=".85" stroke={S} strokeWidth="2" strokeLinejoin={F} />
      <path d="M58 56 l8 10" stroke="#c96f4a" strokeWidth="5" strokeLinecap={F} />
      <path d="M40 84 q-4 6 2 8 M60 84 q4 6 -2 8" fill="none" stroke="#e0ac4e" strokeWidth="3.4" strokeLinecap={F} />
      <circle cx="36" cy="45" r="2.6" fill="#c9807a" opacity=".75" />
      <circle cx="64" cy="45" r="2.6" fill="#c9807a" opacity=".75" />
    </>
  ),
};

export function ItemArt({
  id,
  w = 96,
  className = "",
  faded,
}: {
  id: string;
  w?: number;
  className?: string;
  faded?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={w}
      height={w}
      className={`${className} ${faded ? "opacity-20 saturate-0" : ""}`}
      aria-hidden
    >
      {ART[id] ?? (
        <>
          <rect x="22" y="26" width="56" height="48" rx="10" fill="#e9dcc0" stroke={S} strokeWidth="2.6" />
          <text x="50" y="60" textAnchor="middle" fontSize="26" fill={S} fontFamily="'Ma Shan Zheng',cursive">
            ?
          </text>
        </>
      )}
    </svg>
  );
}

export const ALL_ITEM_IDS = Object.keys(ART);
