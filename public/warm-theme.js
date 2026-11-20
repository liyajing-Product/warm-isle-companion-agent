(() => {
  const eventName = 'warm-isle-theme';
  let theme = 'day';

  function apply(value) {
    theme = value === 'night' ? 'night' : 'day';
    document.documentElement.dataset.warmTheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'night' ? '#10151c' : '#f8f1e2');
    window.dispatchEvent(new Event(eventName));
  }

  function frames() {
    return [...document.querySelectorAll('iframe')].map(frame => frame.contentWindow).filter(Boolean);
  }

  function send(target, type = eventName) {
    target.postMessage({ type, theme }, location.origin);
  }

  function share(except) {
    for (const frame of frames()) if (frame !== except) send(frame);
    if (parent !== window && parent !== except) send(parent);
  }

  apply('day');

  window.WarmIsleTheme = {
    get: () => theme,
    set(value) {
      if (theme === value) return;
      apply(value);
      share();
    },
  };

  window.addEventListener('message', event => {
    if (event.origin !== location.origin) return;
    const fromParent = parent !== window && event.source === parent;
    const fromChild = frames().includes(event.source);
    if (!fromParent && !fromChild) return;
    if (event.data?.type === 'warm-isle-theme-ready' && fromChild) send(event.source);
    if (event.data?.type === eventName && ['day', 'night'].includes(event.data.theme)) {
      if (theme === event.data.theme) return;
      apply(event.data.theme);
      share(event.source);
    }
  });
  if (parent !== window) send(parent, 'warm-isle-theme-ready');
})();
