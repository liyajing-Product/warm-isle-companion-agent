"use client";

import { useEffect, useRef, useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { useWorld } from './AppShell';
import { useCompanionSheet } from './useCompanionSheet';
import { useVentConversation } from './useVentConversation';

export type AIView = 'vent' | 'write' | 'memory' | 'support';
type Note = { id: number; title: string; action: string; date: string };
type ExitIntent = { kind: 'close' } | { kind: 'tab'; tab: AIView };

const KEY = 'warm-isle-ai-notes-v1';
const tabs = [
  ['vent', '说说'],
  ['write', '写信'],
  ['memory', '便签'],
] as const;

const names: Record<AIView, string> = {
  vent: '小屿，听我说说',
  write: '给心事找一个开头',
  memory: '我的安心便签',
  support: '找一份身边的支持',
};

export default function AICompanion({ view, seed, onClose }: {
  view: AIView | null;
  seed: string;
  onClose: () => void;
}) {
  const w = useWorld();
  const [selectedTab, setTab] = useState<AIView | null>(null);
  const tab = selectedTab ?? view ?? 'vent';
  const [notes, setNotes] = useState<Note[]>([]);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [noteDraft, setNoteDraft] = useState<{ title: string; action: string } | null>(null);
  const [exitIntent, setExitIntent] = useState<ExitIntent | null>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const exitDialog = useRef<HTMLDialogElement>(null);
  const sheet = useCompanionSheet(view !== null, scroll);

  const vent = useVentConversation(view !== null && tab === 'vent', view === 'vent' ? seed : '', () => setTab('support'));

  useEffect(() => {
    try { setNotes(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch {}
  }, []);
  useEffect(() => {
    if (tab === 'vent' && scroll.current) scroll.current.scrollTop = scroll.current.scrollHeight;
  }, [tab, vent.messages, vent.busy, vent.failed]);
  useEffect(() => {
    const dialog = exitDialog.current;
    if (exitIntent && dialog && !dialog.open) dialog.showModal();
    if (!exitIntent && dialog?.open) dialog.close();
  }, [exitIntent]);

  function chooseTab(next: AIView) {
    setTab(next);
  }

  function close() {
    sheet.reset();
    setTab(null);
    onClose();
  }

  function requestExit(intent: ExitIntent) {
    if (intent.kind === 'tab' && intent.tab === tab) return;
    if (tab === 'vent' || (tab === 'support' && vent.messages.length > 0)) {
      setExitIntent(intent);
      return;
    }
    if (intent.kind === 'close') close();
    else chooseTab(intent.tab);
  }

  function confirmExit() {
    if (!exitIntent) return;
    vent.clear();
    setExitIntent(null);
    if (exitIntent.kind === 'close') close();
    else chooseTab(exitIntent.tab);
  }

  function saveNote() {
    if (!noteDraft?.action.trim()) return;
    const next = [{
      id: Date.now(),
      title: noteDraft.title.trim() || '给自己的支持',
      action: noteDraft.action.trim(),
      date: new Date().toLocaleDateString('zh-CN'),
    }, ...notes].slice(0, 20);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
      setNotes(next);
      setNoteDraft(null);
      w.toast({ title: '安心便签已存入这台设备', kind: 'ok' });
    } catch {
      w.toast({ title: '这台设备无法保存，请复制到自己的笔记', kind: 'plain' });
    }
  }

  if (!view) return null;

  return (
    <div
      className="ai-overlay ai-sheet-overlay"
      ref={sheet.overlay}
      onKeyDown={event => {
        if (event.key === 'Escape' && !exitIntent) {
          event.preventDefault();
          requestExit({ kind: 'close' });
        }
      }}
    >
      <section
        className={'ai-paper ai-sheet paper-card sketch shadow-doodle' + (tab === 'vent' ? ' ai-vent' : '')}
        role="dialog"
        aria-modal="true"
        aria-label="小屿 AI 陪伴"
        data-expanded={sheet.expanded}
        data-dragging={sheet.height !== null}
        data-full-height={(sheet.height ?? (sheet.expanded ? 1 : 0)) >= 0.995}
        style={sheet.height !== null ? { height: sheet.height * 100 + '%' } : undefined}
      >
        <button
          type="button"
          className="ai-sheet-grip"
          aria-expanded={sheet.expanded}
          aria-label={sheet.expanded ? '收回对话面板' : '展开对话面板'}
          onClick={sheet.toggle}
          {...sheet.dragHandlers}
        ><span aria-hidden="true" /></button>
        <header className="ai-header" {...sheet.dragHandlers}>
          <div className="ai-avatar" aria-hidden="true" />
          <div className="ai-heading">
            <span><Sparkles size={13} /> 小屿 · {tab === 'vent' && vent.mode === 'live' ? 'AI 倾诉陪伴' : 'AI 交互演示'}</span>
            <h2>{names[tab]}</h2>
          </div>
          <button onClick={() => requestExit({ kind: 'close' })} aria-label="关闭对话"><X size={18} /></button>
        </header>
        <nav className="ai-tabs">
          {tabs.map(([id, label]) => (
            <button key={id} aria-pressed={tab === id} className={tab === id ? 'active' : ''} onClick={() => requestExit({ kind: 'tab', tab: id })}>{label}</button>
          ))}
        </nav>
        <div className="ai-body" ref={scroll}>
          {tab === 'vent' && (
            <div className="vent-thread">
              {vent.mode === 'pilot' && (
                <p className="vent-meta">当前为本地演示。内测用户可以<a href="/signin-with-chatgpt?return_to=%2F" target="_top">登录体验真实 AI</a>。</p>
              )}
              {vent.mode === 'live' && !vent.consent && (
                <div className="ai-card vent-consent">
                  <p>启用 AI 后，你发出的内容和近期对话会提交给阿里云通义千问生成回复。暖屿不会自动保存这次对话。请避免填写姓名、电话等个人信息。</p>
                  <button className="ai-primary" onClick={() => vent.setConsent(true)}>同意并开始倾诉</button>
                </div>
              )}
              <div className="ai-bubble vent-welcome">
                <small>小屿</small>
                <p>我在。今天有什么想说的？不用想好从哪儿开头，想到哪儿就说到哪儿。</p>
              </div>
              <div className="vent-messages" role="log" aria-label="倾诉对话" aria-live="polite">
                {vent.messages.map((message, index) => (
                  <div key={index} className={'ai-bubble' + (message.role === 'user' ? ' mine' : '')}>
                    <small>{message.role === 'user' ? '你' : '小屿'}</small>
                    <p>{message.content}</p>
                  </div>
                ))}
              </div>
              {vent.busy && <p className="vent-meta" role="status">小屿正在想怎么回应你…</p>}
              {vent.failed && (
                <div className="ai-warning vent-retry" role="status">
                  <p>这次没收到回复，你刚才的话还在。</p>
                  <button className="ai-secondary" disabled={!vent.ready} onClick={vent.retry}>重试这条回复</button>
                </div>
              )}
            </div>
          )}

          {tab === 'write' && <>
            <p className="ai-lead">AI 帮你表达，信仍然是你写的。</p>
            <p>进入「远方」选一位虚拟旅人，打开信纸，可以使用「帮我开个头」或「只整理我的原话」。</p>
            <section className="ai-card">
              <h3>从情绪到一封信</h3>
              <p>写几个词 → 查看建议草稿 → 修改与确认 → 自己决定是否寄出。</p>
              <p className="ai-hint">草稿需要你亲自确认。寄出的信沿用原产品的本机保存规则。</p>
            </section>
            <button className="ai-primary" onClick={() => { close(); w.go('drift'); }}>去远方，选一位收信人</button>
            <button className="ai-secondary" onClick={() => chooseTab('vent')}>这些话不想寄出，先私下说说</button>
          </>}

          {tab === 'memory' && <>
            <p className="ai-lead">留一句你以后想再看见的话。</p>
            <p className="ai-hint">便签保存在这台设备。你决定写什么，倾诉内容不会自动转成便签。</p>
            {noteDraft ? (
              <form className="ai-card" onSubmit={e => { e.preventDefault(); saveNote(); }}>
                <label>标题（可选）<input value={noteDraft.title} maxLength={50} onChange={e => setNoteDraft({ ...noteDraft, title: e.target.value })} /></label>
                <label>便签内容<textarea value={noteDraft.action} maxLength={200} onChange={e => setNoteDraft({ ...noteDraft, action: e.target.value })} /></label>
                <button className="ai-primary" type="submit" disabled={!noteDraft.action.trim()}>保存便签</button>
                <button className="ai-secondary" type="button" onClick={() => setNoteDraft(null)}>取消</button>
              </form>
            ) : <button className="ai-secondary" onClick={() => setNoteDraft({ title: '', action: '' })}>新建便签</button>}
            {!notes.length && !noteDraft && <p className="ai-hint">还没有便签。</p>}
            {notes.map(note => <section className="ai-card" key={note.id}>
              <small>{note.date}</small><h3>{note.title}</h3><p>{note.action}</p>
            </section>)}
            {notes.length > 0 && (confirmDelete ? (
              <div className="ai-warning">清除本机所有安心便签？此操作无法撤销。
                <button onClick={() => {
                  try { localStorage.removeItem(KEY); setNotes([]); setConfirmDelete(false); }
                  catch { w.toast({ title: '清除失败，请检查浏览器存储权限', kind: 'plain' }); }
                }}>确认清除</button>
                <button onClick={() => setConfirmDelete(false)}>取消</button>
              </div>
            ) : <button className="ai-link" onClick={() => setConfirmDelete(true)}>清除本机全部安心便签</button>)}
          </>}

          {tab === 'support' && <>
            <p className="ai-lead">这会儿值得让一个现实中的人陪你。</p>
            <div className="ai-warning">如果你或他人正处于危险中，请立即联系当地紧急服务，或请身边的人帮你。小屿无法代为呼叫救援。</div>
            <section className="ai-card">
              <h3>可以发给可信赖的人</h3>
              <p className="ai-selectable">我现在不太好，需要有人陪我。你可以给我打个电话，或者来陪我一会儿吗？</p>
            </section>
            <button className="ai-secondary" onClick={() => chooseTab('vent')}>我现在安全，返回说说</button>
          </>}
        </div>
        {tab === 'vent' && <form className="ai-composer" onSubmit={e => { e.preventDefault(); vent.send(); }}>
          <div className="vent-input-shell">
            <textarea
              aria-label="对小屿说"
              value={vent.input}
              onChange={e => vent.setInput(e.target.value)}
              maxLength={1000}
              placeholder="想说什么，就说什么…"
              rows={2}
            />
            <button type="submit" aria-label="发送给小屿" disabled={!vent.ready || vent.busy || !vent.input.trim()}>
              <svg width="17" height="17" viewBox="0 0 1024 1024" aria-hidden="true" focusable="false">
                <path fill="#A4947C" d="M915.515273 142.819385 98.213046 458.199122c-46.058539 17.772838-44.90475 43.601756 2.348455 57.622994l197.477685 58.594874 80.292024 238.91085c10.51184 31.277988 37.972822 37.873693 61.462483 14.603752l103.584447-102.611545 204.475018 149.840224c26.565749 19.467242 53.878547 9.222132 61.049613-23.090076l149.210699-672.34491C965.264096 147.505054 946.218922 130.971848 915.515273 142.819385zM791.141174 294.834331l-348.61988 310.610267c-6.268679 5.58499-11.941557 16.652774-12.812263 24.846818l-15.390659 144.697741c-1.728128 16.24808-7.330491 16.918483-12.497501 1.344894l-67.457277-203.338603c-2.638691-7.954906 0.975968-17.705389 8.022355-21.931178l442.114555-265.181253C812.67481 268.984974 815.674251 272.975713 791.141174 294.834331z" />
              </svg>
            </button>
          </div>
        </form>}
        <p className="ai-disclaimer">{tab === 'vent' ? (
          vent.mode === 'live' ? 'AI 倾诉陪伴 · 非专业心理服务' : vent.mode === 'loading' ? '正在准备对话…' : '本地情境演示 · 非专业心理服务'
        ) : '本地功能演示'}</p>
      </section>
      <dialog
        ref={exitDialog}
        className="ai-exit-dialog paper-card sketch shadow-doodle"
        aria-labelledby="ai-exit-title"
        onCancel={event => { event.preventDefault(); setExitIntent(null); }}
      >
        <h2 id="ai-exit-title">是否要结束当前对话？</h2>
        <div className="ai-exit-actions">
          <button type="button" className="ai-secondary" autoFocus onClick={() => setExitIntent(null)}>取消</button>
          <button type="button" className="ai-primary" onClick={confirmExit}>确定</button>
        </div>
      </dialog>
    </div>
  );
}
