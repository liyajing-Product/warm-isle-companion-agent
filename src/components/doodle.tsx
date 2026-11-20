import { CSSProperties, ReactNode } from "react";

/* ─────────── 通用手绘原语 ─────────── */

export function DoodleButton({
  children,
  onClick,
  tone = "terra",
  size = "md",
  className = "",
  disabled,
  title,
}: {
  children: ReactNode;
  onClick?: () => void;
  tone?: "terra" | "sage" | "dusty" | "ghost" | "butter";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
  title?: string;
}) {
  const tones: Record<string, string> = {
    terra: "bg-terra text-cream",
    sage: "bg-sage text-cream",
    dusty: "bg-dusty text-cream",
    butter: "bg-butter text-ink",
    ghost: "bg-cream/70 text-ink hover:bg-cream",
  };
  const sizes = { sm: "px-3 py-1 text-sm", md: "px-4 py-2 text-sm", lg: "px-6 py-3 text-base" };
  return (
    <button
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={`sketch shadow-doodle font-hand tracking-wide transition-all duration-200 hover:-translate-y-0.5 hover:rotate-[-1deg] active:translate-y-0 active:scale-95 disabled:opacity-40 disabled:pointer-events-none ${tones[tone]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}

export function Tape({ className = "", tone = "#e9c79a" }: { className?: string; tone?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute h-5 w-16 rotate-[-4deg] opacity-80 ${className}`}
      style={{
        background: `repeating-linear-gradient(45deg, ${tone}cc, ${tone}cc 6px, ${tone}99 6px, ${tone}99 12px)`,
        clipPath: "polygon(2% 12%, 98% 4%, 100% 88%, 0% 96%)",
      }}
    />
  );
}

export function SectionTitle({ zh, en, right }: { zh: string; en: string; right?: ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <div className="flex items-baseline gap-3">
          <h2 className="font-hand text-[28px] leading-none tracking-wide">{zh}</h2>
          <span className="font-hand text-sm uppercase text-ink-soft" style={{ fontFamily: "Caveat, cursive" }}>
            {en}
          </span>
        </div>
        <svg viewBox="0 0 120 8" className="mt-1.5 h-2 w-28 text-terra" aria-hidden>
          <path d="M2 5 C 20 2, 45 7, 62 4 S 105 3, 118 5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </div>
      {right}
    </div>
  );
}

/* ─────────── 明信片的纸张 ─────────── */

export const PAPER_STYLES: Record<string, { name: string; bg: string; ink: string; deco: string }> = {
  morning: { name: "晨雾", bg: "linear-gradient(135deg,#fdf3e3 0%,#f6e3c9 60%,#f2d3b3 100%)", ink: "#6b4f35", deco: "#e0ac4e" },
  sea: { name: "海湾", bg: "linear-gradient(135deg,#eef4f1 0%,#dbeae6 55%,#c3dcd9 100%)", ink: "#36565e", deco: "#63a48b" },
  leaf: { name: "苔原", bg: "linear-gradient(135deg,#f2f2e3 0%,#e2e6cc 55%,#cdd6b4 100%)", ink: "#4c5a38", deco: "#7fa08a" },
  night: { name: "星夜", bg: "linear-gradient(135deg,#353a55 0%,#2b3049 60%,#232741 100%)", ink: "#e8e4d2", deco: "#a08fc0" },
  clay: { name: "陶土", bg: "linear-gradient(135deg,#f8ead9 0%,#efd9c0 55%,#e6c3a4 100%)", ink: "#7a4630", deco: "#c96f4a" },
};

const NIGHT_PAPERS: Record<string, { bg: string; ink: string }> = {
  morning: { bg: 'linear-gradient(135deg,#2a3848,#1c2734)', ink: '#edf0f4' },
  sea: { bg: 'linear-gradient(135deg,#263e4b,#1a2c3a)', ink: '#d6ebed' },
  leaf: { bg: 'linear-gradient(135deg,#2c403e,#222f31)', ink: '#e2ebd8' },
  night: { bg: 'linear-gradient(135deg,#2a3550,#1d273e)', ink: '#e1e9f7' },
  clay: { bg: 'linear-gradient(135deg,#343c47,#242e3a)', ink: '#e7ded5' },
};

export function getPaperStyle(style: string, theme: 'day' | 'night') {
  const paper = PAPER_STYLES[style] ?? PAPER_STYLES.morning;
  return theme === 'night' ? { ...paper, ...(NIGHT_PAPERS[style] ?? NIGHT_PAPERS.morning) } : paper;
}

