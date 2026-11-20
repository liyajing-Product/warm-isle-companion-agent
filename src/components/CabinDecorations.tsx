"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, PackageOpen, Plus, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useWorld } from "@/components/AppShell";

import { ItemArt } from "@/components/ItemArt";
import { Tape } from "@/components/doodle";


export default function CabinDecorations() {
  const w = useWorld();
  const roomRef = useRef<HTMLDivElement>(null);
  const [roomW, setRoomW] = useState(1100);
  const [selected, setSelected] = useState<number | null>(null);
  const [draggingId, setDraggingId] = useState<number | null>(null);
  const [dragPos, setDragPos] = useState<Record<number, { x: number; y: number }>>({});
  const dragRef = useRef<{ invId: number } | null>(null);
  const dragPosRef = useRef(dragPos);
  dragPosRef.current = dragPos;
  const patchPlacement = w.patchPlacement;

  const placed = w.data?.inventory.filter((i) => i.placed && i.source !== "starter") ?? [];
  const shelf = w.data?.inventory.filter((i) => !i.placed) ?? [];

  const scaleFactor = Math.min(1.08, Math.max(0.56, roomW / 1180));

  useEffect(() => {
    const el = roomRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setRoomW(el.clientWidth));
    ro.observe(el);
    setRoomW(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  // 拖拽监听
  useEffect(() => {
    if (draggingId === null) return;
    const room = roomRef.current;
    if (!room) return;
    const rect = room.getBoundingClientRect();
    const move = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag) return;
      const x = Math.max(3, Math.min(97, ((e.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(10, Math.min(95, ((e.clientY - rect.top) / rect.height) * 100));
      setDragPos((prev) => ({ ...prev, [drag.invId]: { x, y } }));
    };
    const up = () => {
      const drag = dragRef.current;
      if (drag) {
        const pos = dragPosRef.current[drag.invId];
        if (pos) patchPlacement(drag.invId, { x: pos.x, y: pos.y }, true);
        dragRef.current = null;
      }
      setDraggingId(null);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [draggingId, patchPlacement]);

  // 拖拽结束后清理本地覆盖
  useEffect(() => {
    if (draggingId === null) setDragPos({});
  }, [draggingId]);

  useEffect(() => { if (!w.decorate) setSelected(null); }, [w.decorate]);

  const selItem = placed.find((p) => p.invId === selected) ?? null;


  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
      <div ref={roomRef} className="absolute inset-0 pointer-events-none">
        {/* 摆放的物件 */}
        {placed.map((item) => {
          const pos = dragPos[item.invId] ?? { x: item.x ?? 50, y: item.y ?? 70 };
          const wpx = item.width * item.scale * scaleFactor;
          const isSel = w.decorate && selected === item.invId;
          return (
            <div
              key={item.invId}
              className={`absolute select-none ${w.decorate ? "grabbable touch-none pointer-events-auto" : "pointer-events-none"}`}
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: `translate(-50%, -82%) rotate(${item.rot}deg)`,
                zIndex: Math.round(pos.y) + 10,
                width: wpx,
              }}
              onPointerDown={(e) => {
                if (!w.decorate) return;
                e.preventDefault();
                setSelected(item.invId);
                setDraggingId(item.invId);
                dragRef.current = { invId: item.invId };
                try {
                  (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
                } catch { /* noop */ }
              }}
            >
              <div className={item.itemId === "cat" ? "" : "transition-transform duration-200 hover:scale-[1.03]"}>
                <ItemArt id={item.itemId} w={wpx} className={item.itemId === "cat" ? "" : ""} />
              </div>
              {w.decorate && isSel && (
                <div className="pointer-events-none absolute -inset-2 rounded-2xl border-2 border-dashed border-terra/80" />
              )}
            </div>
          );
        })}
      </div>

      {/* 选中物件的工具条 */}
      <AnimatePresence>
        {w.decorate && selItem && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="pointer-events-auto paper-card sketch-c shadow-doodle absolute left-1/2 top-[calc(50%-190px)] z-40 flex -translate-x-1/2 items-center gap-2 px-3 py-2"
          >
            <span className="mr-1 font-hand text-[15px]">{selItem.name}</span>
            <ToolBtn title="放大" onClick={() => w.patchPlacement(selItem.invId, { scale: selItem.scale + 0.12 })}><Plus size={14} /></ToolBtn>
            <ToolBtn title="缩小" onClick={() => w.patchPlacement(selItem.invId, { scale: selItem.scale - 0.12 })}><Minus size={14} /></ToolBtn>
            <ToolBtn title="转一转" onClick={() => w.patchPlacement(selItem.invId, { rot: selItem.rot <= -8 ? 6 : -8 })}><RotateCcw size={14} /></ToolBtn>
            <ToolBtn title="收回收藏柜" onClick={() => { w.patchPlacement(selItem.invId, { placed: false }); setSelected(null); }}><PackageOpen size={14} /></ToolBtn>
            <span className="ml-1 text-[11px] text-ink-soft">拖动我 · 找到最喜欢的一角</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 装扮抽屉：未摆放的藏品 */}
      <AnimatePresence>
        {w.decorate && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="pointer-events-auto absolute inset-x-3 bottom-[158px] z-30 sm:left-1/2 sm:w-[min(92vw,760px)] sm:-translate-x-1/2 sm:inset-x-auto"
          >
            <div className="paper-card sketch-b shadow-doodle relative px-4 pb-3 pt-3.5">
              <Tape className="-top-2.5 left-8" tone="#bcd0c2" />
              <div className="mb-1.5 flex items-center justify-between px-1">
                <span className="font-hand text-[15px] text-ink/85">收藏柜里的物件</span>
                <span className="text-[11px] text-ink-soft">{shelf.length > 0 ? "点一点，摆进房间" : "柜子里空空的——去远方寄信，换回礼物吧"}</span>
              </div>
              <div className="scroll-thin flex gap-2.5 overflow-x-auto pb-1">
                {shelf.map((item) => (
                  <button
                    key={item.invId}
                    onClick={() => w.placeItem(item.invId)}
                    className="sketch-c group flex w-[86px] shrink-0 flex-col items-center gap-1 bg-cream/80 px-1.5 py-2 transition-all hover:-translate-y-1 hover:bg-cream"
                    title={item.story}
                  >
                    <ItemArt id={item.itemId} w={44} />
                    <span className="w-full truncate text-center font-hand text-[12.5px] leading-none">{item.name}</span>
                  </button>
                ))}
                {shelf.length === 0 && (
                  <div className="flex h-[86px] w-full items-center justify-center text-ink-soft">
                    <PackageOpen size={14} className="mr-1.5 opacity-50" />
                    <span className="font-hand text-sm">柜门吱呀一声，只有风进来</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ToolBtn({ children, onClick, title }: { children: React.ReactNode; onClick: () => void; title: string }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="sketch-c flex h-8 w-8 items-center justify-center bg-ink/5 text-ink transition-all hover:-translate-y-0.5 hover:bg-ink/10"
    >
      {children}
    </button>
  );
}
