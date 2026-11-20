"use client";

import { AnimatePresence, MotionConfig, motion, useIsPresent, useReducedMotion } from "framer-motion";
import {
  CloudRain,
  DoorOpen,
  Feather,
  Gift,
  Globe2,
  Home,
  Mail,
  Moon,
  Package,
  Sparkles,
  Sun,
  Trees,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  createContext,
  ReactNode,
  RefObject,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { ambience, PRESETS, TrackId } from "@/lib/ambience";
import { api, AppState, FriendDto, SCENES, SceneId } from "@/lib/types";
import CabinDecorations from "@/components/CabinDecorations";
import SceneCabin from "@/components/SceneCabin";
import SceneDrift from "@/components/SceneDrift";
import SceneMailbox from "@/components/SceneMailbox";
import SceneCollection from "@/components/SceneCollection";
import SceneSanctuary from "@/components/SceneSanctuary";
import PostcardComposer from "@/components/PostcardComposer";
import AmbienceDock from "@/components/AmbienceDock";
import AICompanion, { AIView } from "@/components/AICompanion";
import { TinyPlane } from "@/components/doodle";

/* ─────────── 世界上下文 ─────────── */

export type Toast = { id: number; title: string; sub?: string; kind: "mail" | "gift" | "ok" | "plain" };
export type WarmTheme = "day" | "night";

declare global {
  interface Window {
    WarmIsleTheme?: { get: () => WarmTheme; set: (theme: WarmTheme) => void };
  }
}

function subscribeTheme(update: () => void) {
  window.addEventListener("warm-isle-theme", update);
  return () => window.removeEventListener("warm-isle-theme", update);
}

function getTheme(): WarmTheme {
  return document.documentElement.dataset.warmTheme === "night" ? "night" : "day";
}

export type World = {
  openAI: (view: AIView, text?: string) => void;
  data: AppState | null;
  entered: boolean;
  scene: SceneId;
  go: (s: SceneId) => void;
  enter: (name: string, city: string) => Promise<void>;
  refresh: (silent?: boolean) => Promise<void>;
  sendPostcard: (p: { friendId: string; message: string; style: string; stamp: string; giftInvId?: number }) => Promise<void>;
  markRead: (id: number) => Promise<void>;
  claimGift: (id: number) => Promise<{ name: string; rarity: string } | null>;
  patchPlacement: (id: number, patch: { placed?: boolean; x?: number; y?: number; scale?: number; rot?: number }, optimistic?: boolean) => Promise<void>;
  placeItem: (invId: number) => Promise<void>;
  toast: (t: Omit<Toast, "id">) => void;
  // ambience
  audioStarted: boolean;
  levels: Record<TrackId, number>;
  muted: boolean;
  presetId: string | null;
  setLevel: (id: TrackId, v: number) => void;
  applyPreset: (pid: string) => void;
  toggleMute: () => void;
  ensureAudio: () => void;
  theme: WarmTheme;
  // cabin decorations
  decorate: boolean;
  setDecorate: (v: boolean) => void;
  // composer
  composerFor: FriendDto | null;
  openComposer: (f: FriendDto | null) => void;
  closeComposer: () => void;
};

const WorldCtx = createContext<World | null>(null);
export function useWorld() {
  const w = useContext(WorldCtx);
  if (!w) throw new Error("world missing");
  return w;
}

const NAV_ICONS: Record<SceneId, ReactNode> = {
  cabin: <Home size={19} strokeWidth={2.2} />,
  drift: <Globe2 size={19} strokeWidth={2.2} />,
  mailbox: <Mail size={19} strokeWidth={2.2} />,
  collection: <Package size={19} strokeWidth={2.2} />,
  sanctuary: <Trees size={19} strokeWidth={2.2} />,
};

type ScrollPositions = Partial<Record<SceneId, number>>;

function ScenePage({ scene, scrollPositions, children }: {
  scene: SceneId;
  scrollPositions: RefObject<ScrollPositions>;
  children: ReactNode;
}) {
  const frame = useRef<HTMLElement>(null);
  const isPresent = useIsPresent();
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const scroll = frame.current?.querySelector<HTMLElement>(".isle-page");
    const saved = scrollPositions.current[scene];
    if (!scroll || !saved) return;

    const restore = () => {
      scroll.scrollTop = saved;
      return scroll.scrollTop >= saved - 1;
    };
    if (restore() || !scroll.firstElementChild) return;

    // The mailbox can render its letters after the scroll container mounts.
    const observer = new ResizeObserver(() => {
      if (restore()) observer.disconnect();
    });
    observer.observe(scroll.firstElementChild);
    return () => observer.disconnect();
  }, [scene, scrollPositions]);

  return (
    <motion.main
      ref={frame}
      data-scene-page={scene}
      inert={!isPresent}
      aria-hidden={!isPresent || undefined}
      initial={{ opacity: 0, y: reduceMotion || scene === "cabin" ? 0 : 5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute inset-0 ${scene === "cabin" ? "pointer-events-none" : ""}`}
      onScrollCapture={(event) => {
        const scroll = event.target;
        if (isPresent && scroll instanceof HTMLElement && scroll.classList.contains("isle-page")) {
          scrollPositions.current[scene] = scroll.scrollTop;
        }
      }}
    >
      {children}
    </motion.main>
  );
}

export default function AppShell() {
  return (
    <MotionConfig reducedMotion="user">
      <IsleApp />
    </MotionConfig>
  );
}

function IsleApp() {
  const [data, setData] = useState<AppState | null>(null);
  const [entered, setEntered] = useState(false);
  const [scene, setScene] = useState<SceneId>("cabin");
  const scrollPositions = useRef<ScrollPositions>({});
  const [toasts, setToasts] = useState<Toast[]>([]);
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => "day" as const);
  const [decorate, setDecorate] = useState(false);
  const [composerFor, setComposerFor] = useState<FriendDto | null>(null);
  const [dockOpen, setDockOpen] = useState(false);
  const bellRing = useRef(0);
  const [aiView, setAIView] = useState<AIView | null>(null);
  const [aiSeed, setAISeed] = useState("");
  const openAI = useCallback((view: AIView, text = "") => {setAISeed(text); setAIView(view);}, []);

  // 音频引擎状态镜像
  const [levels, setLevels] = useState(() => ambience.snapshot());
  const [muted, setMuted] = useState(false);
  const [audioStarted, setAudioStarted] = useState(false);
  const [presetId, setPresetId] = useState<string | null>(null);

  useEffect(
    () =>
      ambience.subscribe(() => {
        setLevels(ambience.snapshot());
        setMuted(ambience.muted);
        setAudioStarted(ambience.started);
      }),
    []
  );

  const toast = useCallback((t: Omit<Toast, "id">) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-3), { ...t, id }]);
    window.setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== id)), 5200);
  }, []);

  const refresh = useCallback(
    async (silent = false) => {
      try {
        const next = await api.state();
        setData(next);
      } catch (e) {
        if (!silent) toast({ title: "小岛起雾了", sub: "数据暂时没送达，稍等片刻", kind: "plain" });
      }
    },
    [toast]
  );

  useEffect(() => {
    refresh(true);
  }, [refresh]);

  // 轮询信箱摘要（世界在呼吸）
  const unreadRef = useRef<number | null>(null);
  useEffect(() => {
    if (!entered) return;
    const poll = async () => {
      try {
        const s = await api.summary();
        setData((prev) => (prev ? { ...prev, unread: s.unread } : prev));
        if (unreadRef.current !== null && s.unread > unreadRef.current && s.latest) {
          bellRing.current++;
          toast({
            title: `一封来自${s.latest.friendCity}的信`,
            sub: s.latest.hasGift ? `${s.latest.friendName} 还附了一份礼物` : `${s.latest.friendName} 给你写了些话`,
            kind: "mail",
          });
        }
        unreadRef.current = s.unread;
      } catch {
        /* 静默轮询 */
      }
    };
    const timer = window.setInterval(poll, 11000);
    poll();
    return () => window.clearInterval(timer);
  }, [entered, toast]);

  const ensureAudio = useCallback(() => ambience.ensure(), []);
  const setLevel = useCallback((id: TrackId, v: number) => { ambience.ensure(); ambience.setLevel(id, v); setPresetId(null); }, []);
  const applyPreset = useCallback((pid: string) => {
    ambience.ensure();
    const p = PRESETS.find((x) => x.id === pid);
    if (p) ambience.applyPreset(p.mix);
    setPresetId(pid);
  }, []);
  const toggleMute = useCallback(() => { ambience.ensure(); ambience.setMuted(!ambience.muted); }, []);

  const enter = useCallback(
    async (name: string, city: string) => {
      if (data?.profile && (name !== data.profile.name || city !== data.profile.city)) {
        await api.patchProfile({ name, city }).catch(() => undefined);
      }
      setPresetId(null);
      setEntered(true);
      await refresh(true);
      toast({ title: "小屋的门开了", sub: "炉火替你留着，信箱里也躺着问候", kind: "ok" });
    },
    [data?.profile, refresh, toast]
  );

  const sendPostcard = useCallback(
    async (p: { friendId: string; message: string; style: string; stamp: string; giftInvId?: number }) => {
      const { replyEta } = await api.sendPostcard(p);
      await refresh(true);
      const friend = data?.friends.find((f) => f.id === p.friendId);
      toast({
        title: `纸飞机已飞往${friend?.city ?? "远方"}`,
        sub: `回信大约 ${replyEta} 秒后抵达信箱`,
        kind: "ok",
      });
      window.setTimeout(async () => {
        try {
          const s = await api.summary();
          setData((prev) => (prev ? { ...prev, unread: s.unread } : prev));
          if (s.latest) {
            bellRing.current++;
            toast({
              title: `叮咚——${s.latest.friendCity}的回信到了`,
              sub: s.latest.hasGift ? "信里还裹着一份礼物" : "去信箱拆开看看吧",
              kind: "mail",
            });
          }
        } catch {
          /* 下轮轮询会补上 */
        }
      }, (replyEta + 2) * 1000);
    },
    [data?.friends, refresh, toast]
  );

  const markRead = useCallback(async (id: number) => {
    await api.markRead(id);
    setData((prev) => (prev ? { ...prev, unread: Math.max(0, prev.unread - 1) } : prev));
  }, []);

  const claimGift = useCallback(
    async (id: number) => {
      const r = await api.claimGift(id);
      await refresh(true);
      toast({ title: `收下了「${r.gift.name}」`, sub: "已放进收藏柜，随时可摆进小屋", kind: "gift" });
      return { name: r.gift.name, rarity: r.gift.rarity };
    },
    [refresh, toast]
  );

  const patchPlacement = useCallback(
    async (id: number, patch: { placed?: boolean; x?: number; y?: number; scale?: number; rot?: number }, optimistic = true) => {
      if (optimistic) {
        setData((prev) =>
          prev
            ? {
                ...prev,
                inventory: prev.inventory.map((it) => (it.invId === id ? { ...it, ...patch } : it)),
              }
            : prev
        );
      }
      try {
        await api.patchPlacement({ id, ...patch });
      } catch {
        await refresh(true);
        toast({ title: "摆放没有保存上", sub: "网络打了个盹，请再试一次", kind: "plain" });
      }
    },
    [refresh, toast]
  );

  const placeItem = useCallback(
    async (invId: number) => {
      const x = 38 + Math.random() * 24;
      const y = 66 + Math.random() * 18;
      await patchPlacement(invId, { placed: true, x, y, scale: 1, rot: Math.random() * 10 - 5 });
      setDecorate(true);
      setScene("cabin");
      toast({ title: "已摆进小屋", sub: "拖动它找到最喜欢的一角", kind: "gift" });
    },
    [patchPlacement, toast]
  );

  const world: World = useMemo(
    () => ({
      openAI,
      data,
      entered,
      scene,
      go: (s) => { setScene(s); if (s !== "cabin") setDecorate(false); },
      enter,
      refresh,
      sendPostcard,
      markRead,
      claimGift,
      patchPlacement,
      placeItem,
      toast,
      audioStarted,
      levels,
      muted,
      presetId,
      setLevel,
      applyPreset,
      toggleMute,
      ensureAudio,
      theme,
      decorate,
      setDecorate,
      composerFor,
      openComposer: (f) => setComposerFor(f),
      closeComposer: () => setComposerFor(null),
    }),
    [openAI, data, entered, scene, enter, refresh, sendPostcard, markRead, claimGift, patchPlacement, placeItem, toast, audioStarted, levels, muted, presetId, setLevel, applyPreset, toggleMute, ensureAudio, theme, decorate, composerFor]
  );

  const anySound = Object.values(levels).some((v) => v > 0.01) && !muted;
  const themeAction = theme === "night" ? "切换日光模式" : "切换夜间模式";

  return (
    <WorldCtx.Provider value={world}>
      <div className={`isle-product scene-${scene} relative h-dvh w-full overflow-hidden bg-cream text-ink`}>
        <SceneCabin />
        <div className="paper-grain" aria-hidden />
        <AnimatePresence>
          {entered && (
            <ScenePage key={scene} scene={scene} scrollPositions={scrollPositions}>
              {scene === "cabin" && <CabinDecorations />}
              {scene === "drift" && <SceneDrift />}
              {scene === "mailbox" && <SceneMailbox />}
              {scene === "collection" && <SceneCollection />}
              {scene === "sanctuary" && <SceneSanctuary />}
            </ScenePage>
          )}
        </AnimatePresence>

        {/* HUD 顶栏 */}
        {entered && scene !== "cabin" && (
          <header className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-start justify-between px-4 pt-4 sm:px-6">
            <div className="pointer-events-auto flex items-center gap-2.5">
              <svg viewBox="0 0 64 64" className="h-10 w-10 drop-shadow-sm">
                <path d="M8 40 C10 32, 20 28, 32 28 C44 28, 54 32, 56 40 C57 47, 48 52, 32 52 C16 52, 7 47, 8 40 Z" fill="#7fa08a" stroke="#463b2c" strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M22 30 L22 20 L32 13 L42 20 L42 30 Z" fill="#f2e8d3" stroke="#463b2c" strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M20 21 L32 12 L44 21" fill="none" stroke="#c96f4a" strokeWidth="3" strokeLinecap="round" />
                <rect x="29" y="23" width="6" height="7" rx="1.5" fill="#e0ac4e" stroke="#463b2c" strokeWidth="2" />
              </svg>
              <div className="leading-none">
                <div className="font-hand text-2xl tracking-wide">暖屿</div>
                <div className="text-[10px] uppercase tracking-[0.35em] text-ink-soft" style={{ fontFamily: "Caveat, cursive", fontSize: 13, letterSpacing: "0.28em" }}>
                  Warm Isle
                </div>
              </div>
            </div>

            <div className="pointer-events-auto flex items-center gap-2.5">
              <button
                onClick={() => setDockOpen((v) => !v)}
                title="环境声"
                className="sketch-c paper-card shadow-doodle flex h-11 w-11 items-center justify-center transition-transform hover:-translate-y-0.5 relative"
              >
                {muted || !anySound ? <VolumeX size={17} /> : <Volume2 size={17} />}
                {anySound && (
                  <span className="absolute -bottom-1 flex items-end gap-[2.5px]">
                    {[0.9, 0.2, 0.55].map((d, i) => (
                      <i key={i} className="block h-2.5 w-[3px] rounded-full bg-terra" style={{ animation: `bar-dance 0.9s ease-in-out ${d}s infinite`, transformOrigin: "bottom" }} />
                    ))}
                  </span>
                )}
              </button>
              <button
                onClick={() => window.WarmIsleTheme?.set(theme === "day" ? "night" : "day")}
                title={themeAction}
                aria-label={themeAction}
                className="sketch-c paper-card shadow-doodle flex h-11 w-11 items-center justify-center transition-transform hover:-translate-y-0.5"
              >
                {theme === "night" ? <Sun size={17} /> : <Moon size={17} />}
              </button>
              <button
                onClick={() => world.go("mailbox")}
                title="信箱"
                className="sketch-c paper-card shadow-doodle relative flex h-11 w-11 items-center justify-center transition-transform hover:-translate-y-0.5"
              >
                <span key={bellRing.current} className={data && data.unread > 0 ? "anim-bell inline-flex" : "inline-flex"}>
                  <Mail size={18} />
                </span>
                {data && data.unread > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-cream bg-terra px-1 text-[11px] font-bold text-cream">
                    {data.unread}
                  </span>
                )}
              </button>
            </div>
          </header>
        )}

        {/* 底部罗盘导航 */}
        {entered && (
          <nav className="isle-nav absolute inset-x-0 bottom-4 z-40 flex justify-center">
            <div className="paper-card sketch-b shadow-doodle flex items-center gap-1.5 px-2.5 py-2 sm:gap-2.5 sm:px-4">
              {SCENES.map((s) => {
                const active = scene === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => world.go(s.id)}
                    aria-current={active ? "page" : undefined}
                    className={`group relative flex flex-col items-center gap-0.5 px-2.5 py-1 transition-transform hover:-translate-y-1 sm:px-3.5 ${active ? "text-terra" : "text-ink/75 hover:text-ink"}`}
                  >
                    <span className={`sketch-c flex h-9 w-9 items-center justify-center border transition-colors ${active ? "bg-terra/15 border-terra/60" : "border-transparent group-hover:bg-ink/5"}`}>
                      {NAV_ICONS[s.id]}
                    </span>
                    <span className="font-hand text-[13px] leading-none">{s.label}</span>
                    {s.id === "mailbox" && data && data.unread > 0 && (
                      <span className="absolute right-1 top-0 h-2.5 w-2.5 rounded-full bg-terra anim-glow" />
                    )}
                  </button>
                );
              })}
            </div>
          </nav>
        )}

        {/* 环境声混音台 */}
        {entered && scene === "cabin" && <button className="cabin-sound-entry" onClick={()=>setDockOpen(v=>!v)} aria-label="打开声音混音台"><Volume2 size={16}/></button>}
        <AmbienceDock open={dockOpen} onClose={() => setDockOpen(false)} />

        {entered && scene !== "cabin" && scene !== "sanctuary" && !composerFor && (
          <div className="isle-ai-entry">
            <button className="paper-card sketch shadow-doodle" onClick={() => openAI(scene === "collection" ? "memory" : scene === "drift" ? "write" : "vent")}>
              <Sparkles size={15} />
              <span>{scene === "drift" ? "不知道怎么开头？" : scene === "mailbox" ? "读完信，还想聊聊" : "我的安心便签"}</span>
              <small>AI</small>
            </button>
          </div>
        )}
        <AICompanion view={aiView} seed={aiSeed} onClose={() => setAIView(null)} />
        {/* 写信模态 */}
        <PostcardComposer />

        {/* Toast 队列 */}
        <div className="pointer-events-none absolute left-1/2 top-16 z-[90] flex w-[min(92vw,420px)] -translate-x-1/2 flex-col items-center gap-2">
          <AnimatePresence>
            {toasts.map((t) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: -16, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.96 }}
                className="paper-card sketch-c shadow-doodle flex w-full items-center gap-3 px-4 py-2.5"
              >
                <span className={`sketch-c flex h-9 w-9 shrink-0 items-center justify-center ${t.kind === "mail" ? "bg-dusty/15 text-dusty" : t.kind === "gift" ? "bg-terra/15 text-terra" : t.kind === "ok" ? "bg-sage/15 text-sage" : "bg-ink/5 text-ink-soft"}`}>
                  {t.kind === "mail" ? <Mail size={16} /> : t.kind === "gift" ? <Gift size={16} /> : t.kind === "ok" ? <Sparkles size={16} /> : <Feather size={16} />}
                </span>
                <div className="min-w-0">
                  <div className="font-hand text-[17px] leading-tight">{t.title}</div>
                  {t.sub && <div className="truncate text-xs text-ink-soft">{t.sub}</div>}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* 角标纸飞机 */}
        {entered && scene !== "cabin" && <TinyPlane className="anim-plane pointer-events-none absolute right-8 top-24 z-30 hidden w-10 opacity-70 lg:block" />}
      </div>
    </WorldCtx.Provider>
  );
}
