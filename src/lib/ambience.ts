/* 程序化白噪音引擎：雨 / 海浪 / 风 / 篝火 / 虫鸣 / 鸟啼，全部用 Web Audio 合成 */

export type TrackId = "rain" | "waves" | "wind" | "fire" | "night" | "birds";

export const TRACKS: Array<{ id: TrackId; label: string; icon: string; max: number }> = [
  { id: "rain", label: "落雨", icon: "CloudRain", max: 0.5 },
  { id: "waves", label: "海浪", icon: "Waves", max: 0.85 },
  { id: "wind", label: "穿堂风", icon: "Wind", max: 0.55 },
  { id: "fire", label: "炉火", icon: "Flame", max: 0.9 },
  { id: "night", label: "夜虫", icon: "Moon", max: 0.5 },
  { id: "birds", label: "晨鸟", icon: "Bird", max: 0.5 },
];

export const PRESETS: Array<{ id: string; name: string; hint: string; mix: Partial<Record<TrackId, number>> }> = [
  { id: "hearth", name: "壁炉雨夜", hint: "雨叩窗 · 柴火噼啪", mix: { rain: 0.75, fire: 0.62, night: 0.14 } },
  { id: "forest", name: "晨雾森林", hint: "风过针叶 · 鸟声很远", mix: { wind: 0.52, birds: 0.72, night: 0.12 } },
  { id: "ocean", name: "潮汐海岸", hint: "涨落往复 · 呼吸同频", mix: { waves: 0.9, wind: 0.26, birds: 0.2 } },
  { id: "snow", name: "雪原篝火", hint: "风掠雪面 · 篝火守夜", mix: { wind: 0.56, fire: 0.5, night: 0.3 } },
  { id: "meadow", name: "花田午后", hint: "草浪起伏 · 蒲公英起飞", mix: { wind: 0.36, birds: 0.58, night: 0.26 } },
  { id: "silence", name: "慢慢静音", hint: "只留纸与呼吸", mix: {} },
];

type Track = { level: number; max: number; gain: GainNode };

class AmbienceEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private brownBuf: AudioBuffer | null = null;
  private tracks = new Map<TrackId, Track>();
  private schedTimers: number[] = [];
  private listeners = new Set<() => void>();
  muted = false;
  started = false;

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }
  private emit() {
    this.listeners.forEach((f) => f());
  }

  getLevel(id: TrackId) {
    return this.tracks.get(id)?.level ?? 0;
  }
  snapshot(): Record<TrackId, number> {
    return {
      rain: this.getLevel("rain"),
      waves: this.getLevel("waves"),
      wind: this.getLevel("wind"),
      fire: this.getLevel("fire"),
      night: this.getLevel("night"),
      birds: this.getLevel("birds"),
    };
  }

  ensure() {
    if (!this.ctx) {
      const AC: typeof AudioContext | undefined =
        typeof window !== "undefined"
          ? window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
          : undefined;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.9;
      this.master.connect(this.ctx.destination);
      this.buildBuffers();
      this.buildTracks();
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
    if (!this.started) {
      this.started = true;
      this.startSchedulers();
      this.emit();
    }
  }

  private buildBuffers() {
    const ctx = this.ctx!;
    const len = ctx.sampleRate * 4;
    const white = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = white.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    this.noiseBuf = white;
    const brown = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = brown.getChannelData(ch);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        last = (last + 0.02 * w) / 1.02;
        d[i] = last * 3.2;
      }
    }
    this.brownBuf = brown;
  }

  private noiseSource(buf: AudioBuffer) {
    const src = this.ctx!.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.start();
    return src;
  }

  private addTrack(id: TrackId, max: number, level = 0) {
    const gain = this.ctx!.createGain();
    gain.gain.value = 0;
    gain.connect(this.master!);
    this.tracks.set(id, { level, max, gain });
    return gain;
  }

  private buildTracks() {
    const ctx = this.ctx!;
    const noise = this.noiseBuf!;
    const brown = this.brownBuf!;

    /* 雨：低通白噪 + 高频细碎拍打层 */
    {
      const out = this.addTrack("rain", 0.5);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 1500;
      this.noiseSource(noise).connect(lp);
      const g1 = ctx.createGain();
      g1.gain.value = 0.85;
      lp.connect(g1).connect(out);
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 4800;
      this.noiseSource(noise).connect(hp);
      const g2 = ctx.createGain();
      g2.gain.value = 0.08;
      hp.connect(g2).connect(out);
    }

    /* 海浪：低频涌动，滤波频率与响度被慢 LFO 呼吸 */
    {
      const out = this.addTrack("waves", 0.85);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 620;
      const swell = ctx.createGain();
      swell.gain.value = 0.62;
      this.noiseSource(noise).connect(lp).connect(swell).connect(out);
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.085;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.32;
      lfo.connect(lfoGain).connect(swell.gain);
      const lfo2 = ctx.createOscillator();
      lfo2.frequency.value = 0.085;
      const lfo2Gain = ctx.createGain();
      lfo2Gain.gain.value = 260;
      lfo2.connect(lfo2Gain).connect(lp.frequency);
      lfo.start();
      lfo2.start();
    }

    /* 风：带通游走 + 随机风向 */
    {
      const out = this.addTrack("wind", 0.55);
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 340;
      bp.Q.value = 1.1;
      const g = ctx.createGain();
      g.gain.value = 1.15;
      this.noiseSource(noise).connect(bp).connect(g).connect(out);
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.05;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 140;
      lfo.connect(lfoGain).connect(bp.frequency);
      lfo.start();
      const wander = () => {
        const f = 220 + Math.random() * 420;
        bp.frequency.setTargetAtTime(f, ctx.currentTime, 1.6);
        this.schedTimers.push(window.setTimeout(wander, 2600 + Math.random() * 2200));
      };
      wander();
    }

    /* 篝火：棕噪底层 + 随机噼啪 */
    {
      const out = this.addTrack("fire", 0.9);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 380;
      const g = ctx.createGain();
      g.gain.value = 0.4;
      this.noiseSource(brown).connect(lp).connect(g).connect(out);
      this.fireOut = out;
    }

    /* 夜虫 + 晨鸟由调度器触发，各留一个输出 */
    this.nightOut = this.addTrack("night", 0.5);
    this.birdsOut = this.addTrack("birds", 0.5);
  }

  private fireOut: GainNode | null = null;
  private nightOut: GainNode | null = null;
  private birdsOut: GainNode | null = null;

  private startSchedulers() {
    const ctx = this.ctx!;
    const noise = this.noiseBuf!;

    // 柴火噼啪
    const crackle = () => {
      if (this.fireOut && this.ctx) {
        const dur = 0.03 + Math.random() * 0.06;
        const src = ctx.createBufferSource();
        src.buffer = noise;
        src.playbackRate.value = 1.4 + Math.random();
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = 1500 + Math.random() * 2600;
        bp.Q.value = 2.5;
        const env = ctx.createGain();
        const t = ctx.currentTime;
        const peak = 0.12 + Math.random() * 0.3;
        env.gain.setValueAtTime(0.0001, t);
        env.gain.exponentialRampToValueAtTime(peak, t + 0.008);
        env.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.1);
        src.connect(bp).connect(env).connect(this.fireOut);
        src.start(t);
        src.stop(t + dur + 0.15);
      }
      this.schedTimers.push(window.setTimeout(crackle, 60 + Math.random() * 240));
    };
    crackle();

    // 夜虫唧唧
    const cricket = () => {
      if (this.nightOut && this.ctx) {
        const t0 = ctx.currentTime + 0.02;
        const freq = 3600 + Math.random() * 700;
        const pulses = 2 + Math.floor(Math.random() * 4);
        const pan = ctx.createStereoPanner();
        pan.pan.value = Math.random() * 1.6 - 0.8;
        pan.connect(this.nightOut);
        for (let i = 0; i < pulses; i++) {
          const osc = ctx.createOscillator();
          osc.type = "sine";
          osc.frequency.value = freq;
          const env = ctx.createGain();
          const t = t0 + i * 0.09;
          env.gain.setValueAtTime(0.0001, t);
          env.gain.exponentialRampToValueAtTime(0.09 + Math.random() * 0.08, t + 0.02);
          env.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
          osc.connect(env).connect(pan);
          osc.start(t);
          osc.stop(t + 0.09);
        }
      }
      this.schedTimers.push(window.setTimeout(cricket, 700 + Math.random() * 1400));
    };
    cricket();

    // 晨鸟啁啾
    const bird = () => {
      if (this.birdsOut && this.ctx) {
        const t0 = ctx.currentTime + 0.02;
        const notes = 2 + Math.floor(Math.random() * 3);
        const pan = ctx.createStereoPanner();
        pan.pan.value = Math.random() * 1.4 - 0.7;
        pan.connect(this.birdsOut);
        let t = t0;
        for (let i = 0; i < notes; i++) {
          const osc = ctx.createOscillator();
          osc.type = "sine";
          const from = 2100 + Math.random() * 900;
          const to = from + 500 + Math.random() * 900;
          const dur = 0.08 + Math.random() * 0.13;
          osc.frequency.setValueAtTime(from, t);
          osc.frequency.exponentialRampToValueAtTime(to, t + dur);
          const env = ctx.createGain();
          env.gain.setValueAtTime(0.0001, t);
          env.gain.exponentialRampToValueAtTime(0.1 + Math.random() * 0.1, t + 0.025);
          env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
          osc.connect(env).connect(pan);
          osc.start(t);
          osc.stop(t + dur + 0.02);
          t += dur + 0.05 + Math.random() * 0.12;
        }
      }
      this.schedTimers.push(window.setTimeout(bird, 1800 + Math.random() * 4200));
    };
    bird();
  }

  setLevel(id: TrackId, value: number) {
    const track = this.tracks.get(id);
    if (!track || !this.ctx) return;
    track.level = Math.max(0, Math.min(1, value));
    const target = track.level * track.max;
    track.gain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.35);
    this.emit();
  }

  applyPreset(mix: Partial<Record<TrackId, number>>) {
    const ids: TrackId[] = ["rain", "waves", "wind", "fire", "night", "birds"];
    ids.forEach((id) => this.setLevel(id, mix[id] ?? 0));
  }

  setMuted(muted: boolean) {
    if (!this.ctx || !this.master) return;
    this.muted = muted;
    this.master.gain.setTargetAtTime(muted ? 0 : 0.9, this.ctx.currentTime, 0.25);
    this.emit();
  }
}

export const ambience = new AmbienceEngine();
