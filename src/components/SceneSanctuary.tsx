"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Feather, Volume2, VolumeX } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useWorld } from "@/components/AppShell";

type ParticleKind = "snow" | "petal" | "firefly" | "bubble";

const SANCTUARIES: Array<{
  id: string;
  name: string;
  en: string;
  line: string;
  img: string;
  preset: string;
  particle: ParticleKind;
}> = [
  { id: "forest", name: "晨雾森林", en: "misty forest", line: "阳光正一缕一缕地穿过针叶，苔藓在脚下呼吸。", img: "/img/forest.svg", preset: "forest", particle: "firefly" },
  { id: "ocean", name: "潮汐海岸", en: "tidal shore", line: "浪一遍遍把沙抚平，像给世界做一本无限的草稿。", img: "/img/ocean.svg", preset: "ocean", particle: "bubble" },
  { id: "snow", name: "雪原篝火", en: "snowfield bonfire", line: "雪落无声，只有火堆偶尔噼啪，替夜空翻页。", img: "/img/snow.svg", preset: "snow", particle: "snow" },
  { id: "meadow", name: "花田午后", en: "afternoon meadow", line: "蒲公英把小小的心事，交给风去远方投递。", img: "/img/meadow.svg", preset: "meadow", particle: "petal" },
];

export default function SceneSanctuary() {
  const w = useWorld();
  const reduceMotion = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [syncAudio, setSyncAudio] = useState(false);
  const scene = SANCTUARIES[idx];

  useEffect(() => {
    if (syncAudio) w.applyPreset(scene.preset);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  const particles = useMemo(() => {
    const arr: Array<{ id: number; left: number; delay: number; dur: number; size: number; drift: number }> = [];
    const count = scene.particle === "firefly" ? 14 : scene.particle === "bubble" ? 12 : 26;
    for (let i = 0; i < count; i++) {
      arr.push({
        id: i,
        left: (i * 37) % 100,
        delay: ((i * 53) % 100) / 10,
        dur: scene.particle === "snow" ? 9 + ((i * 7) % 8) : scene.particle === "petal" ? 7 + ((i * 5) % 6) : scene.particle === "bubble" ? 8 + ((i * 3) % 7) : 2.4 + ((i * 11) % 24) / 10,
        size: scene.particle === "snow" ? 2 + ((i * 3) % 4) : scene.particle === "petal" ? 7 + ((i * 3) % 5) : scene.particle === "bubble" ? 5 + ((i * 5) % 10) : 4,
        drift: ((i * 41) % 60) / 10 - 3,
      });
    }
    return arr;
  }, [scene.particle]);
  return (
    <div className="sanctuary-page absolute inset-0 overflow-hidden bg-[#26301f]">
      {/* 场景大图交叉溶解 */}
      <AnimatePresence mode="sync">
        <motion.div
          key={scene.id}
          role="img"
          aria-label={scene.name}
          initial={{ opacity: 0, scale: 1.025 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.42, ease: "easeOut" }}
          className={`sanctuary-painted sanctuary-${scene.id} absolute inset-0`}
        />
      </AnimatePresence>
      <div className="absolute inset-0 sanctuary-shade" />

      {/* 粒子层 */}
      <div className="pointer-events-none absolute inset-0">
        {particles.map((p) => {
          if (scene.particle === "snow") {
            return (
              <span key={p.id} className="absolute rounded-full bg-white/90" style={{
                left: `${p.left}%`, top: "-2vh", width: p.size, height: p.size,
                animation: `fall-down ${p.dur}s linear ${p.delay}s infinite`,
              }} />
            );
          }
          if (scene.particle === "petal") {
            return (
              <svg key={p.id} viewBox="0 0 12 12" width={p.size} height={p.size} className="absolute" style={{
                left: `${p.left}%`, top: "-4vh",
                animation: `fall-down ${p.dur}s ease-in ${p.delay}s infinite`,
              }}>
                <path d="M6 1 C 10 3, 11 7, 6 11 C 1 7, 2 3, 6 1" fill="#e5a58c" opacity=".9" stroke="#463b2c" strokeWidth=".6" />
              </svg>
            );
          }
          if (scene.particle === "bubble") {
            return (
              <span key={p.id} className="absolute rounded-full border border-white/60 bg-white/15" style={{
                left: `${p.left}%`, bottom: "-4vh", width: p.size, height: p.size,
                animation: `rise-up ${p.dur}s linear ${p.delay}s infinite`,
              }} />
            );
          }
          return (
            <span key={p.id} className="anim-twinkle absolute h-1.5 w-1.5 rounded-full bg-[#fff3b0]" style={{
              left: `${p.left}%`, top: `${22 + ((p.id * 31) % 55)}%`,
              animationDelay: `${p.delay / 2}s`, animationDuration: `${p.dur}s`,
              boxShadow: "0 0 9px 2.5px rgba(255,240,160,.7)",
            }} />
          );
        })}
      </div>

      {/* 中央文字 */}
      <div className="sanctuary-title absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <div className="grid place-items-center">
          <AnimatePresence initial={false}>
            <motion.div
              key={scene.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
              style={{ gridArea: "1 / 1" }}
            >
              <div className="font-hand text-[15px] uppercase tracking-[0.5em] text-cream/80" style={{ fontFamily: "Caveat, 'Ma Shan Zheng', cursive", fontSize: 18, letterSpacing: "0.4em" }}>
                {scene.en}
              </div>
              <h2 className="mt-2 font-hand text-[52px] leading-none text-cream drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)] sm:text-[68px]">
                {scene.name}
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-cream/90">{scene.line}</p>
              <button
                onClick={() => w.go("drift")}
                className="sketch shadow-doodle mx-auto mt-6 flex items-center gap-2 bg-cream/90 px-5 py-2 font-hand text-[15px] text-ink transition-all hover:-translate-y-0.5 hover:rotate-[-1deg]"
              >
                <Feather size={15} />把此刻写进信里
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* 左右切换 */}
      <button
        onClick={() => setIdx((idx - 1 + SANCTUARIES.length) % SANCTUARIES.length)}
        className="sketch-c absolute left-4 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-cream/85 text-ink shadow-doodle transition-all hover:-translate-x-0.5 sm:left-7"
        aria-label="上一处"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        onClick={() => setIdx((idx + 1) % SANCTUARIES.length)}
        className="sketch-c absolute right-4 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-cream/85 text-ink shadow-doodle transition-all hover:translate-x-0.5 sm:right-7"
        aria-label="下一处"
      >
        <ChevronRight size={22} />
      </button>

      {/* 底部控制 */}
      <div className="sanctuary-controls absolute inset-x-0 bottom-[92px] z-30 flex flex-col items-center gap-3">
        <div className="flex items-center gap-2">
          {SANCTUARIES.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setIdx(i)}
              className={`sketch-c h-2.5 rounded-full border border-cream/70 transition-all ${i === idx ? "w-8 bg-cream" : "w-2.5 bg-cream/30 hover:bg-cream/60"}`}
              aria-label={s.name}
            />
          ))}
        </div>
        <button
          onClick={() => {
            const next = !syncAudio;
            setSyncAudio(next);
            if (next) w.applyPreset(scene.preset); else w.applyPreset("silence");
          }}
          className={`sketch-in flex items-center gap-2 px-3.5 py-1.5 font-hand text-[13.5px] backdrop-blur-sm transition-all ${syncAudio ? "bg-cream/90 text-ink" : "bg-cream/25 text-cream"}`}
        >
          {syncAudio ? <Volume2 size={13} /> : <VolumeX size={13} />}
          {syncAudio ? "环境声与场景同步中" : "环境声同步已关闭"}
        </button>
      </div>
    </div>
  );
}