export function StampArt({ id, className = "" }: { id: string; className?: string }) {
  const s = "#463b2c";
  const inner: Record<string, ReactNode> = {
    wave: (
      <>
        <path d="M8 20 q4-6 8 0 t8 0 t8 0" fill="none" stroke={s} strokeWidth="2" strokeLinecap="round" />
        <path d="M8 26 q4-6 8 0 t8 0 t8 0" fill="none" stroke={s} strokeWidth="2" strokeLinecap="round" opacity=".6" />
        <circle cx="26" cy="10" r="3.4" fill="#e0ac4e" stroke={s} strokeWidth="1.6" />
      </>
    ),
    mountain: (
      <>
        <path d="M8 26 L18 10 L24 19 L28 12 L36 26 Z" fill="#7fa08a" fillOpacity=".5" stroke={s} strokeWidth="2" strokeLinejoin="round" />
        <path d="M18 10 l2.5 4 l3.5 -1" fill="#fff" stroke={s} strokeWidth="1.4" strokeLinecap="round" />
      </>
    ),
    bird: (
      <>
        <path d="M8 18 q6-7 12-2 q6-6 12 1" fill="none" stroke={s} strokeWidth="2" strokeLinecap="round" />
        <path d="M14 25 q5-4 10 0" fill="none" stroke={s} strokeWidth="1.8" strokeLinecap="round" opacity=".65" />
      </>
    ),
    sprout: (
      <>
        <path d="M20 28 v-9" stroke={s} strokeWidth="2" strokeLinecap="round" />
        <path d="M20 20 q-8-2 -9-9 q9 0 9 9" fill="#7fa08a" fillOpacity=".55" stroke={s} strokeWidth="1.8" />
        <path d="M20 19 q8-3 9-10 q-9 1 -9 10" fill="#7fa08a" fillOpacity=".4" stroke={s} strokeWidth="1.8" />
      </>
    ),
    moon: (
      <>
        <path d="M26 8 a11 11 0 1 0 6 18 a8 8 0 0 1 -6 -18" fill="#e9e3cf" stroke={s} strokeWidth="2" />
        <path d="M14 10 l0 5 M11.5 12.5 l5 0" stroke={s} strokeWidth="1.6" strokeLinecap="round" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 40 36" className={className} aria-hidden>
      <rect x="2" y="2" width="36" height="32" rx="3" fill="#fbf5e6" stroke={s} strokeWidth="1.8" strokeDasharray="2.6 2.4" />
      {inner[id] ?? inner.wave}
    </svg>
  );
}

export function Postmark({ city, date, className = "", color = "#463b2c" }: { city: string; date: string; className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <circle cx="50" cy="50" r="42" fill="none" stroke={color} strokeWidth="2" opacity=".7" strokeDasharray="4 3" />
      <circle cx="50" cy="50" r="30" fill="none" stroke={color} strokeWidth="1.5" opacity=".55" />
      <text x="50" y="45" textAnchor="middle" fontSize="13" fill={color} fontFamily="'Ma Shan Zheng',cursive" opacity=".85">
        {city}
      </text>
      <text x="50" y="62" textAnchor="middle" fontSize="9" fill={color} letterSpacing="1" opacity=".7">
        {date}
      </text>
    </svg>
  );
}

export function WaxSeal({ ch = "屿", color = "#b4543c", className = "" }: { ch?: string; color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path d="M24 4 c10 0 19 7 19 17 c0 8 -4 11 -7 15 c-3 5 -6 9 -12 9 c-7 0 -11 -5 -13 -10 c-2 -4 -7 -7 -7 -13 c0 -9 9 -18 20 -18 z" fill={color} opacity=".92" />
      <circle cx="24" cy="23" r="13.5" fill="none" stroke="#f7ecd6" strokeWidth="1.4" opacity=".65" />
      <text x="24" y="29" textAnchor="middle" fontSize="15" fill="#f7ecd6" fontFamily="'Ma Shan Zheng',cursive">
        {ch}
      </text>
    </svg>
  );
}

export function TinyPlane({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 48 40" className={className} style={style} aria-hidden>
      <path d="M4 20 L44 6 L26 36 L22 26 Z" fill="#fbf5e6" stroke="#463b2c" strokeWidth="2" strokeLinejoin="round" />
      <path d="M22 26 L44 6" fill="none" stroke="#463b2c" strokeWidth="1.4" />
    </svg>
  );
}

export function RarityBadge({ rarity }: { rarity: string }) {
  const map: Record<string, { label: string; cls: string }> = {
    N: { label: "寻常小物", cls: "bg-sage/15 text-sage border-sage" },
    R: { label: "远方珍物", cls: "bg-dusty/15 text-dusty border-dusty" },
    SR: { label: "星辉之物", cls: "bg-butter/25 text-[#9a7420] border-butter" },
  };
  const m = map[rarity] ?? map.N;
  return (
    <span className={`sketch-in border inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold ${m.cls}`}>
      {m.label}
    </span>
  );
}
