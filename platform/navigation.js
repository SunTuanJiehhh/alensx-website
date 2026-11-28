(() => {
  const root = new URL('../', document.currentScript.src);
  const content = window.AlensContent;
  const localFile = location.protocol === 'file:';
  const previewDark = new URLSearchParams(location.search).get('theme') === 'dark';
  const header = document.querySelector('.site-header');
  const footer = document.querySelector('.site-footer');
  const navigationStyle = document.createElement('link');
  navigationStyle.rel = 'stylesheet';
  navigationStyle.href = new URL('navigation.css?v=20261125', document.currentScript.src).href;
  document.head.append(navigationStyle);
  header.classList.add('ax-site-nav');
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  function url(page = '', section = '') {
    const path = page ? (localFile ? 'platform/index.html' : 'platform/') : (localFile ? 'index.html' : './');
    const address = new URL(path, root);
    if (previewDark) address.searchParams.set('theme', 'dark');
    if (page) address.hash = '/' + page + (section ? '?section=' + encodeURIComponent(section) : '');
    return address.href;
  }
  function link(page, label = content.pages[page]?.label, className = '') {
    return '<a href="' + escape(url(page)) + '" class="' + escape(className) + '" data-page="' + escape(page) + '">' + escape(label) + '</a>';
  }
  for (const item of document.querySelectorAll('a[href^="./platform/#/"], a[href^="#/"]')) {
    item.href = url(item.hash.slice(2));
  }
  const arrow = '<span class="ax-arrow" aria-hidden="true">↗</span>';
  const logo = '<span class="wordmark" aria-hidden="true"></span>';
  function menuInfo(page) {
    return content.menuEntries[page] || { label: content.pages[page]?.label || page, description: '' };
  }
  function menuEntry(page) {
    const item = menuInfo(page);
    return '<a class="ax-menu-entry' + (item.dim ? ' ax-entry-upcoming' : '') + '" data-page="' + escape(page) + '" href="' + escape(url(page)) + '">' +
      '<span class="ax-entry-name">' + escape(item.label) + '</span><span class="ax-entry-description">' + escape(item.description) + '</span></a>';
  }
  function menu(item) {
    if (!item.groups) return link(item.page, item.label, 'ax-nav-link');
    const name = escape(item.label);
    const id = 'ax-nav-' + item.page;
    const groups = item.groups.map(group => '<div class="ax-menu-group"><p><span>' + escape(group.title) + '</span></p>' +
      '<div class="ax-menu-entries">' + group.pages.map(menuEntry).join('') + '</div></div>').join('');
    return '<div class="ax-nav-branch"><div class="ax-nav-hotspot"><span class="ax-nav-parent">' + name + '</span>' +
      '<button class="ax-nav-trigger" type="button" id="' + id + '" data-section="' + item.page +
      '" aria-label="' + name + '子菜单" aria-expanded="false" aria-controls="' + id + '-panel"><span class="ax-fold-label">' + name +
      '</span><span class="ax-chevron" aria-hidden="true"></span></button></div>' +
      '<div class="ax-menu-panel" id="' + id + '-panel" role="region" aria-labelledby="' + id + '" inert>' +
      '<div class="ax-menu-groups">' + groups + '</div></div></div>';
  }
  function externalLogin(label, styles) {
    return '<a href="' + escape(content.login) + '" target="_blank" rel="noopener noreferrer" class="' + styles + '">' + escape(label) + '</a>';
  }
  const contactLink = className => link('contact', content.pages.contact.label, className);
  header.innerHTML = '<div class="header-row wrap"><a class="brand" href="' + url() + '" aria-label="AlensX 首页">' + logo +
    '</a><nav class="main-nav" id="main-nav" aria-label="主导航"><div class="ax-nav-items">' + content.navigation.map(menu).join('') +
    contactLink('mobile-login') + '</div><div class="ax-drawer-actions">' +
    contactLink('ax-drawer-login') + externalLogin('试用 AlensX','ax-drawer-start') +
    '</div></nav><div class="header-actions">' + contactLink('login') +
    externalLogin('试用 AlensX','button primary compact') +
    '<button class="menu-toggle" type="button" aria-label="打开导航菜单" aria-expanded="false" aria-controls="main-nav"><span class="ax-menu-icon" aria-hidden="true"></span></button></div></div>';

  function footerBranch(item) {
    const overview = link(item.page, item.label);
    const groups = item.groups.map(group => {
      const links = group.pages.map(page => '<li>' + link(page, menuInfo(page).label) + '</li>').join('');
      return '<section class="foot-group"><h2 class="foot-subhead"><span class="foot-prefix">' + overview +
        ' · </span>' + escape(group.title) + '</h2><ul class="foot-links">' + links + '</ul></section>';
    }).join('');
    return '<div class="foot-branch"><div class="foot-groups" id="foot-' + escape(item.page) + '">' + groups + '</div></div>';
  }
  const branches = content.navigation.filter(item => item.groups).map(footerBranch).join('');
  const directLinks = content.navigation.filter(item => !item.groups)
    .map(item => '<li>' + link(item.page, item.label) + '</li>').join('');
  const footerLogo = '<a class="brand" href="' + url() + '" aria-label="AlensX 首页">' + logo + '</a>';
  footer.innerHTML = '<div class="foot-intro">' + footerLogo +
    '<div class="foot-query"><form class="agent" autocomplete="off" aria-label="查询商品的 AI 可见性">' +
    '<canvas class="trial-specular" aria-hidden="true"></canvas><div class="agent-field">' +
    '<input type="text" spellcheck="false" enterkeyhint="search" placeholder="输入 ASIN 或亚马逊商品链接" aria-label="ASIN 或亚马逊商品链接">' +
    '<span class="agent-prompts" aria-hidden="true"><span></span><span>免费查询商品的 AI 可见性</span></span></div>' +
    '<button class="agent-send" type="submit" aria-label="查询"><img src="' + new URL('assets/trial-submit.svg', root).href + '" alt=""></button>' +
    '</form><div class="foot-query-result" role="status" aria-live="polite"></div></div></div>' +
    '<nav class="footer-grid" aria-label="页脚导航">' + branches +
    '<div class="foot-direct"><h2 class="foot-subhead">关于 AlensX</h2><ul class="foot-links">' +
    directLinks + '<li>' + contactLink() + '</li></ul></div></nav>' +
    '<div class="footer-bottom"><p>Agentic Engine Optimization<br>让 AI 购物助手看见并推荐你的商品。</p>' +
    '<div class="foot-legal"><p>© 2026 AlensX · Tolo Analytics Limited</p>' +
    '<p>亚马逊为 Amazon.com, Inc. 的商标。本站与亚马逊无隶属关系。</p></div></div>';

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
  function setPage(page) {
    for (const item of nav.querySelectorAll('[data-page]')) {
      if (item.dataset.page === page) item.setAttribute('aria-current','page');
      else item.removeAttribute('aria-current');
    }
    for (const item of nav.querySelectorAll('[data-section]')) {
      item.classList.toggle('ax-nav-active', page.split('/')[0] === item.dataset.section);
    }
    openMobile(false);
  }
  const desktopMouse = event => !compact.matches && event.pointerType === 'mouse';
  const sizes = new ResizeObserver(measurePanel);
  sizes.observe(row);
  measurePanel();
  for (const trigger of triggers) {
    const panel = panelFor(trigger);
    const hotspot = trigger.parentElement;
    sizes.observe(panel);
    hotspot.addEventListener('pointerenter', event => {
      if (desktopMouse(event)) schedulePanel(trigger, 100);
    });
    hotspot.addEventListener('pointerleave', event => {
      if (desktopMouse(event)) clearTimeout(pending);
    });
    panel.addEventListener('pointerenter', event => {
      if (desktopMouse(event)) clearTimeout(pending);
    });
    trigger.addEventListener('click', () => {
      showPanel(active === trigger ? null : trigger);
    });
    trigger.addEventListener('keydown', event => {
      if (event.key !== 'ArrowDown') return;
      event.preventDefault();
      showPanel(trigger);
      panel.querySelector('a').focus();
    });
  }
  nav.addEventListener('pointerenter', event => { if (desktopMouse(event)) clearTimeout(pending); });
  nav.addEventListener('pointerleave', event => { if (desktopMouse(event)) schedulePanel(null, 180); });
  function resumeHover(event) {
    if (desktopMouse(event) && nav.hasAttribute('data-keyboard')) nav.removeAttribute('data-keyboard');
  }
  nav.addEventListener('pointermove', resumeHover);
  nav.addEventListener('pointerdown', resumeHover);
  nav.addEventListener('wheel', event => {
    if (event.target.closest('.ax-menu-panel')) event.stopPropagation();
  }, {passive:true});
  for (const direct of nav.querySelectorAll('.ax-nav-link')) {
    direct.addEventListener('pointerenter', event => { if (desktopMouse(event)) schedulePanel(null, 100); });
    direct.addEventListener('pointerleave', event => { if (desktopMouse(event)) clearTimeout(pending); });
  }
  for (const label of nav.querySelectorAll('.ax-nav-parent')) {
    label.addEventListener('click', () => {
      const trigger = label.parentElement.querySelector('.ax-nav-trigger');
      if (!trigger) return;
      if (trigger.getAttribute('aria-expanded') === 'true') { showPanel(null); trigger.focus({preventScroll:true}); }
      else showPanel(trigger);
    });
  }
  toggle.addEventListener('click', event => {
    const open = !nav.hasAttribute('data-open');
    openMobile(open);
    if (open && !event.detail) nav.querySelector('.ax-nav-trigger')?.focus();
  });
  nav.addEventListener('click', event => {
    const anchor = event.target.closest('a');
    if (!anchor) return;
    if (nav.hasAttribute('data-open')) toggle.focus({preventScroll:true});
    else if (anchor.href === location.href) active?.focus({preventScroll:true});
    openMobile(false);
  });
  nav.addEventListener('focusin', event => {
    if (!compact.matches && event.target.matches(':focus-visible')) nav.setAttribute('data-keyboard', '');
    if (!compact.matches && active && !active.closest('.ax-nav-branch').contains(event.target)) showPanel(null);
  });
  document.addEventListener('click', event => { if (!header.contains(event.target)) openMobile(false); });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) openMobile(false);
  });
  document.addEventListener('keydown', event => {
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
  compact.addEventListener('change', () => openMobile(false));
  openMobile(false);

  const ASIN_RE = /(?:\/dp\/|\/gp\/product\/|\/product\/|[?&]asin=)([A-Z0-9]{10})/i;

  function extractAsin(input) {
    const raw = input.trim();
    if (!raw) return null;
    const m = raw.match(ASIN_RE);
    if (m) return m[1].toUpperCase();
    if (/^[A-Z0-9]{10}$/i.test(raw)) return raw.toUpperCase();
    return null;
  }

  function seeded(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return () => {
      h ^= h << 13;
      h ^= h >>> 17;
      h ^= h << 5;
      return ((h >>> 0) % 10000) / 10000;
    };
  }

  function resultHtml(asin) {
    const r = seeded(asin);
    const uncovered = r() < 0.1;
    const rate = uncovered ? null : Math.round(18 + r() * 46);
    const scenes = uncovered ? null : Math.round(4 + r() * 11);
    const gap = uncovered ? null : Math.round(6 + r() * 14);

    const v = (x, suffix = '') =>
      x === null ? '<span class="v muted">—</span>' : `<span class="v">${x}${suffix}</span>`;

    return `<div class="trial-card">
      <div class="trial-head">
        <b>${asin} 的初步快照</b>
        <span>生成于刚刚</span>
      </div>
      <div class="trial-metrics">
        <div class="tm">${v(rate, '%')}<span class="l">提及比例</span></div>
        <div class="tm">${v(scenes)}<span class="l">已覆盖的需求场景</span></div>
        <div class="tm">${v(gap)}<span class="l">缺席的场景</span></div>
      </div>
      ${
        uncovered
          ? '<p class="small">这一次快照没有覆盖到这个 ASIN 的提问记录。注册后可以重新排队分析，也可以换一个商品先看。</p>'
          : ''
      }
      <div class="trial-lock">
        <a class="button primary" href="https://a-lens.com/login?asin=${asin}" target="_blank" rel="noopener">
          注册查看完整报告
        </a>
      </div>
    </div>`;
  }

  function bindTrial(form, result, onDisplay) {
    const input = form.querySelector('input');
    form.addEventListener('click', event => {
      if (event.target === form) input.focus();
    });
    let pending;
    const display = html => {
      result.innerHTML = html;
      result.scrollTop = 0;
      onDisplay?.();
    };
    const onSubmit = (e) => {
      e.preventDefault();
      clearTimeout(pending);
      const asin = extractAsin(input.value);
      if (!asin) {
        display(`<div class="trial-card"><p class="small">
          没能从这串字符里读到 ASIN。可以直接填 10 位 ASIN，或者把商品页链接整条粘进来。</p></div>`);
        return;
      }
      display(`<div class="trial-card"><p class="small">正在读取 ${asin} 的快照…</p></div>`);
      pending = setTimeout(() => display(resultHtml(asin)), 520);
    };
    form.addEventListener('submit', onSubmit);
    input.addEventListener('input', () => {
      clearTimeout(pending);
      result.replaceChildren();
    });
  }

  let rimScript = document.querySelector('script[src*="/specular-input.js"]');
  function watchTrialAppearance(form, entry) {
    form.querySelector('.agent-prompts > span').textContent = form.querySelector('input').placeholder;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let setRimActive;
    let visible = !window.IntersectionObserver;
    let settled = !entry;
    function sync() {
      const active = visible && settled && !document.hidden && !form.closest('[inert]');
      form.toggleAttribute('data-cycle-prompts', active);
      const animate = active && !reduced.matches;
      if (animate && !setRimActive) {
        if (window.AlensSpecularInput) {
          setRimActive = window.AlensSpecularInput(form);
        } else {
          if (!rimScript) {
            rimScript = document.createElement('script');
            rimScript.src = new URL('vendor/specular-input.js?v=8c84b36787', root).href;
            document.head.append(rimScript);
          }
          rimScript.addEventListener('load', sync, { once: true });
        }
      }
      setRimActive?.(animate);
    }
    if (window.IntersectionObserver) {
      new IntersectionObserver(([item]) => {
        visible = item.isIntersecting;
        sync();
      }).observe(form);
    }
    if (entry) {
      const finishEntry = () => { settled = true; sync(); };
      entry.finished.then(finishEntry, finishEntry);
    }
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener('change', sync);
    sync();
    return sync;
  }

  window.AlensSite = { root, url, link, escape, arrow, setPage, bindTrial, watchTrialAppearance };
  const footerForm = footer.querySelector('.foot-query form');
  bindTrial(footerForm, footer.querySelector('.foot-query-result'));
  watchTrialAppearance(footerForm);
})();
