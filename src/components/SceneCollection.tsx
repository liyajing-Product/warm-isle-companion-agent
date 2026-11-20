"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Armchair, HelpCircle, House, Sparkles, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useWorld } from "@/components/AppShell";
import { RarityBadge, SectionTitle, Tape } from "@/components/doodle";
import { ItemArt } from "@/components/ItemArt";
import { CatalogDto, InvItemDto } from "@/lib/types";

export default function SceneCollection() {
  const w = useWorld();
  const catalog = w.data?.catalog ?? [];
  const inventory = w.data?.inventory ?? [];
  const [selected, setSelected] = useState<string | null>(null);

  const ownedByItem = useMemo(() => {
    const map = new Map<string, InvItemDto[]>();
    for (const inv of inventory) {
      const arr = map.get(inv.itemId) ?? [];
      arr.push(inv);
      map.set(inv.itemId, arr);
    }
    return map;
  }, [inventory]);

  const selCatalog: CatalogDto | null = catalog.find((c) => c.id === selected) ?? null;
  const selOwned = selected ? ownedByItem.get(selected) ?? [] : [];
  const ownedCount = ownedByItem.size;
  const progress = catalog.length ? Math.round((ownedCount / catalog.length) * 100) : 0;

  return (
    <div className="isle-page collection-page scroll-thin absolute inset-0 overflow-y-auto px-4 pb-32 pt-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          zh="收藏柜"
          en="cabinet of wonders"
          right={
            <div className="text-right">
              <div className="font-hand text-[15px] text-ink/80">{ownedCount} / {catalog.length} 件</div>
              <div className="mt-1 h-1.5 w-32 overflow-hidden rounded-full border border-ink/30 bg-cream/70">
                <div className="h-full rounded-full bg-gradient-to-r from-sage to-terra transition-all duration-700" style={{ width: `${progress}%` }} />
              </div>
            </div>
          }
        />
        <button className="collection-note-entry" onClick={()=>w.openAI("memory")}><Sparkles size={16}/><span><b>我的安心便签</b><small>收藏支持过自己的那一小步</small></span><span>↗</span></button>
        <p className="mt-1 max-w-xl text-[12.5px] leading-5 text-ink-soft">
          每一件小物都记得出发的地方。寄出明信片，远方的回音里常常会裹着新的收藏。
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_minmax(300px,380px)]">
          {/* 图鉴网格 */}
          <div className="grid grid-cols-3 gap-3.5 sm:grid-cols-4 xl:grid-cols-5">
            {catalog.map((c, i) => {
              const owned = ownedByItem.get(c.id) ?? [];
              const isOwned = owned.length > 0;
              const isSel = selected === c.id;
              return (
                <motion.button
                  key={c.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.025 * i }}
                  whileHover={{ y: -4, rotate: i % 2 ? 1 : -1 }}
                  onClick={() => setSelected(isSel ? null : c.id)}
                  className={`paper-card sketch-c relative flex aspect-[4/5] flex-col items-center justify-center gap-1 p-2 shadow-doodle transition-colors ${isSel ? "ring-2 ring-terra" : ""} ${!isOwned ? "opacity-90" : ""}`}
                >
                  {isOwned ? (
                    <>
                      <ItemArt id={c.id} w={58} />
                      <span className="mt-1 w-full truncate text-center font-hand text-[13.5px] leading-none">{c.name}</span>
                      <span className="text-[10px] text-ink-soft">{c.category}</span>
                      {owned.length > 1 && (
                        <span className="absolute right-1.5 top-1.5 rounded-full bg-dusty/15 px-1.5 text-[10px] font-bold text-dusty">×{owned.length}</span>
                      )}
                      {owned.some((o) => o.placed) && (
                        <span className="absolute left-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-sage/20 text-sage" title="已在小屋中">
                          <House size={11} />
                        </span>
                      )}
                    </>
                  ) : (
                    <>
                      <ItemArt id={c.id} w={58} faded />
                      <span className="mt-1 flex items-center gap-1 font-hand text-[13.5px] text-ink-soft">
                        <HelpCircle size={11} />未曾谋面
                      </span>
                      <span className="text-[10px] text-ink-soft/70">{c.origin.split(" · ")[0]}方向</span>
                    </>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* 详情侧栏（大屏） */}
          <div className="hidden lg:block">
            <AnimatePresence mode="wait">
              {selCatalog ? (
                <DetailPanel key={selCatalog.id} catalog={selCatalog} owned={selOwned} onClose={() => setSelected(null)} />
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="paper-card sketch-c sticky top-24 flex min-h-[300px] flex-col items-center justify-center p-8 text-center text-ink-soft"
                >
                  <Sparkles size={22} className="mb-2 text-butter" />
                  <p className="font-hand text-[16px] leading-7">点一点左边的格子<br />听听每件小物的故事</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* 移动端详情浮层 */}
      <AnimatePresence>
        {selCatalog && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="fixed inset-x-3 bottom-[92px] z-[60] lg:hidden"
          >
            <DetailPanel catalog={selCatalog} owned={selOwned} onClose={() => setSelected(null)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DetailPanel({ catalog, owned, onClose }: { catalog: CatalogDto; owned: InvItemDto[]; onClose: () => void }) {
  const w = useWorld();
  const isOwned = owned.length > 0;
  const placedOne = owned.find((o) => o.placed);
  const shelfOne = owned.find((o) => !o.placed);

  return (
    <motion.div
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 18 }}
      className="paper-card sketch sticky top-24 overflow-hidden p-5 shadow-doodle"
    >
      <Tape className="-top-2 left-10" tone="#e3c3b2" />
      <button onClick={onClose} className="sketch-c absolute right-3 top-3 flex h-7 w-7 items-center justify-center bg-ink/5 text-ink-soft hover:text-ink">
        <X size={13} />
      </button>
      <div className="flex items-center gap-2">
        <span className="text-[11px] tracking-[0.28em] text-ink-soft">{catalog.category}</span>
        <RarityBadge rarity={catalog.rarity} />
      </div>
      <h3 className="mt-1.5 font-hand text-[26px] leading-tight">{isOwned ? catalog.name : "一件还未相遇的小物"}</h3>
      {isOwned && <div className="text-[12px] text-ink-soft">{catalog.origin}</div>}

      <div className="relative mx-auto my-4 flex h-48 w-48 items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-ink/4 blur-[2px]" style={{ background: "radial-gradient(circle, rgba(224,172,78,0.16), transparent 70%)" }} />
        <div className="anim-float relative">
          <ItemArt id={catalog.id} w={170} faded={!isOwned} />
        </div>
      </div>

      <p className="border-l-2 pl-3 text-[13px] leading-6 text-ink/80" style={{ borderImage: "none", borderColor: "color-mix(in srgb, var(--color-ink) 30%, transparent)" }}>
        {isOwned ? catalog.story : "隔着一层薄雾，还看不清它的模样。给它的故乡寄一封信吧，也许回信里就有它的车票。"}
      </p>

      {isOwned && (
        <div className="mt-4 flex gap-2.5">
          {shelfOne && (
            <button
              onClick={() => w.placeItem(shelfOne.invId)}
              className="sketch shadow-doodle flex flex-1 items-center justify-center gap-1.5 bg-sage py-2 font-hand text-[15px] text-cream transition-all hover:-translate-y-0.5"
            >
              <Armchair size={15} />摆进小屋
            </button>
          )}
          {placedOne && !shelfOne && (
            <button
              onClick={() => { w.setDecorate(placedOne?.source !== "starter"); w.go("cabin"); }}
              className="sketch shadow-doodle flex flex-1 items-center justify-center gap-1.5 bg-dusty py-2 font-hand text-[15px] text-cream transition-all hover:-translate-y-0.5"
            >
              <House size={15} />它在小屋里 · 去看看
            </button>
          )}
          {placedOne && shelfOne && (
            <button
              onClick={() => { w.setDecorate(placedOne?.source !== "starter"); w.go("cabin"); }}
              className="sketch shadow-doodle flex flex-1 items-center justify-center gap-1.5 bg-dusty/80 py-2 font-hand text-[15px] text-cream transition-all hover:-translate-y-0.5"
            >
              <House size={15} />去看看它
            </button>
          )}
        </div>
      )}
      {isOwned && owned[0].note && <div className="mt-3 text-center text-[11px] text-ink-soft">—— {owned[0].note} ——</div>}
    </motion.div>
  );
}
