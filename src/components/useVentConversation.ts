import { useCallback, useEffect, useRef, useState } from 'react';
import { ventDemoReply, type VentMessage } from '@/lib/vent-demo';
import { hasImmediateVentRisk } from '@/lib/vent-safety.mjs';

type Mode = 'loading' | 'demo' | 'pilot' | 'live';

export function useVentConversation(active: boolean, seed: string, onSupport: () => void) {
  const [mode, setMode] = useState<Mode>('loading');
  const [consent, setConsent] = useState(false);
  const [messages, setMessages] = useState<VentMessage[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const request = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!active) return;
    const check = new AbortController();
    const timeout = setTimeout(() => check.abort(), 4000);
    let current = true;
    fetch('/api/companion/status', { cache: 'no-store', signal: check.signal })
      .then(response => response.ok ? response.json() : { mode: 'demo' })
      .then(value => {
        if (current) setMode(value.mode === 'live' ? 'live' : value.mode === 'pilot' ? 'pilot' : 'demo');
      })
      .catch(() => { if (current) setMode(value => value === 'live' ? 'live' : 'demo'); })
      .finally(() => clearTimeout(timeout));
    return () => { current = false; check.abort(); clearTimeout(timeout); };
  }, [active]);

  useEffect(() => {
    if (seed) setInput(value => value || seed.slice(0, 1000));
  }, [seed]);

  const cancelPending = useCallback(() => {
    if (!request.current) return;
    request.current.abort();
    request.current = null;
    setBusy(false);
    setFailed(true);
  }, []);

  useEffect(() => { if (!active) cancelPending(); }, [active, cancelPending]);
  useEffect(() => () => request.current?.abort(), []);

  async function respond(history: VentMessage[]) {
    const latest = history.at(-1);
    if (!latest || request.current) return;
    setFailed(false);
    if (hasImmediateVentRisk(latest.content)) {
      onSupport();
      return;
    }

    if (mode === 'demo' || mode === 'pilot') {
      setMessages([...history, { role: 'assistant', content: ventDemoReply(history) }]);
      return;
    }

    const current = new AbortController();
    request.current = current;
    setBusy(true);
    const timeout = setTimeout(() => current.abort(), 25000);
    try {
      const response = await fetch('/api/companion/reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: current.signal,
        body: JSON.stringify({ messages: history.slice(-12), consent: true }),
      });
      if (!response.ok) throw new Error('Reply unavailable');
      const result = await response.json();
      if (request.current !== current) return;
      if (result.support === true) { onSupport(); return; }
      if (typeof result.reply !== 'string' || !result.reply.trim()) throw new Error('Empty reply');
      setMessages([...history, { role: 'assistant', content: result.reply }]);
    } catch {
      if (request.current === current) setFailed(true);
    } finally {
      clearTimeout(timeout);
      if (request.current === current) {
        request.current = null;
        setBusy(false);
      }
    }
  }

  const ready = mode !== 'loading' && (mode !== 'live' || consent);

  function send() {
    const content = input.trim();
    if (!content || !ready || busy || request.current) return;
    const history: VentMessage[] = [...messages, { role: 'user', content }];
    setMessages(history);
    setInput('');
    void respond(history);
  }

  function retry() {
    if (ready && failed) void respond(messages);
  }

  function clear() {
    cancelPending();
    setMessages([]);
    setInput('');
    setFailed(false);
    setConsent(false);
  }

  return { mode, consent, setConsent, messages, input, setInput, ready, busy, failed, send, retry, clear };
}
