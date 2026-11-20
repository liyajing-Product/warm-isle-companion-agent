"use client";

import { useCallback, useEffect, useRef } from "react";
import { useWorld } from "./AppShell";
import { ambience } from "@/lib/ambience";

export default function SceneCabin() {
  const world = useWorld();
  const frame = useRef<HTMLIFrameElement>(null);
  const current = useRef(world);
  current.current = world;

  const send = useCallback((type: string, value: boolean) => {
    frame.current?.contentWindow?.postMessage({ source: "warm-isle-app", type, value }, location.origin);
  }, []);

  useEffect(() => {
    function receive(event: MessageEvent) {
      if (event.origin !== location.origin || event.source !== frame.current?.contentWindow || event.data?.source !== "warm-isle-scene") return;
      const { type, name } = event.data;
      const state = current.current;
      if (type === "entered" && !state.entered) void state.enter(String(name || "旅人"), state.data?.profile.city || "杭州");
      if (type === "chat") state.openAI("vent");
      if (type === "decorate" && state.scene === "cabin" && state.entered) state.setDecorate(!state.decorate);
      if (type === "ready") {
        send("active", state.scene === "cabin");
        send("decorate", state.decorate);
      }
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [send]);

  useEffect(() => { send("decorate", world.decorate); }, [send, world.decorate]);

  useEffect(() => {
    send("active", world.scene === "cabin");
    if (world.scene === "cabin" && world.entered) ambience.applyPreset({});
  }, [send, world.scene, world.entered]);

  const visible = !world.entered || world.scene === "cabin";
  return <iframe
    ref={frame}
    src="/painted/index.html"
    title="暖屿手绘小屋 · 窗户、台灯、窗帘和猫咪可互动"
    allow="autoplay"
    className="painted-cabin"
    data-visible={visible}
    aria-hidden={!visible || undefined}
    inert={!visible}
  />;
}
