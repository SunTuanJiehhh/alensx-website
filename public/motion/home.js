(() => {
  const journey = document.querySelector('.journey');
  const hero = journey.querySelector('.hero-scene');
  const header = document.querySelector('.site-header');
  const buttons = hero.querySelector('.hero-actions');
  const artStage = journey.querySelector('.art-stage');
  let heroArt = artStage.querySelector('.hero-art');
  let lightArtwork = heroArt.querySelector('.hero-image');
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
    exposure.setInteraction?.({ mode: 'split' });
    const grain = light ? .45 : 1;
    if (exposure.settings && exposure.settings.grain !== grain) exposure.setSettings({ grain });
  }
  const origin = artStage.querySelector('.art-origin');
  const story = journey.querySelector('#shopping');
  const trial = hero.querySelector('.trial');
  const trialForm = trial.querySelector('form');
  const result = trial.querySelector('.trial-out');
  const shopping = journey.querySelector('.shopping');
  const marketIntro = shopping.querySelector('.market-intro');
  const signalsPanel = document.querySelector('#signals .signals-panel');
  const signalParts = [...signalsPanel.querySelectorAll('.head > *, .signal-grid > article')];
  const stack = document.querySelector('.home-reports .matrix');
  const layers = [...stack.querySelectorAll('.mx')];
  const mobile = matchMedia('(max-width: 900px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const lightScheme = matchMedia('(prefers-color-scheme: light)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  let heroLayout;
  let stackLayout;
  let requestedFrame = 0;
  let measureRequested = true;
  let lastHeroProgress = -1;
  let lastIntroProgress = -1;
  let lastLineProgress = -1;
  let lastSignalsProgress = -1;
  let signalsContentThreshold = 1;
  let heroMask;
  let appliedMask;
  let coveredBottom = 0;
  let syncTrialAppearance;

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

    let height, maxScroll, pivot;
    function measure() {
      height = header.offsetHeight;
      space.style.height = height + 'px';
      maxScroll = Math.max(0, document.documentElement.scrollHeight - document.documentElement.clientHeight);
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
      const scene = document.getElementById('shopping');
      if (!scene) return false;
      const top = scene.getBoundingClientRect().top + window.scrollY;
      const y = position();
      return y > top - 2 && y < top + scene.offsetHeight;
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
      '.home-section:not(.home-signals) .head', '.home-story .split > *',
      '.loop-steps > li', '.home-entries .mx', '.home-reports .mx',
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

  // 浅色模式同样交给 WebGL 渲染，静态底图只作首帧与减弱动效时的兜底
  function measureLightPhoto() {
    return null;
  }

  function measureHero() {
    journey.toggleAttribute('data-scroll', !reduced.matches);
    const canvas = artStage.getBoundingClientRect();
    const frame = origin.getBoundingClientRect();
    const { width, height } = canvas;
    const side = frame.left - canvas.left;
    const clearance = mobile.matches ? 20 : 32;
    const buttonBottom = buttons.getBoundingClientRect().bottom - hero.getBoundingClientRect().top;
    const top = Math.max(frame.top - canvas.top, buttonBottom + clearance);
    const bottom = Math.max(0, height - top - frame.height);
    const radius = parseFloat(getComputedStyle(origin).borderRadius);
    const lightPhoto = measureLightPhoto(width, height, frame);
    const travel = Math.ceil(Math.max(height * 1.5, buttonBottom + clearance));
    const introStart = travel;
    const introHeight = marketIntro.offsetHeight;
    const preferredInset = mobile.matches ? (height - introHeight) / 2 : height * 389 / 1080;
    const inset = Math.max(16, Math.round(Math.min(preferredInset, height - introHeight - 24)));
    const fadeOutStart = introStart + Math.max(height * 2.52, introHeight);
    const fadeOutEnd = fadeOutStart + height * .18;
    journey.style.setProperty('--opening-height', px(introStart + inset));
    journey.style.setProperty('--market-inset', px(inset));
    journey.style.setProperty('--market-height', px(Math.max(introHeight, fadeOutStart - introStart + height - inset - 40)));
    journey.style.setProperty('--still-art-top', px(top));
    const storyStart = story.getBoundingClientRect().top - hero.getBoundingClientRect().top;
    const storyStyle = getComputedStyle(story);
    const storyRadius = Math.max(parseFloat(storyStyle.borderTopLeftRadius), parseFloat(storyStyle.borderTopRightRadius));
    heroLayout = { width, height, side, top, bottom, buttonBottom, clearance, radius, lightPhoto, travel, introStart, fadeOutStart, fadeOutEnd, storyStart, storyRadius };
    if (lightPhoto || reduced.matches) {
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
      syncTrialAppearance?.();
    }
    if (hidden) return;
    const start = heroLayout;
    const center = editing
      ? start.top + Math.max(0, start.height - start.top - start.bottom) * .475
      : scrolled + frameTop + frameHeight * .475;
    trial.style.setProperty('--query-center', px(center));
    trial.style.setProperty('--query-opacity', opacity.toFixed(4));
  }

  function fitTrialResult() {
    const card = result.firstElementChild;
    if (!card || trial.inert) return;
    const rect = trial.getBoundingClientRect();
    const view = window.visualViewport;
    const viewTop = view?.offsetTop ?? 0;
    const above = rect.top - viewTop - 16;
    const below = viewTop + (view?.height ?? innerHeight) - rect.bottom - 16;
    const opensAbove = card.offsetHeight > below && above > below;
    result.toggleAttribute('data-above', opensAbove);
    result.style.setProperty('--result-room', px(Math.max(0, opensAbove ? above : below)));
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
    applyHeroMask();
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
        syncTrialAppearance?.();
      }
      trial.style.removeProperty('--query-center');
      trial.style.removeProperty('--query-opacity');
      return;
    }
    const h = heroLayout;
    const scrolled = Math.max(0, -hero.getBoundingClientRect().top);
    coveredBottom = Math.max(0, Math.min(h.height, h.height - (h.storyStart - scrolled + h.storyRadius)));
    const paper = exposure.hasAttribute('light-paper');
    if (!paper) exposure.setOccluded?.(coveredBottom >= h.height);
    const entered = scrolled >= h.introStart;
    const departure = easeBetween(h.fadeOutStart, h.fadeOutEnd, scrolled);
    const lead = h.height * (exposure.foregroundPixelBudget ? .4 : .25);
    exposure.foregroundPixelBudget = scrolled >= h.introStart - lead && (paper || departure < 1) ? 700000 : 0;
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
    const p = clamp(scrolled / h.travel);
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
    if (!exposure.canRun?.()) {
      applyHeroMask();
      if (exposure.isVisible?.()) exposure.render();
    }
    if (h.lightPhoto) {
      const { startWidth, endWidth, ratio } = h.lightPhoto;
      const frameWidth = h.width - 2 * side;
      const photoWidth = Math.max(startWidth + (endWidth - startWidth) * p, frameWidth, frameHeight * ratio);
      lightArtwork.style.setProperty('--img-x', px(side + (frameWidth - photoWidth) / 2));
      lightArtwork.style.setProperty('--img-y', px(top + (frameHeight - photoWidth / ratio) / 2));
      lightArtwork.style.setProperty('--img-scale', (photoWidth / h.width).toFixed(6));
    }
  }

  function measureSignals() {
    const panel = signalsPanel.getBoundingClientRect();
    const center = panel.left + panel.width / 2;
    const extent = Math.max(...signalParts.map(part => {
      const bounds = part.getBoundingClientRect();
      return Math.max(center - bounds.left, bounds.right - center);
    }));
    signalsContentThreshold = clamp((2 * extent + 2) / Math.max(1, panel.width));
  }

  function showSignalsContent(fits) {
    const state = fits ? 'shown' : 'waiting';
    if (signalsPanel.dataset.contentState === state) return;
    signalsPanel.dataset.contentState = state;
    if (reduced.matches || !signalsPanel.animate) return;
    if (!fits) {
      for (const animation of signalsPanel.getAnimations({ subtree: true })) {
        if (animation.id === entryTiming.id) animation.cancel();
      }
      return;
    }
    const frames = { ...riseFrames, translate: ['0 var(--signal-entry-rise, 100px)', '0 0'] };
    signalParts.forEach((part, index) => {
      part.animate(frames, { ...entryTiming, delay: index * 80, easing: riseEase });
    });
  }

  function paintSignals() {
    const height = Math.max(1, document.documentElement.clientHeight);
    const start = height * .94;
    const end = height * .24;
    const progress = reduced.matches ? 1 : clamp((start - signalsPanel.getBoundingClientRect().top) / (start - end));
    showSignalsContent(progress >= signalsContentThreshold);
    if (progress === lastSignalsProgress) return;
    lastSignalsProgress = progress;
    signalsPanel.style.clipPath = progress === 1 ? '' :
      `inset(0 ${((1 - progress) * 50).toFixed(3)}% round var(--signal-panel-radius))`;
  }

  function measureStack() {
    const inset = Math.max(24, Math.min(96, innerHeight * .09));
    const peek = 10 + Math.max(...layers.map(layer =>
      parseFloat(getComputedStyle(layer).paddingTop) + layer.querySelector('h3').offsetHeight
    ));
    const fits = layers.every((layer, index) => inset + index * peek + layer.offsetHeight + 12 <= innerHeight);
    const enabled = fits && !reduced.matches;
    stack.toggleAttribute('data-stack', enabled);
    if (!enabled) { stackLayout = null; return; }
    const stops = layers.map((layer, index) => layer.offsetTop - index * peek);
    const hold = parseFloat(getComputedStyle(stack).paddingBottom);
    stackLayout = { inset, stops, release: stops[stops.length - 1] + hold, progress: null };
  }

  function paintStack() {
    if (!stackLayout) return;
    const { inset, stops, release } = stackLayout;
    const progress = Math.max(0, Math.min(release, inset - stack.getBoundingClientRect().top));
    if (stackLayout.progress === progress) return;
    stackLayout.progress = progress;
    let depth = 0;
    for (let i = layers.length - 1; i >= 0; i--) {
      layers[i].style.setProperty('--stack-y', px(Math.max(0, progress - stops[i])));
      layers[i].style.setProperty('--stack-scale', (1 - depth * .032).toFixed(4));
      if (i > 0) depth += easeBetween(stops[i - 1], stops[i], progress);
    }
  }

  function frame() {
    requestedFrame = 0;
    if (measureRequested) {
      measureRequested = false;
      measureHero();
      measureSignals();
      measureStack();
    }
    paintHero();
    fitTrialResult();
    paintSignals();
    paintStack();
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
  for (const surface of document.querySelectorAll('.home-story-demo, .home-story > .wrap, main > .home-section, .home-page > footer')) {
    const fade = document.createElement('div');
    fade.className = 'home-edge-fade';
    fade.setAttribute('aria-hidden', 'true');
    surface.append(fade);
  }
  window.AlensTrial.bindTrial(trialForm, result, fitTrialResult);
  startHeadlines();
  journey.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || !exposure.isConnected) return;
    if (event.target.matches('.hero-scene, .hero-foreground, .hero-copy, .hero-actions, .market-entrance, .market-intro, .stats, .stat')) {
      event.preventDefault();
    }
  });
  stack.addEventListener('focusin', event => {
    const index = layers.indexOf(event.target);
    if (!stackLayout || index < 0 || index === layers.length - 1 || !event.target.matches(':focus-visible')) return;
    if (layers[index + 1].getBoundingClientRect().top < layers[index].getBoundingClientRect().bottom) {
      const top = scrollY + stack.getBoundingClientRect().top + stackLayout.stops[index] - stackLayout.inset;
      window.AlensScroll.jumpTo(top);
    }
  });
  window.AlensScroll.onScroll(() => {
    if (requestedFrame) cancelAnimationFrame(requestedFrame);
    frame();
  });
  addEventListener('pageshow', paintSignals);
  addEventListener('resize', () => requestFrame(true), { passive: true });
  window.visualViewport?.addEventListener('resize', () => requestFrame(true), { passive: true });
  window.visualViewport?.addEventListener('scroll', () => requestFrame(), { passive: true });
  const sizes = new ResizeObserver(() => requestFrame(true));
  sizes.observe(signalsPanel);

  for (const node of [artStage, hero.querySelector('.hero-copy'), marketIntro, ...layers]) sizes.observe(node);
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
  syncTrialAppearance = window.AlensTrial.watchTrialAppearance(trialForm, startIntro());
  observeContent();
})();
