import { hasImmediateVentRisk } from '../src/lib/vent-safety.mjs';
import { ventPersona } from './vent-persona.mjs';

const MAX_BODY_BYTES = 56000;
const MAX_MESSAGES = 12;
const MODEL = 'qwen-plus';

function json(value, status = 200) {
  return Response.json(value, { status, headers: { 'Cache-Control': 'no-store' } });
}

function configuration(env) {
  const email = env.COMPANION_TESTER_EMAIL?.trim().toLowerCase();
  if (!email || !env.DASHSCOPE_API_KEY?.trim() || !env.DASHSCOPE_BASE_URL) return null;
  try {
    const base = new URL(env.DASHSCOPE_BASE_URL.trim());
    const isAlibabaWorkspace = /^(?:[a-z0-9-]+\.(?:cn-beijing|cn-hongkong|ap-southeast-1|us-east-1|eu-central-1|ap-northeast-1)\.maas\.aliyuncs\.com|dashscope\.aliyuncs\.com)$/.test(base.hostname);
    if (base.protocol !== 'https:' || !isAlibabaWorkspace || base.username || base.password || base.port || base.search || base.hash || !/^\/compatible-mode\/v1\/?$/.test(base.pathname)) return null;
    return { email, endpoint: new URL('chat/completions', base.href.replace(/\/?$/, '/')), apiKey: env.DASHSCOPE_API_KEY.trim() };
  } catch {
    return null;
  }
}

function isTester(request, config) {
  return Boolean(config && request.headers.get('oai-authenticated-user-id') &&
    request.headers.get('oai-authenticated-user-email')?.trim().toLowerCase() === config.email);
}

async function readMessages(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let payload = '';
  let bytes = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) { await reader.cancel(); return null; }
      payload += decoder.decode(value, { stream: true });
    }
    const { messages, consent } = JSON.parse(payload + decoder.decode());
    if (consent !== true || !Array.isArray(messages) || !messages.length || messages.length > MAX_MESSAGES) return null;
    if (messages.at(-1)?.role !== 'user') return null;
    if (!messages.every(message => message && ['user', 'assistant'].includes(message.role) &&
      typeof message.content === 'string' && message.content.trim() && message.content.length <= 1000)) return null;
    return messages.map(({ role, content }) => ({ role, content: content.trim() }));
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export async function handleCompanion(request, env, url = new URL(request.url)) {
  const config = configuration(env);
  const authorized = isTester(request, config);
  if (url.pathname === '/api/companion/status') {
    return request.method === 'GET' ? json({ mode: !config ? 'demo' : authorized ? 'live' : 'pilot' }) : json({ error: 'method' }, 405);
  }
  if (url.pathname !== '/api/companion/reply') return json({ error: 'not_found' }, 404);
  if (request.method !== 'POST') return json({ error: 'method' }, 405);
  if (!config) return json({ error: 'unavailable' }, 503);
  if (!authorized || request.headers.get('Origin') !== url.origin) return json({ error: 'unauthorized' }, 403);
  if (!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json')) return json({ error: 'content_type' }, 415);

  const messages = await readMessages(request);
  if (!messages) return json({ error: 'invalid_request' }, 400);
  if (hasImmediateVentRisk(messages.at(-1).content)) return json({ support: true });

  try {
    const upstream = await fetch(config.endpoint, {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + config.apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: 'system', content: ventPersona }, ...messages],
        enable_thinking: false,
        response_format: { type: 'json_object' },
        max_tokens: 550,
        temperature: 0.55,
      }),
      redirect: 'error',
      signal: AbortSignal.timeout(21000),
    });
    if (!upstream.ok) return json({ error: 'model_unavailable' }, upstream.status === 429 ? 429 : 502);
    const result = await upstream.json();
    const content = result?.choices?.[0]?.message?.content;
    if (typeof content !== 'string') return json({ error: 'model_unavailable' }, 502);
    const output = JSON.parse(content);
    if (output.support === true) return json({ support: true });
    if (output.support !== false || typeof output.reply !== 'string' || !output.reply.trim() || output.reply.length > 1000) {
      return json({ error: 'model_unavailable' }, 502);
    }
    return json({ reply: output.reply.trim(), support: false });
  } catch {
    return json({ error: 'model_unavailable' }, 502);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/companion/')) return handleCompanion(request, env, url);
    return env.ASSETS.fetch(request);
  },
};
