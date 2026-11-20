"use client";

import { useEffect, useRef, useState } from "react";

const DEVICE_WIDTH = 419;
const DEVICE_HEIGHT = 878;

export default function PhonePreview() {
  const stage = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.8);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setScale(Math.min(1, Math.max(0.1, Math.min((width - 44) / DEVICE_WIDTH, (height - 68) / DEVICE_HEIGHT))));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="phone-stage" ref={stage}>
      <div className="phone-presentation">
        <div className="phone-footprint" style={{ width: DEVICE_WIDTH * scale, height: DEVICE_HEIGHT * scale }}>
          <div className="iphone" style={{ transform: `scale(${scale})` }}>
            <span className="iphone-button iphone-action" aria-hidden="true" />
            <span className="iphone-button iphone-volume-up" aria-hidden="true" />
            <span className="iphone-button iphone-volume-down" aria-hidden="true" />
            <span className="iphone-button iphone-power" aria-hidden="true" />
            <span className="iphone-speaker" aria-hidden="true" />
            <div className="iphone-screen">
              <div className="iphone-status" aria-hidden="true">
                <span className="iphone-time">9:41</span>
                <div className="iphone-status-icons">
                  <svg viewBox="0 0 18 14" width="18" height="14"><path d="M1 10h2v3H1zm4-3h2v6H5zm4-3h2v9H9zm4-3h2v12h-2z" fill="currentColor" /></svg>
                  <svg viewBox="0 0 18 14" width="18" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M1 4a12 12 0 0 1 16 0M4 7a8 8 0 0 1 10 0M7 10a3 3 0 0 1 4 0" /><circle cx="9" cy="12.5" r="1" fill="currentColor" stroke="none" /></svg>
                  <svg viewBox="0 0 28 14" width="28" height="14"><rect x="1" y="1" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".5" /><rect x="3" y="3" width="19" height="8" rx="1.7" fill="currentColor" /><path d="M26 5v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                </div>
              </div>
              <div className="iphone-island" aria-hidden="true"><span className="iphone-camera" /></div>
              <iframe
                className="iphone-app"
                src="/experience/"
                title="暖屿 Warm Isle 交互体验"
                allow="autoplay"
              />
              <div className="iphone-home" aria-hidden="true"><span /></div>
            </div>
          </div>
        </div>
        <p className="phone-caption"><span>暖屿</span><span className="phone-caption-divider" aria-hidden="true" /><span>iPhone 交互体验</span></p>
      </div>
    </main>
  );
}
