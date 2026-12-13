(() => {
  const journey = document.querySelector('.journey');
  const hero = journey.querySelector('.hero-scene');
  const header = document.querySelector('.site-header');
  const buttons = hero.querySelector('.hero-actions');
  const artStage = journey.querySelector('.art-stage');
  const heroArt = artStage.querySelector('.hero-art');
  const exposure = document.createElement('optical-exposure');
  if (document.documentElement.hasAttribute('data-light-drawing')) {
    exposure.drawEpoch = window.alensDrawingStart;
    const touch = e => {
      if (!e.target.closest('a,button,input,form') && e.clientY > innerHeight*.45) exposure.tracingTouch = true;
    };
    journey.addEventListener('pointerdown', touch, { passive: true });
    setTimeout(() => journey.removeEventListener('pointerdown', touch), 3000);
  }
  function syncExposureTheme() {
    const light = lightScheme.matches && document.documentElement.dataset.previewTheme !== 'dark';
    if (light !== exposure.hasAttribute('light-paper')) {
      exposure.remove();
      exposure.toggleAttribute('light-paper', light);
      delete exposure.dataset.ready;
    }
    const grain = light ? .45 : 1;
    if (exposure.settings && exposure.settings.grain !== grain) exposure.setSettings({ grain });
  }
  const origin = artStage.querySelector('.art-origin');
  const story = journey.querySelector('#shopping');
  const trial = hero.querySelector('.trial');
  const trialForm = trial.querySelector('form');
  const shopping = journey.querySelector('.shopping');
  const marketIntro = shopping.querySelector('.market-intro');
  const mobile = matchMedia('(max-width: 900px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const lightScheme = matchMedia('(prefers-color-scheme: light)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  let heroLayout;
  let requestedFrame = 0;
  let measureRequested = true;
  let lastHeroProgress = -1;
  let lastIntroProgress = -1;
  let lastLineProgress = -1;
  let heroMask;
  let appliedMask;
  let coveredBottom = 0;

  const clamp = value => Math.max(0, Math.min(value, 1));
  const px = n => n.toFixed(2) + 'px';
  const entryTiming = { id: 'home-entry', duration: 800, fill: 'backwards' };
  const marketRollDuration = 1550;
  const riseFrames = { opacity: [0, 1], translate: ['0 100px', '0 0'] };
  const riseEase = CSS.supports('animation-timing-function', 'linear(0, 1)')
    ? 'linear(' + Array.from({ length: 33 }, (_, step) => (1 - (1 - step / 32) ** 4).toFixed(5)).join(', ') + ')'
    : 'cubic-bezier(.165, .84, .44, 1)';

  function playEntry(element, order) {
    element.animate(riseFrames, { ...entryTiming, delay: order * 80, easing: riseEase });
  }

  function startIntro() {
    if (!document.documentElement.hasAttribute('data-light-drawing')) return;
    const entry = trialForm.getAnimations().find(animation => animation.animationName === 'alensFormEntry');
    if (!entry) return;
    const complete = () => { if (entry.playState !== 'finished') entry.finish(); };
    if (trialForm.matches(':focus-within') || scrollY > 8 || reduced.matches) complete();
    else trialForm.addEventListener('focusin', complete, { once: true });
    return entry;
  }

  function startScrollNavigation() {
    const space = hero.querySelector('[data-header-space]');
    const menu = header.querySelector('.main-nav');

    let height, maxScroll, pivot, storyTop, storyBottom;
    function measure() {
      height = header.offsetHeight;
      storyTop = story.getBoundingClientRect().top + scrollY;
      storyBottom = storyTop + story.offsetHeight;
      maxScroll = Math.max(0, document.documentElement.scrollHeight - document.documentElement.clientHeight);
      space.style.height = height + 'px';
    }
    function position() {
      return Math.max(0, Math.min(scrollY, maxScroll));
    }
    function menuInUse() {
      return header.hasAttribute('data-mobile-open') || menu?.hasAttribute('data-panel-open') ||
        (header.contains(document.activeElement) && document.activeElement.matches(':focus-visible'));
    }
    function finishHeaderEntry() {
      header.getAnimations?.().find(animation => animation.id === entryTiming.id)?.finish();
    }
    function reset() {
      measure();
      pivot = position();
      header.toggleAttribute('data-scroll-hidden', pivot >= height && !menuInUse());
    }
    // 购物场景整段是吸附式滚动，上滑几像素就弹出顶栏会盖住大标题，
    // 因此在这一段区间内保持隐藏，回到段落上方再恢复。
    function inPinnedStory() {
      const y = position();
      return y > storyTop - 2 && y < storyBottom;
    }
    function update() {
      const y = position();
      if (y <= 8 || menuInUse()) {
        pivot = y;
        header.removeAttribute('data-scroll-hidden');
      } else if (header.hasAttribute('data-scroll-hidden')) {
        pivot = Math.max(pivot, y);
        if (pivot - y >= 40 && !inPinnedStory()) {
          header.removeAttribute('data-scroll-hidden');
          pivot = y;
        }
      } else {
        pivot = Math.min(pivot, y);
        if (y >= height && y - pivot >= 24) {
          finishHeaderEntry();
          header.setAttribute('data-scroll-hidden', '');
          pivot = y;
        }
      }
    }

    reset();
    const sizes = new ResizeObserver(measure);
    sizes.observe(header);
    sizes.observe(journey);
    sizes.observe(document.body);
    header.addEventListener('focusin', () => {
      finishHeaderEntry();
      pivot = position();
      header.removeAttribute('data-scroll-hidden');
    });
    window.AlensScroll.onScroll(update);
    window.addEventListener('pageshow', reset);
  }

  function observeContent() {
    if (!Element.prototype.animate || !window.IntersectionObserver) return;
    const selector = [
      '.home-section .head', '.home-story .split > *',
      '.home-entries .mx', '.capabilities > a',
      '.home-cases .case', '.home-team .split > *', '.home-team .stat', '.home-section > .wrap > .row',
      '.home-signup .cta-panel > *', '.site-footer .footer-grid > div'
    ].join(', ');
    const pending = new Map();
    for (const anchor of document.querySelectorAll(selector)) {
      const parts = anchor.matches('.head, .home-reports .mx') ? [...anchor.children] : [anchor];
      if (anchor.matches('.footer-grid > :last-child')) parts.push(document.querySelector('.footer-bottom'));
      for (const part of parts) part.setAttribute('data-entry-pending', '');
      pending.set(anchor, parts);
    }
    let observer;
    let observedHeight;
    function show(anchor, order, animate = true) {
      const parts = pending.get(anchor);
      if (!parts) return 0;
      observer.unobserve(anchor);
      pending.delete(anchor);
      parts.forEach((part, index) => {
        part.removeAttribute('data-entry-pending');
        if (animate && !reduced.matches) playEntry(part, order + index);
      });
      return parts.length;
    }
    function watch() {
      if (observedHeight === innerHeight || !pending.size) return;
      observedHeight = innerHeight;
      observer?.disconnect();
      observer = new IntersectionObserver(entries => {
        const nextOrder = new Map();
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const section = entry.target.closest('.home-section, footer');
          const order = nextOrder.get(section) || 0;
          nextOrder.set(section, order + show(entry.target, order));
        }
      }, { rootMargin: '0px 0px -' + Math.round(observedHeight * .1) + 'px 0px' });
      for (const anchor of pending.keys()) observer.observe(anchor);
    }
    watch();
    addEventListener('resize', watch, { passive: true });
    document.addEventListener('focusin', event => {
      if (!event.target.matches(':focus-visible')) return;
      show(event.target.closest(selector), 0, false);
      for (let node = event.target; node && node !== document.body; node = node.parentElement) {
        for (const animation of node.getAnimations()) {
          if (animation.id === 'home-entry') animation.finish();
        }
      }
    });
  }

  function easeBetween(from, to, value) {
    const t = clamp((value - from) / (to - from));
    return t * t * (3 - 2 * t);
  }

  let restoreTimer;
  let lastY = -1;
  function measureHero() {
    const canvas = artStage.getBoundingClientRect();
    const frame = origin.getBoundingClientRect();
    const { width, height } = canvas;
    const side = frame.left - canvas.left;
    const clearance = mobile.matches ? 20 : 32;
    const buttonBottom = buttons.getBoundingClientRect().bottom - hero.getBoundingClientRect().top;
    const top = Math.max(frame.top - canvas.top, buttonBottom + clearance);
    const bottom = Math.max(0, height - top - frame.height);
    const radius = parseFloat(getComputedStyle(origin).borderRadius);
    const startY = hero.getBoundingClientRect().top + scrollY;
    const travel = Math.ceil(Math.max(height * 1.5, buttonBottom + clearance));
    const introStart = travel;
    const introHeight = marketIntro.offsetHeight;
    const preferredInset = mobile.matches ? (height - introHeight) / 2 : height * 389 / 1080;
    const inset = Math.max(16, Math.round(Math.min(preferredInset, height - introHeight - 24)));
    const fadeOutStart = introStart + Math.max(height * 2.52, introHeight);
    const fadeOutEnd = fadeOutStart + height * .18;
    const storyStart = story.getBoundingClientRect().top + scrollY - startY;
    const storyStyle = getComputedStyle(story);
    const storyRadius = Math.max(parseFloat(storyStyle.borderTopLeftRadius), parseFloat(storyStyle.borderTopRightRadius));
    heroLayout = { width, height, side, top, bottom, buttonBottom, clearance, radius, startY, travel, introStart, fadeOutStart, fadeOutEnd, storyStart, storyRadius };
    journey.toggleAttribute('data-scroll', !reduced.matches);
    journey.style.setProperty('--opening-height', px(introStart + inset));
    journey.style.setProperty('--market-inset', px(inset));
    journey.style.setProperty('--market-height', px(Math.max(introHeight, fadeOutStart - introStart + height - inset - 40)));
    journey.style.setProperty('--still-art-top', px(top));
    if (reduced.matches || navigator.hardwareConcurrency <= 4 || exposure.dataset.ready === 'fallback') {
      if (exposure.isConnected) exposure.remove();
    } else if (!exposure.isConnected) {
      heroArt.append(exposure);
    }
    lastHeroProgress = lastIntroProgress = lastLineProgress = -1;
  }



  function positionTrial(scrolled, progress, frameTop, frameHeight) {
    const view = window.visualViewport;
    const editing = !finePointer.matches && trial.contains(document.activeElement) && view && innerHeight - view.height > 120;
    const opacity = editing ? 1 : 1 - easeBetween(0, .15, progress);
    const hidden = opacity < .002;
    if (trial.inert !== hidden) {
      trial.inert = hidden;
    }
    if (hidden) return;
    const start = heroLayout;
    const center = editing
      ? start.top + Math.max(0, start.height - start.top - start.bottom) * .475
      : scrolled + frameTop + frameHeight * .475;
    trial.style.setProperty('--query-center', px(center));
    trial.style.setProperty('--query-opacity', opacity.toFixed(4));
  }

  function rollMarketNumber(value, startTime) {
    const source = value.firstChild;
    const digits = Array.from(source.data);
    const overlay = document.createElement('span');
    overlay.className = 'market-reels';
    overlay.setAttribute('aria-hidden', 'true');
    const strips = digits.map((glyph, index) => {
      const slot = document.createElement('span');
      const strip = document.createElement('span');
      slot.className = 'market-digit';
      strip.className = 'market-reel';
      const steps = Number(glyph) || 10;
      const firstStep = index === digits.length - 1 ? 1 : 0;
      for (let step = firstStep; step <= steps; step++) {
        const face = document.createElement('span');
        face.dataset.glyph = step === 0 ? '' : step % 10;
        strip.append(face);
      }
      slot.append(strip);
      overlay.append(slot);
      return strip;
    });
    function alignDigits() {
      const bounds = value.getBoundingClientRect();
      const range = document.createRange();
      strips.forEach((strip, index) => {
        range.setStart(source, index);
        range.setEnd(source, index + 1);
        const glyph = range.getBoundingClientRect();
        const slot = strip.parentElement;
        slot.style.left = 100 * (glyph.left - bounds.left) / bounds.width + '%';
        slot.style.width = 100 * glyph.width / bounds.width + '%';
      });
    }
    alignDigits();
    value.append(overlay);
    value.classList.add('is-rolling');
    if (document.fonts.status === 'loading') {
      document.fonts.ready.then(() => { if (overlay.isConnected) alignDigits(); });
    }
    const animations = strips.map(strip => {
      const start = 100 * (strip.childElementCount - 1);
      const animation = strip.animate([
        { transform: 'translateY(' + start + '%)', easing: 'cubic-bezier(.24, .32, .58, 1)' },
        { offset: .93, transform: 'translateY(-2.5%)', easing: 'ease-in-out' },
        { transform: 'translateY(0%)' }
      ], { id: 'market-roll', duration: marketRollDuration, fill: 'both' });
      if (startTime !== null) animation.startTime = startTime;
      return animation;
    });
    Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
      overlay.remove();
      value.classList.remove('is-rolling');
    });
  }

  function enterMarket() {
    marketIntro.setAttribute('data-numbers-shown', '');
    if (!Element.prototype.animate) return;
    const parts = marketIntro.querySelectorAll('.stats, .market-notes p');
    parts.forEach((part, index) => playEntry(part, index));
    const rollStart = document.timeline.currentTime;
    for (const value of marketIntro.querySelectorAll('.market-value')) rollMarketNumber(value, rollStart);
  }

  function applyHeroMask() {
    if (!heroMask || appliedMask === heroMask) return;
    const { side, top, bottom, radius } = heroMask;
    const vars = heroArt.style;
    vars.setProperty('--clip-side', px(side));
    vars.setProperty('--clip-top', px(top));
    vars.setProperty('--clip-bottom', px(bottom));
    vars.setProperty('--clip-radius', px(radius));
    appliedMask = heroMask;
  }

  exposure.getDrawInsets = () => {
    if (!heroMask) return null;
    if (exposure.hasAttribute('light-paper') || exposure.drawEpoch != null) {
      return { left: heroMask.side - 4, right: heroMask.side - 4, top: heroMask.top - 4, bottom: Math.max(0, heroMask.bottom - 4) };
    }
    return { left: heroMask.side, right: heroMask.side, top: heroMask.top, bottom: Math.max(heroMask.bottom, coveredBottom) };
  };

  function paintHero() {
    if (reduced.matches) {
      exposure.foregroundPixelBudget = 0;
      if (trial.inert) {
        trial.inert = false;
      }
      trial.style.removeProperty('--query-center');
      trial.style.removeProperty('--query-opacity');
      return;
    }
    const h = heroLayout;
    const scrolled = Math.max(0, window.scrollY - h.startY);
    const p = clamp(scrolled / h.travel);
    if (scrolled !== lastY && (p > 0 && p < 1 || exposure.foregroundPixelBudget)) {
      exposure.foregroundPixelBudget = 900000;
      clearTimeout(restoreTimer);
      restoreTimer = setTimeout(() => { exposure.foregroundPixelBudget = 0; }, 200);
    }
    lastY = scrolled;
    coveredBottom = Math.max(0, Math.min(h.height, h.height - (h.storyStart - scrolled + h.storyRadius)));
    const paper = exposure.hasAttribute('light-paper');
    if (!paper) exposure.setOccluded?.(coveredBottom >= h.height);
    const entered = scrolled >= h.introStart;
    const departure = easeBetween(h.fadeOutStart, h.fadeOutEnd, scrolled);
    if (entered && departure < 1 && !marketIntro.hasAttribute('data-numbers-shown')) enterMarket();
    const opacity = entered ? 1 - departure : 0;
    if (opacity !== lastIntroProgress) {
      marketIntro.style.setProperty('--market-opacity', opacity.toFixed(4));
      lastIntroProgress = opacity;
    }
    const lineProgress = clamp((scrolled - h.introStart) / (h.fadeOutStart - h.introStart));
    if (lineProgress !== lastLineProgress) {
      marketIntro.style.setProperty('--market-line-clip', (100 * (1 - lineProgress)).toFixed(3) + '%');
      lastLineProgress = lineProgress;
    }
    // 光带随滚动向四周展开，直到铺满首屏
    const side = h.side * (1 - easeBetween(0, .97, p));
    const preferredTop = h.top * (1 - easeBetween(.06, 1, p));
    const top = Math.max(preferredTop, h.buttonBottom - scrolled + h.clearance);
    const bottom = h.bottom * (1 - easeBetween(0, 1, p));
    const frameHeight = Math.max(0, h.height - top - bottom);
    positionTrial(scrolled, p, top, frameHeight);
    if (p === lastHeroProgress) {
      if (paper) exposure.setOccluded?.(coveredBottom >= h.height);
      return;
    }
    lastHeroProgress = p;
    heroMask = { side, top, bottom, radius: h.radius * (1 - p) };
    if (paper) exposure.setOccluded?.(coveredBottom >= h.height);
    applyHeroMask();
    heroArt.style.setProperty('--art-scale', String(1 + .075 * p));
  }

  function frame() {
    requestedFrame = 0;
    if (measureRequested) {
      measureRequested = false;
      measureHero();
    }
    paintHero();
  }

  function requestFrame(measure = false) {
    measureRequested ||= measure;
    if (!requestedFrame) requestedFrame = requestAnimationFrame(frame);
  }

  function startHeadlines() {
    const title = document.getElementById('hero-title');
    const lines = [...title.querySelectorAll('.hero-line')];
    let index = 0;
    let timer;
    let visible = false;
    function show(next) {
      if (next === index) return;
      title.setAttribute('data-rotating', '');
      lines[index].classList.replace('is-current', 'is-leaving');
      lines[next].classList.remove('is-leaving');
      lines[next].classList.add('is-current');
      index = next;
    }
    function schedule() {
      clearInterval(timer);
      if (reduced.matches) show(0);
      else if (visible && !document.hidden) {
        timer = setInterval(() => show((index + 1) % lines.length), 3400);
      }
    }
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }).observe(title);
    reduced.addEventListener('change', schedule);
    document.addEventListener('visibilitychange', schedule);
  }

  function bindResearchCards() {
    const track = document.getElementById('research-methods');
    const controls = track.parentElement.querySelector('.research-controls');
    const [previous, next] = controls.querySelectorAll('button');

    function update() {
      const end = track.scrollWidth - track.clientWidth;
      controls.hidden = end <= 1;
      track.tabIndex = controls.hidden ? -1 : 0;
      previous.disabled = track.scrollLeft <= 1;
      next.disabled = track.scrollLeft >= end - 1;
    }

    function move(direction) {
      const cards = Array.from(track.children);
      const first = cards[0].getBoundingClientRect().left;
      const end = track.scrollWidth - track.clientWidth;
      const stops = cards.map(card => Math.min(end, card.getBoundingClientRect().left - first));
      if (direction < 0) stops.reverse();
      const target = stops.find(left => direction * (left - track.scrollLeft) > 1);
      if (target !== undefined) track.scrollTo({ left: target, behavior: reduced.matches ? 'instant' : 'smooth' });
    }

    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    track.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    });
    track.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(track);
    update();
  }

  startScrollNavigation();
  bindResearchCards();
  startHeadlines();
  journey.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || !exposure.isConnected) return;
    if (event.target.matches('.hero-scene, .hero-foreground, .hero-copy, .hero-actions, .market-entrance, .market-intro, .stats, .stat')) {
      event.preventDefault();
    }
  });
  window.AlensScroll.onScroll(() => requestFrame());
  addEventListener('pageshow', () => requestFrame(true));
  addEventListener('resize', () => requestFrame(true), { passive: true });
  window.visualViewport?.addEventListener('resize', () => requestFrame(true), { passive: true });
  window.visualViewport?.addEventListener('scroll', () => requestFrame(), { passive: true });
  const sizes = new ResizeObserver(() => requestFrame(true));
  sizes.observe(journey);

  for (const node of [artStage, hero.querySelector('.hero-copy'), marketIntro, story]) sizes.observe(node);
  for (const query of [mobile, reduced, lightScheme]) {
    query.addEventListener('change', () => requestFrame(true));
  }
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      for (const animation of document.getAnimations()) {
        if (animation.id === 'home-entry' || animation.id === 'market-roll') animation.cancel();
      }
    }
  });
  syncExposureTheme();
  customElements.whenDefined('optical-exposure').then(() => {
    customElements.upgrade(exposure);
    syncExposureTheme();
    lightScheme.addEventListener('change', syncExposureTheme);
  });
  document.fonts.ready.then(() => requestFrame(true));
  frame();
  startIntro();
  observeContent();
})();
