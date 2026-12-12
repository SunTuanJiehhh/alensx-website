(() => {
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
    const heroLightScheme = form.id === 'trialForm' ? matchMedia('(prefers-color-scheme: light)') : null;
    let setRimActive;
    let visible = !window.IntersectionObserver;
    let settled = !entry;
    function sync() {
      const active = visible && settled && !document.hidden && !form.closest('[inert]');
      form.toggleAttribute('data-cycle-prompts', active);
      const plainRim = heroLightScheme?.matches && document.documentElement.dataset.previewTheme !== 'dark';
      const animate = active && !reduced.matches && !plainRim;
      if (animate && !setRimActive) {
        if (window.AlensSpecularInput) {
          setRimActive = window.AlensSpecularInput(form);
        } else {
          if (!rimScript) {
            rimScript = document.createElement('script');
            rimScript.src = '/vendor/specular-input.js';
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
    heroLightScheme?.addEventListener('change', sync);
    sync();
    return sync;
  }

  window.AlensTrial = { bindTrial, watchTrialAppearance };
  const footer = document.querySelector('.site-footer');
  const form = footer.querySelector('.foot-query form');
  bindTrial(form, footer.querySelector('.foot-query-result'));
  watchTrialAppearance(form);
})();
