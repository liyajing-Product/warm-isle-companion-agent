"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Gift, Plane, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useWorld } from "@/components/AppShell";
import { getPaperStyle, PAPER_STYLES, Postmark, StampArt, WaxSeal } from "@/components/doodle";
import { ItemArt } from "@/components/ItemArt";
import { draftLetter, hasRiskSignal } from "@/lib/ai-demo";
import { FriendDto } from "@/lib/types";

const STAMPS = [
  { id: "wave", name: "海浪" },
  { id: "mountain", name: "远山" },
  { id: "bird", name: "候鸟" },
  { id: "sprout", name: "新芽" },
  { id: "moon", name: "月亮" },
];

const PLACEHOLDERS = [
  "今天的天空、心情、或一句想说很久的话……",
  "写什么都好，远方会认真读完的。",
  "比如：昨晚梦到一座会漂流的岛……",
];

export default function PostcardComposer() {
  const w = useWorld();
  const [aiDraft, setAIDraft] = useState("");
  const [draftError, setDraftError] = useState("");
  const [original, setOriginal] = useState("");
  const [draftReady, setDraftReady] = useState(false);
  const [mood, setMood] = useState("委屈");
  const [ackLocal, setAckLocal] = useState(false);
  const [friend, setFriend] = useState<FriendDto | null>(null);
  const [style, setStyle] = useState("morning");
  const [stamp, setStamp] = useState("wave");
  const [message, setMessage] = useState("");
  const [giftInvId, setGiftInvId] = useState<number | null>(null);
  const [phase, setPhase] = useState<"edit" | "flying">("edit");
  const open = w.composerFor !== null;

  useEffect(() => {
    if (w.composerFor) {
      setFriend(w.composerFor);
      setStyle("morning");
      setStamp("wave");
      setMessage("");
      setGiftInvId(null);
      setPhase("edit");
      setAIDraft(""); setDraftError(""); setDraftReady(false); setAckLocal(false);
    }
  }, [w.composerFor]);

  const giftables = (w.data?.inventory ?? []).filter((i) => !i.placed);
  const paper = getPaperStyle(style, w.theme);
  const today = `${new Date().getFullYear()}.${String(new Date().getMonth() + 1).padStart(2, "0")}.${String(new Date().getDate()).padStart(2, "0")}`;

  const send = async () => {
    if (!friend || !message.trim() || phase === "flying" || !ackLocal) return;
    if (hasRiskSignal(message)) { w.openAI("support"); return; }
    setPhase("flying");
    try {
      await w.sendPostcard({
        friendId: friend.id,
        message: message.trim(),
        style,
        stamp,
        giftInvId: giftInvId ?? undefined,
      });
      window.setTimeout(() => w.closeComposer(), 900);
    } catch (e) {
      setPhase("edit");
      w.toast({ title: "纸飞机折返了", sub: e instanceof Error ? e.message : "请稍后再试", kind: "plain" });
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="postcard-overlay absolute inset-0 z-[88] flex items-start justify-center overflow-y-auto bg-[#3a3226]/45 p-4 backdrop-blur-[3px]"
          onClick={() => phase === "edit" && w.closeComposer()}
        >
          <motion.div
            initial={{ scale: 0.92, y: 26, rotate: -1 }}
            animate={phase === "flying" ? { x: "46vw", y: "-38vh", rotate: 12, scale: 0.42, opacity: 0 } : { scale: 1, y: 0, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 16, opacity: 0 }}
            transition={{ duration: phase === "flying" ? 0.9 : 0.4, ease: phase === "flying" ? "easeIn" : [0.22, 1, 0.36, 1] }}
            className="relative my-auto w-[min(94vw,760px)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="paper-card sketch rough grid gap-0 overflow-hidden shadow-[8px_10px_0_rgba(70,59,44,0.25)] md:grid-cols-[1fr_240px]">
              {/* 左：信纸本体 */}
              <div className="relative p-5 sm:p-7" style={{ background: paper.bg, color: paper.ink }}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-[11px] tracking-[0.3em] opacity-70">寄往 · TO</div>
                    <div className="mt-0.5 flex items-baseline gap-2 font-hand text-2xl">
                      {friend?.name ?? "远方的朋友"}
                      <span className="text-sm opacity-70">{friend ? `${friend.city} · ${friend.country}` : ""}</span>
                    </div>
                  </div>
                  <StampArt id={stamp} className="h-14 w-16 -rotate-3" />
                </div>

                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value.slice(0, 300))}
                  placeholder={PLACEHOLDERS[Math.floor(Math.random() * PLACEHOLDERS.length)]}
                  rows={7}
                  className="mt-4 w-full resize-none bg-transparent font-hand text-[21px] leading-9 placeholder:opacity-45"
                  style={{
                    backgroundImage: `repeating-linear-gradient(transparent, transparent 35px, ${paper.ink}33 35px, ${paper.ink}33 36px)`,
                    lineHeight: "36px",
                  }}
                  autoFocus
                />

                <div className="flex flex-wrap gap-1.5 text-[11px]">
                  <select aria-label="想表达的感受" value={mood} onChange={e=>setMood(e.target.value)} className="bg-cream/70 p-1 rounded">{["委屈","难过","生气","孤单","说不清"].map(m=><option key={m}>{m}</option>)}</select>
                  <button className="ai-inline !w-auto !m-0 !py-1 !px-2" onClick={()=>{if(hasRiskSignal(message)){w.openAI("support");return}setDraftError("");setAIDraft(draftLetter(message,mood).slice(0,300));}}>✧ 帮我开个头</button>
                  <button className="ai-inline !w-auto !m-0 !py-1 !px-2" onClick={()=>{if(!message.trim()){setDraftError("先写几个词，AI 才能整理你的原话。");return}setDraftError("");setAIDraft(`我想说的是：\n${message.trim()}`.slice(0,300));}}>只整理我的原话</button>
                </div>
                <p className="mt-2 text-[10px] opacity-65">本地情境演示 · 草稿需你确认，不自动寄出</p>
                {draftError && <p role="alert" className="text-xs text-terra mt-2">{draftError}</p>}
                {aiDraft && <section className="ai-draft"><b>建议草稿 · 可以不用</b><p>{aiDraft}</p><button onClick={()=>{setOriginal(message);setMessage(aiDraft);setAIDraft("");setDraftReady(true);}}>采用后继续修改</button><button onClick={()=>setAIDraft("")}>不用这个版本</button></section>}
                {draftReady && <button className="text-[10px] underline mt-2" onClick={()=>{setMessage(original);setDraftReady(false);}}>撤回 AI 修改，恢复原文</button>}
                <div className="mt-2 flex items-end justify-between">
                  <div className="text-[13px] opacity-75">
                    来自{w.data?.profile.city ?? "小岛"} · {w.data?.profile.name ?? "旅人"}
                    <span className="ml-2 opacity-60">即日 · 有风</span>
                  </div>
                  <div className="relative h-16 w-16 opacity-80">
                    <Postmark city={friend?.city ?? "暖屿"} date={today} color={paper.ink} />
                  </div>
                </div>
                <div className="absolute bottom-2 right-5 text-[11px] opacity-60">{message.length}/300</div>
                {giftInvId !== null && (
                  <div className="absolute left-5 top-[112px] rotate-[-6deg]">
                    <WaxSeal className="h-10 w-10" ch="礼" color="#b4543c" />
                  </div>
                )}
              </div>

              {/* 右：选择与设置 */}
              <div className="flex flex-col gap-4 border-t-2 border-dashed border-ink/20 bg-paper/70 p-5 md:border-l-2 md:border-t-0">
                <div className="flex items-center justify-between">
                  <span className="font-hand text-[17px]">信的质地</span>
                  <button aria-label="收起信纸" onClick={() => w.closeComposer()} className="sketch-c flex h-7 w-7 items-center justify-center bg-ink/5 text-ink-soft hover:text-ink">
                    <X size={14} />
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {Object.entries(PAPER_STYLES).map(([id, p]) => (
                    <button
                      key={id}
                      onClick={() => setStyle(id)}
                      className={`sketch-in flex items-center gap-1.5 px-2.5 py-1 text-[12.5px] transition-all hover:-translate-y-0.5 ${style === id ? "bg-terra text-cream" : "bg-cream/80"}`}
                    >
                      <span className="h-3.5 w-3.5 rounded-full border border-ink/40" style={{ background: p.deco }} />
                      {p.name}
                    </button>
                  ))}
                </div>

                <div>
                  <div className="mb-1.5 font-hand text-[17px]">挑一张邮票</div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {STAMPS.map((s) => (
                      <button
                        key={s.id}
                        title={s.name}
                        onClick={() => setStamp(s.id)}
                        className={`sketch-in p-1 transition-all hover:-translate-y-0.5 ${stamp === s.id ? "bg-terra/20 ring-2 ring-terra/60" : "bg-cream/70"}`}
                      >
                        <StampArt id={s.id} className="h-8 w-full" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="min-h-0 flex-1">
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="font-hand text-[17px]">附一件小物</span>
                    <span className="text-[10.5px] text-ink-soft">{giftables.length} 件可选</span>
                  </div>
                  <div className="scroll-thin flex max-h-36 flex-wrap gap-2 overflow-y-auto pr-1">
                    {giftables.length === 0 && (
                      <p className="w-full pt-1 text-[11.5px] leading-5 text-ink-soft">
                        收藏柜里暂时没有可赠的物件。先收下一些远方的礼物，再让爱继续漂流吧。
                      </p>
                    )}
                    {giftables.map((g) => (
                      <button
                        key={g.invId}
                        onClick={() => setGiftInvId(giftInvId === g.invId ? null : g.invId)}
                        title={g.name}
                        className={`sketch-in relative flex w-[52px] flex-col items-center bg-cream/80 p-1 transition-all hover:-translate-y-0.5 ${giftInvId === g.invId ? "ring-2 ring-terra bg-terra/10" : ""}`}
                      >
                        <ItemArt id={g.itemId} w={34} />
                        {giftInvId === g.invId && (
                          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-terra text-cream">
                            <Check size={10} />
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex items-start gap-2 text-[10px] leading-5"><input type="checkbox" checked={ackLocal} onChange={e=>setAckLocal(e.target.checked)}/><span>确认寄给虚拟旅人；信件保存在此浏览器，不发给真人。AI 回复为本地演示。</span></label>
                <button
                  onClick={send}
                  disabled={!message.trim() || phase === "flying" || !ackLocal}
                  className="sketch shadow-doodle mt-auto flex items-center justify-center gap-2 bg-terra py-3 font-hand text-lg text-cream transition-all hover:-translate-y-0.5 hover:rotate-[-0.5deg] disabled:opacity-40"
                >
                  <Plane size={18} />
                  {phase === "flying" ? "正飞过云层…" : "折成纸飞机寄出"}
                </button>
                {giftInvId !== null && (
                  <p className="flex items-center gap-1 text-[10.5px] leading-4 text-ink-soft">
                    <Gift size={11} className="shrink-0 text-terra" />
                    小物随信远行，小屋里的位置会空出来
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
