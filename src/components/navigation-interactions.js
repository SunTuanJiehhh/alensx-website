export function mountNavigation(header) {
  const lifetime = new AbortController();
  function listen(target, event, handler, options = {}) {
    target.addEventListener(event, handler, { ...options, signal: lifetime.signal });
  }
  const nav = header.querySelector('nav');
  const toggle = header.querySelector('.menu-toggle');
  const row = header.querySelector('.header-row');
  const compact = matchMedia('(max-width: 900px), (hover: none) and (pointer: coarse)');
  const triggers = [...nav.querySelectorAll('.ax-nav-trigger')];
  const panelFor = trigger => document.getElementById(trigger.getAttribute('aria-controls'));
  const panels = triggers.map(panelFor);
  let active = null;
  let pending;

  function measurePanel() {
    if (compact.matches) return;
    const shown = active ? panelFor(active) : null;
    const height = shown ? shown.offsetHeight : Math.max(...panels.map(panel => panel.offsetHeight));
    const left = nav.getBoundingClientRect().left;
    const overflow = left + panels[0].offsetWidth + 16 - document.documentElement.clientWidth;
    nav.style.setProperty('--ax-panel-height', height + 'px');
    nav.style.setProperty('--ax-panel-left', Math.min(0, -overflow) + 'px');
  }
  function showPanel(trigger) {
    clearTimeout(pending);
    if (active === trigger) return;
    if (active) {
      active.setAttribute('aria-expanded', 'false');
      panelFor(active).inert = true;
    }
    active = trigger;
    nav.toggleAttribute('data-panel-open', Boolean(active));
    if (active) {
      active.setAttribute('aria-expanded', 'true');
      panelFor(active).inert = false;
      measurePanel();
      if (compact.matches) {
        const offset = active.getBoundingClientRect().top - nav.getBoundingClientRect().top;
        if (offset < 0 || offset > nav.clientHeight / 2) nav.scrollTop += offset - 4;
      }
    }
  }
  function schedulePanel(trigger, delay) {
    clearTimeout(pending);
    pending = setTimeout(() => {
      if (!trigger && active && panelFor(active).contains(document.activeElement)) return;
      showPanel(trigger);
    }, delay);
  }
  function openMobile(open) {
    showPanel(null);
    nav.inert = compact.matches && !open;
    nav.toggleAttribute('data-open', open);
    header.toggleAttribute('data-mobile-open', open);
    document.documentElement.classList.toggle('ax-nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
    if (open) {
      row.setAttribute('role', 'dialog');
      row.setAttribute('aria-modal', 'true');
      row.setAttribute('aria-label', '网站导航');
      nav.scrollTop = 0;
    } else {
      row.removeAttribute('role');
      row.removeAttribute('aria-modal');
      row.removeAttribute('aria-label');
    }
  }
  const desktopMouse = event => !compact.matches && event.pointerType === 'mouse';
  const sizes = new ResizeObserver(measurePanel);
  sizes.observe(row);
  measurePanel();
  for (const trigger of triggers) {
    const panel = panelFor(trigger);
    const hotspot = trigger.parentElement;
    sizes.observe(panel);
    listen(hotspot, 'pointerenter', event => {
      if (desktopMouse(event)) schedulePanel(trigger, 100);
    });
    listen(hotspot, 'pointerleave', event => {
      if (desktopMouse(event)) clearTimeout(pending);
    });
    listen(panel, 'pointerenter', event => {
      if (desktopMouse(event)) clearTimeout(pending);
    });
    listen(trigger, 'click', () => {
      showPanel(active === trigger ? null : trigger);
    });
    listen(trigger, 'keydown', event => {
      if (event.key !== 'ArrowDown') return;
      event.preventDefault();
      showPanel(trigger);
      panel.querySelector('a').focus();
    });
  }
  listen(nav, 'pointerenter', event => { if (desktopMouse(event)) clearTimeout(pending); });
  listen(nav, 'pointerleave', event => { if (desktopMouse(event)) schedulePanel(null, 180); });
  function resumeHover(event) {
    if (desktopMouse(event) && nav.hasAttribute('data-keyboard')) nav.removeAttribute('data-keyboard');
  }
  listen(nav, 'pointermove', resumeHover);
  listen(nav, 'pointerdown', resumeHover);
  listen(nav, 'wheel', event => {
    if (event.target.closest('.ax-menu-panel')) event.stopPropagation();
  }, {passive:true});
  for (const direct of nav.querySelectorAll('.ax-nav-link')) {
    listen(direct, 'pointerenter', event => { if (desktopMouse(event)) schedulePanel(null, 100); });
    listen(direct, 'pointerleave', event => { if (desktopMouse(event)) clearTimeout(pending); });
  }
  for (const label of nav.querySelectorAll('.ax-nav-parent')) {
    listen(label, 'click', () => {
      const trigger = label.parentElement.querySelector('.ax-nav-trigger');
      if (!trigger) return;
      if (trigger.getAttribute('aria-expanded') === 'true') { showPanel(null); trigger.focus({preventScroll:true}); }
      else showPanel(trigger);
    });
  }
  listen(toggle, 'click', event => {
    const open = !nav.hasAttribute('data-open');
    openMobile(open);
    if (open && !event.detail) nav.querySelector('.ax-nav-trigger')?.focus();
  });
  listen(nav, 'click', event => {
    const anchor = event.target.closest('a');
    if (!anchor) return;
    if (nav.hasAttribute('data-open')) toggle.focus({preventScroll:true});
    else if (anchor.href === location.href) active?.focus({preventScroll:true});
    openMobile(false);
  });
  listen(nav, 'focusin', event => {
    if (!compact.matches && event.target.matches(':focus-visible')) nav.setAttribute('data-keyboard', '');
    if (!compact.matches && active && !active.closest('.ax-nav-branch').contains(event.target)) showPanel(null);
  });
  listen(document, 'click', event => { if (!header.contains(event.target)) openMobile(false); });
  listen(header, 'focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) openMobile(false);
  });
  listen(document, 'keydown', event => {
    const drawerOpen = nav.hasAttribute('data-open');
    if (event.key === 'Escape') {
      clearTimeout(pending);
      if (active) {
        const trigger = active;
        showPanel(null);
        trigger.focus({preventScroll:true});
      } else if (drawerOpen) {
        openMobile(false);
        toggle.focus({preventScroll:true});
      }
    } else if (event.key === 'Tab' && drawerOpen) {
      const first = header.querySelector('.brand');
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        toggle.focus();
      } else if (!event.shiftKey && document.activeElement === toggle) {
        event.preventDefault();
        first.focus();
      }
    }
  });
  listen(compact, 'change', () => openMobile(false));
  openMobile(false);

  return () => {
    clearTimeout(pending);
    sizes.disconnect();
    lifetime.abort();
    document.documentElement.classList.remove('ax-nav-open');
  };
}
