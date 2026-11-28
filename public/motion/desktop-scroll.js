(() => {
  const desktop = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const scrollKeys = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Tab']);
  const listeners = new Set();
  let lenis;

  function notifyScroll() {
    for (const listener of listeners) listener();
  }

  function useDesktopSettings() {
    if (!desktop.matches) {
      lenis?.destroy();
      lenis = undefined;
    } else if (!lenis && window.Lenis) {
      lenis = new window.Lenis({
        wheel: { smooth: true, lerp: 0.125 },
        anchors: false,
        onGesture({ event, type }) {
          if (type === 'wheel' && (event.defaultPrevented || event.shiftKey || event.metaKey)) return false;
        }
      });
      lenis.on('scroll', notifyScroll);
    }
  }

  function jumpTo(target) {
    if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'instant' });
    else target.scrollIntoView({ block: 'start', behavior: 'instant' });
    lenis?.resize();
  }

  function onScroll(listener, signal) {
    listeners.add(listener);
    signal?.addEventListener('abort', () => listeners.delete(listener), { once: true });
  }

  function cancelGlide() {
    if (lenis?.isScrolling === 'smooth') lenis.resize();
  }

  window.AlensScroll = { jumpTo, onScroll };
  window.addEventListener('scroll', () => { if (!lenis) notifyScroll(); }, { passive: true });
  window.addEventListener('hashchange', cancelGlide);
  window.addEventListener('keydown', event => {
    if (scrollKeys.has(event.key)) cancelGlide();
  });
  window.addEventListener('pageshow', event => { if (event.persisted) lenis?.resize(); });
  desktop.addEventListener('change', useDesktopSettings);
  useDesktopSettings();
})();
