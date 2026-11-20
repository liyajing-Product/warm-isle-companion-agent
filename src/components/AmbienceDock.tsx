"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bird, CloudRain, Flame, Moon, VolumeX, Waves, Wind, X } from "lucide-react";
import type { ReactNode } from "react";
import { useWorld } from "@/components/AppShell";
import { PRESETS, TrackId } from "@/lib/ambience";

const ICONS: Record<TrackId, ReactNode> = {
  rain: <CloudRain size={17} />,
  waves: <Waves size={17} />,
  wind: <Wind size={17} />,
  fire: <Flame size={17} />,
  night: <Moon size={17} />,
  birds: <Bird size={17} />,
};

const LABELS: Record<TrackId, string> = {
  rain: "落雨",
  waves: "海浪",
  wind: "穿堂风",
  fire: "炉火",
  night: "夜虫",
  birds: "晨鸟",
};

export default function AmbienceDock({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { levels, setLevel, applyPreset, presetId, toggleMute, muted } = useWorld();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.97 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="paper-card sketch-c shadow-doodle absolute right-4 top-[70px] z-[85] w-[min(92vw,320px)] p-4 sm:right-6"
        >
          <div className="mb-2 flex items-center justify-between">
            <div className="font-hand text-lg">环境声电台</div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={toggleMute}
                title={muted ? "取消静音" : "静音"}
                className="sketch-c flex h-7 w-7 items-center justify-center bg-ink/5 text-ink-soft hover:text-ink"
              >
                <VolumeX size={13} />
              </button>
              <button onClick={onClose} className="sketch-c flex h-7 w-7 items-center justify-center bg-ink/5 text-ink-soft hover:text-ink">
                <X size={14} />
              </button>
            </div>
          </div>

          <div className="mb-3 flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => applyPreset(p.id)}
                className={`sketch-in px-2.5 py-1 font-hand text-[13px] transition-all hover:-translate-y-0.5 ${
                  presetId === p.id ? "bg-terra text-cream" : "bg-cream/70 text-ink/80"
                }`}
                title={p.hint}
              >
                {p.name}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            {(Object.keys(ICONS) as TrackId[]).map((id) => {
              const v = Math.round((levels[id] ?? 0) * 100);
              return (
                <div key={id} className="flex items-center gap-2.5">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] transition-colors ${v > 0 ? "border-terra/70 bg-terra/10 text-terra" : "border-ink/25 text-ink-soft"}`}>
                    {ICONS[id]}
                  </span>
                  <span className="w-14 font-hand text-[15px] leading-none">{LABELS[id]}</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={v}
                    onChange={(e) => setLevel(id, Number(e.target.value) / 100)}
                    className="h-1.5 flex-1"
                    style={{ ["--fill" as never]: `${v}%` }}
                    aria-label={LABELS[id]}
                  />
                  <span className="w-8 text-right text-[11px] text-ink-soft tabular-nums">{v}</span>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-[11px] leading-5 text-ink-soft">
            所有声音皆由 Web Audio 现场合成，像篝火一样——此刻正为你一个人燃烧。
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
