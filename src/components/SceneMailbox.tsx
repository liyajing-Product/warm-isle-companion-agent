"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CornerUpLeft, Gift, MailOpen, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useWorld } from "@/components/AppShell";
import { getPaperStyle, Postmark, RarityBadge, SectionTitle, StampArt, Tape, WaxSeal } from "@/components/doodle";
import { api, InboxCard, SentCard } from "@/lib/types";

export default function SceneMailbox() {
  const w = useWorld();
  const [inbox, setInbox] = useState<InboxCard[]>([]);
  const [sent, setSent] = useState<SentCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [reading, setReading] = useState<InboxCard | null>(null);

  const load = useCallback(async () => {
    try {
      const r = await api.postcards();
      setInbox(r.inbox);
      setSent(r.sent);
    } catch {
      /* 下轮再来 */
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, w.data?.unread]);

  const openCard = async (card: InboxCard) => {
    setReading(card);
    if (!card.read) {
      setInbox((prev) => prev.map((c) => (c.id === card.id ? { ...c, read: true } : c)));
      await w.markRead(card.id);
    }
  };

  const claim = async () => {
    if (!reading) return;
    await w.claimGift(reading.id);
    setInbox((prev) => prev.map((c) => (c.id === reading.id ? { ...c, giftClaimed: true } : c)));
    setReading((prev) => (prev ? { ...prev, giftClaimed: true } : prev));
  };

  const reply = () => {
    if (!reading) return;
    const f = w.data?.friends.find((x) => x.id === reading.friendId) ?? null;
    setReading(null);
    if (f) w.openComposer(f);
  };

  const readingPaper = getPaperStyle(reading?.style ?? "morning", w.theme);

  const fmt = (iso: string) => {
    const d = new Date(iso);
    return `${d.getMonth() + 1}月${d.getDate()}日`;
  };

  return (
    <div className="isle-page mailbox-page scroll-thin absolute inset-0 overflow-y-auto px-4 pb-32 pt-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle zh="信箱" en="mailbox" right={
            <div className="paper-card sketch-in px-3 py-1 font-hand text-[14px] text-ink/80">
              {w.data?.unread ? `${w.data.unread} 封待拆` : "都读完了，很安心"}
            </div>
          } />
        </div>
        <p className="mt-1 max-w-lg text-[12.5px] leading-5 text-ink-soft">
          来信来自虚拟旅人，不是真人。新回信会针对你写下的内容回应；本版为本地规则演示。
        </p>

        {loading ? (
          <div className="mt-16 flex justify-center font-hand text-lg text-ink-soft">邮差正穿过晨雾…</div>
        ) : (
          <>
            <div className="mail-grid mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {/* 手绘信箱头图卡 */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                className="sketch rough relative overflow-hidden shadow-doodle sm:row-span-1"
              >
                <img src="/painted/assets/login-companion-v11.png" alt="" className="h-[160px] w-full object-cover object-[50%_28%]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3a2c22]/45 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 font-hand text-[15px] leading-6 text-cream">
                  给今天的你，留一封慢慢读的信。
                </div>
              </motion.div>

              {inbox.map((card, i) => {
                const paper = getPaperStyle(card.style, w.theme);
                return (
                  <motion.button
                    key={card.id}
                    initial={{ opacity: 0, y: 16, rotate: (i % 2 ? 1.4 : -1.4) }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * (i + 1) }}
                    whileHover={{ y: -5, rotate: 0 }}
                    onClick={() => openCard(card)}
                    className={`relative flex min-h-[190px] flex-col p-4 text-left sketch shadow-doodle ${!card.read ? "anim-glow" : ""}`}
                    style={{ background: paper.bg, color: paper.ink }}
                  >
                    {!card.read && <WaxSeal className="absolute -left-2.5 -top-2.5 h-11 w-11 rotate-[-10deg]" ch="信" color={card.palette} />}
                    <div className="flex items-start justify-between">
                      <div className="font-hand text-[20px] leading-tight">
                        {card.friendName}
                        <span className="ml-2 text-[12px] opacity-70">{card.friendCity} · {card.friendCountry}</span>
                      </div>
                      <StampArt id={card.stamp} className="h-11 w-12 rotate-2 opacity-80" />
                    </div>
                    <p className="mt-2 line-clamp-3 flex-1 font-hand text-[15px] leading-6 opacity-90">
                      {card.message}
                    </p>
                    <div className="mt-2 flex items-center justify-between border-t border-dashed pt-2" style={{ borderColor: `${paper.ink}44` }}>
                      <span className="text-[11px] opacity-70">{fmt(card.createdAt)} · {card.km.toLocaleString()} km</span>
                      <span className="flex items-center gap-1.5 text-[11.5px]">
                        {card.giftItemId && (
                          <span className={`inline-flex items-center gap-1 px-1.5 rounded-full border ${card.giftClaimed ? "opacity-50" : "bg-butter/30"} border-current`}>
                            <Gift size={11} />{card.giftClaimed ? "礼物已收" : "附有礼物"}
                          </span>
                        )}
                        {card.read ? <MailOpen size={13} className="opacity-60" /> : <span className="font-hand text-[13px] text-terra">未拆</span>}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* 寄出的信 */}
            <div className="mt-10">
              <SectionTitle zh="寄出的回声" en="sent" right={<span className="text-[11.5px] text-ink-soft">{sent.length} 封在途 / 已抵达</span>} />
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {sent.map((card, i) => (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i }}
                    className="paper-card sketch-in flex items-start gap-3 p-3.5"
                  >
                    <span className="sketch-c mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center" style={{ background: `${card.palette}1c`, color: card.palette }}>
                      <CornerUpLeft size={15} style={{ transform: "scaleX(-1)" }} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-hand text-[16px]">致 {card.friendName}</span>
                        <span className="shrink-0 text-[10.5px] text-ink-soft">{fmt(card.createdAt)}</span>
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-[12px] leading-4.5 text-ink/70">{card.message}</p>
                      {card.giftName && (
                        <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-dusty/10 px-2 py-0.5 text-[10.5px] text-dusty">
                          <Gift size={10} />同「{card.giftName}」一起寄出
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
                {sent.length === 0 && (
                  <p className="col-span-full pt-2 text-center font-hand text-[15px] text-ink-soft">
                    还没有寄出任何信。第一封，往往只需要一句「你好，远方」。
                  </p>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* 读信模态 */}
      <AnimatePresence>
        {reading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mail-reading-overlay fixed inset-0 z-[88] flex items-center justify-center overflow-y-auto bg-[#3a3226]/50 p-4 backdrop-blur-[3px]"
            onClick={() => setReading(null)}
          >
            <motion.div
              initial={{ scale: 0.9, rotate: -2.5, y: 30 }}
              animate={{ scale: 1, rotate: 0, y: 0 }}
              exit={{ scale: 0.94, rotate: 1.5, y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              className="relative w-[min(94vw,560px)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="sketch rough relative overflow-hidden p-6 shadow-[8px_10px_0_rgba(40,32,20,0.3)] sm:p-8"
                style={{ background: readingPaper.bg, color: readingPaper.ink }}
              >
                <Tape className="-top-0.5 left-8" />
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[10.5px] tracking-[0.3em] opacity-70">来信 · FROM</div>
                    <div className="mt-0.5 font-hand text-[26px] leading-tight">
                      {reading.friendName}
                      <span className="ml-2 text-[13px] opacity-70">{reading.friendCity} · {reading.friendCountry}</span>
                    </div>
                    <div className="text-[11px] opacity-70">相距 {reading.km.toLocaleString()} km · {new Date(reading.createdAt).toLocaleDateString("zh-CN")}</div>
                  </div>
                  <StampArt id={reading.stamp} className="h-14 w-16 rotate-3" />
                </div>

                <p className="mt-4 whitespace-pre-wrap font-hand text-[20px] leading-9">{reading.message}</p>

                {reading.giftItemId && (
                  <div className="mt-4 flex items-center gap-3 border-2 border-dashed p-3" style={{ borderColor: `${readingPaper.ink}55` }}>
                    <span className="sketch-c flex h-12 w-12 shrink-0 items-center justify-center bg-butter/25 text-[#9a7420]">
                      <Gift size={20} />
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 font-hand text-[17px]">
                        {reading.giftName}
                        {reading.giftRarity && <RarityBadge rarity={reading.giftRarity} />}
                      </div>
                      <div className="text-[11.5px] opacity-75">{reading.giftClaimed ? "已被你郑重收进收藏柜" : "信里用旧报纸仔细包着一件小物"}</div>
                    </div>
                    {!reading.giftClaimed && (
                      <button
                        onClick={claim}
                        className="sketch shrink-0 bg-terra px-3.5 py-1.5 font-hand text-[14px] text-cream shadow-doodle transition-all hover:-translate-y-0.5"
                      >
                        收下礼物
                      </button>
                    )}
                  </div>
                )}

                <p className="mt-4 text-[11px] opacity-70">{reading.aiGenerated ? "✧ 针对来信的情境回应 · 本地模拟，未接入模型" : "预设虚拟角色来信"}</p>
                <button className="ai-inline" onClick={() => w.openAI("vent", "读完这封信，我想说：")}>读完信，和小屿接着聊</button>
                <div className="mt-5 flex items-center justify-between">
                  <Postmark city={reading.friendCity} date={fmt(reading.createdAt)} className="h-14 w-14 opacity-80" color={readingPaper.ink} />
                  <div className="flex gap-2.5">
                    <button onClick={reply} className="sketch shadow-doodle flex items-center gap-1.5 bg-dusty px-4 py-2 font-hand text-[15px] text-cream transition-all hover:-translate-y-0.5">
                      <Sparkles size={14} />回一封
                    </button>
                    <button onClick={() => setReading(null)} className="sketch shadow-doodle flex items-center gap-1.5 bg-cream/85 px-4 py-2 font-hand text-[15px] text-ink transition-all hover:-translate-y-0.5">
                      <X size={14} />合上信纸
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
