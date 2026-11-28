(() => {
  const data = window.AlensContent;
  const { root, url, escape: esc, link, arrow, setPage } = window.AlensSite;
  const main = document.getElementById('platform-main');
  const image = file => new URL('assets/' + file, root).href;
  const media = file => new URL('platform/media/' + file, root).href;
  const page = id => data.pages[id];
  let activePath;

  function button(id, label, primary = false) {
    return link(id, label, 'button compact ' + (primary ? 'primary' : 'secondary'));
  }
  function login(label) {
    return `<a class="button primary compact" href="${esc(data.login)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
  }
  function closingPanel(title, intro) {
    return `<section class="wrap cta-section"><div class="cta-panel">
      ${sectionHead(title, intro)}
      <div class="ax-buttons">${login('立即试用')}${button('contact', '联系我们')}</div>
    </div></section>`;
  }
  function headingPhrases(text, hangPunctuation = false) {
    const phrases = text.match(/[^，]+，?/g) || [text];
    if (phrases.length === 1 && !hangPunctuation) return esc(text);
    const gap = hangPunctuation ? '<span class="ax-phrase-gap" aria-hidden="true"></span>' : '';
    return phrases.map(part => {
      let body = esc(part);
      if (hangPunctuation) body = body.replace(/[，。]$/, '<span class="ax-hanging-mark">$&</span>');
      return `<span class="ax-heading-phrase">${body}</span>`;
    }).join(gap);
  }
  function hero(p, { visual = '', controls = '', hangPunctuation = true } = {}) {
    const titleLabel = hangPunctuation ? ` aria-label="${esc(p.title)}"` : '';
    const intro = p.introPhrases
      ? p.introPhrases.map(phrase => `<span class="ax-intro-phrase">${esc(phrase)}</span>`).join('')
      : esc(p.intro);
    return `<section class="ax-hero wrap ${visual ? 'ax-hero-split' : 'ax-hero-text'}"><div class="ax-hero-copy">
      ${p.eyebrow ? '<p class="ax-eyebrow">' + esc(p.eyebrow) + '</p>' : ''}
      ${p.status ? '<p class="ax-status">' + esc(p.status) + '</p>' : ''}
      <h1${titleLabel}>${headingPhrases(p.title, hangPunctuation)}</h1><p class="ax-lead">${intro}</p>${controls ? '<div class="ax-buttons">' + controls + '</div>' : ''}
      </div>${visual}</section>`;
  }
  function sectionHead(title, description = '') {
    return `<div class="ax-section-head"><h2>${esc(title)}</h2>${description ? '<p>' + esc(description) + '</p>' : ''}</div>`;
  }
  function featureList(features, numbered = false) {
    return `<ol class="ax-features">${features.map(([label, description, anchor],i) =>
      `<li${anchor ? ' id="' + esc(anchor) + '"' : ''}>${numbered ? '<span class="ax-step-num">' + String(i+1).padStart(2,'0') + '</span>' : ''}<div><h3>${esc(label)}</h3><p>${esc(description)}</p></div></li>`).join('')}</ol>`;
  }
  function workspaceSheet(report) {
    const metrics = report.metrics.map(([value, label]) =>
      `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`
    ).join('');
    const rows = report.scenes.map(([name, hit, total]) => {
      const percent = total > 0 ? Math.round(hit / total * 100) : 0;
      return `<tr><th scope="row">${esc(name)}</th>
        <td><span class="ws-track" aria-hidden="true"><i style="width:${percent}%"></i></span></td>
        <td>${hit}/${total}</td></tr>`;
    }).join('');
    return `<figure class="ws-sheet" aria-label="${esc(report.title)}示例">
        <figcaption class="ws-sheet-head"><span class="ui-logo" role="img" aria-label="AlensX"></span><span>${esc(report.title)}</span><code>${esc(report.asin)}</code></figcaption>
        <dl class="ws-metrics">${metrics}</dl>
        <div class="ws-scenes"><table aria-label="购买场景的提及记录">
          <thead><tr><th scope="col">购买场景</th><th scope="col" colspan="2">提及 / 提问</th></tr></thead>
          <tbody>${rows}</tbody></table>
          <p class="ws-finding">${esc(report.note)}</p>
        </div>
      </figure>`;
  }

  function workspace(p) {
    const assistant = p.assistant;
    const iconPaths = {
      layers: 'M12 3 21 8 12 13 3 8Z M3 12l9 5 9-5 M3 16l9 5 9-5',
      sort: 'M3 6h10 M3 12h7 M3 18h4 M18 5v13 m-3-3 3 3 3-3',
      history: 'M3 5v5h5 M3.4 10a8.8 8.8 0 1 1 .9 6.3 M12 7v5l3 2'
    };
    const cards = p.groupCards.map(({icon, title, description}) =>
      `<li><svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${iconPaths[icon]}"/></svg>
        <h3>${esc(title)}</h3><p>${esc(description)}</p></li>`
    ).join('');
    const dialogue = assistant.dialogue.map(([question, answer]) =>
      `<div><dt><small>卖家</small>${esc(question)}</dt><dd><small>AI 助手</small>${esc(answer)}</dd></div>`
    ).join('');
    return `<article class="ax-workspace">
      ${hero(p)}
      <div class="wrap ws-showcase"><figure class="ws-shot">
        <div class="ax-field"><img src="${image(p.preview.image)}" alt="${esc(p.preview.alt)}" loading="eager"></div>
        <figcaption>${esc(p.preview.caption)}</figcaption>
      </figure></div>
      <section class="wrap ax-section ws-group" id="grouping">
        ${sectionHead(p.heading, p.grouping)}
        <ul class="ax-features">${cards}</ul>
      </section>
      <section class="wrap ax-section ws-probe" id="probe">
        ${sectionHead(p.probe.title, p.probe.intro)}
        ${featureList(p.probe.items)}
      </section>
      <section class="wrap ax-section ws-assistant" id="assistant">
        <div><div class="ax-section-head"><h2>${headingPhrases(assistant.title)}</h2><p>${esc(assistant.intro)}</p></div>
          ${featureList(assistant.features)}</div>
        <figure class="ws-dialogue">
          <figcaption><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H9l-5 4z"/></svg>AI 助手<small>对话示例</small></figcaption>
          <dl>${dialogue}</dl><p class="ws-note">${esc(assistant.note)}</p>
        </figure>
      </section>
      <section class="wrap ax-section ws-access">
        ${sectionHead('授权、数据与边界')}${featureList(p.access)}
      </section>
      ${closingPanel(p.closing.title, p.closing.intro)}
    </article>`;
  }
  function plugin(p, path) {
    const shot = image('plugin-1.jpg');
    const preview = `<figure class="plg-preview">
      <div class="ax-field plg-field">
        <img src="${shot}" alt="亚马逊商品页左侧的 AlensX 面板：一键用 5 条买家问法整体跑一轮。" width="1400" height="797" fetchpriority="high">
      </div>
      <figcaption>插件面板 · 用一组买家问法跑一轮<a href="${shot}" target="_blank" rel="noopener" aria-label="在新标签页放大插件截图">查看大图 ${arrow}</a></figcaption>
    </figure>`;
    const inspectSteps = `<a class="ax-text-link" href="${esc(url(path, 'installation'))}">查看安装步骤 <span aria-hidden="true">↓</span></a>`;
    const details = p.features.map(([title, description]) =>
      `<div><dt>${esc(title)}</dt><dd>${esc(description)}</dd></div>`
    ).join('');
    return `<article class="ax-plugin">
      ${hero(p)}
      <div class="wrap plg-showcase">${preview}</div>
      <section class="ax-section wrap plg-features">
        <div class="ax-section-head"><h2>${headingPhrases(p.heading)}</h2><p>${esc(p.featureIntro)}</p>${inspectSteps}</div>
        <dl>${details}</dl>
      </section>
      <section class="ax-section wrap plg-install" id="installation">
        ${sectionHead(p.installation.title, p.installation.intro)}
        ${featureList(p.installation.steps, true)}
        <div class="ax-buttons">${login('获取插件')}</div>
      </section>
      ${closingPanel(p.closing.title, p.closing.intro)}
    </article>`;
  }
  function mcp(p) {
    const facts = p.facts.map(([label, value]) =>
      `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`
    ).join('');
    return `<article class="ax-mcp">
      ${hero({ eyebrow: p.eyebrow, title: p.title, intro: p.intro })}
      <div class="wrap mcp-showcase"><div class="ax-field mcp-field">
        <figure class="mcp-panel">
          <figcaption><strong>${esc(p.label)}</strong><span class="ui-logo" role="img" aria-label="AlensX"></span></figcaption>
          <dl>${facts}</dl>
        </figure>
      </div></div>
      <section class="wrap ax-section mcp-rationale">${sectionHead(p.heading, p.rationale)}</section>
      ${closingPanel(p.closing.title, p.closing.intro)}
    </article>`;
  }
  function editorialAction([label, destination], primary = false) {
    if (destination === data.login) return login(label);
    return button(destination, label, primary);
  }
  function definitions(items) {
    return `<dl class="ed-definitions">${items.map(([term, value]) =>
      `<div><dt>${esc(term)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>`;
  }
  function metrics(items) {
    return `<dl class="ed-metrics">${items.map(([value, label]) =>
      `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>`;
  }
  function reportField(title) {
    const model = {...page('products/workspace').overview, title};
    return `<div class="ed-report"><div class="ax-field ws-report">${workspaceSheet(model)}</div></div>`;
  }
  function paragraphs(items = []) {
    return items.map(value => `<p class="ed-paragraph">${esc(value)}</p>`).join('');
  }
  function entryLink(item) {
    return `<a class="ed-entry" href="${url(item.route)}"><div class="ed-entry-title"><h3>${esc(item.title)}</h3>
      ${item.status ? `<small>${esc(item.status)}</small>` : ''}</div>
      <p>${esc(item.intro)}</p><span class="ed-entry-action">${esc(item.action)}${item.action.endsWith('→') ? '' : ' ' + arrow}</span></a>`;
  }
  function directory(s) {
    if (s.title) return `<div class="ed-index">${s.items.map(entryLink).join('')}</div>`;
    const groups = data.navigation.find(item => item.page === 'resources').groups;
    return groups.map(group => `<div class="ed-library"><h2>${esc(group.title)}</h2><div>
      ${s.items.filter(item => group.pages.includes(item.route)).map(entryLink).join('')}</div></div>`).join('');
  }
  function caseIndex(s) {
    const items = s.items.map(item => {
      const art = item.route.endsWith('/cooker') ? 'case-cooker.svg' : 'case-storage.svg';
      const cover = `<img src="${image(art)}" alt="${esc(item.category)}" loading="lazy">`;
      return `<a class="ed-case-link" href="${url(item.route)}"><div class="ed-case-cover">${cover}</div>
        <small>${esc(item.category)}</small><h3>${esc(item.title)}</h3><p>${esc(item.intro)}</p>
        <span class="ed-entry-action">${esc(item.action)} ${arrow}</span></a>`;
    });
    return `<div class="ed-pair">${items.join('')}</div>`;
  }
  function planCards(s) {
    const plans = s.items.map(plan => `<article class="ax-plan${plan.badge ? ' ed-featured-plan' : ''}">
      <div class="ed-plan-heading"><h3>${esc(plan.name)}</h3>${plan.badge ? `<small>${esc(plan.badge)}</small>` : ''}</div>
      <p>${esc(plan.note)}</p><div class="ax-price">${esc(plan.fee)}<span>${esc(plan.unit)}</span></div>
      <ul>${plan.items.map(value => `<li>${esc(value)}</li>`).join('')}</ul>${editorialAction(plan.action)}
    </article>`);
    return `<div class="ax-plans">${plans.join('')}</div><p class="ed-footnote">${esc(s.note)}</p>`;
  }
  function pricingTable(s) {
    const filters = s.columns.map((name,i) => `<button type="button" data-plan-select="${i}" aria-pressed="${i === 0}">${esc(name)}</button>`).join('');
    const headings = s.columns.map((name,i) => `<th scope="col" data-plan-col="${i}">${esc(name)}</th>`).join('');
    const groups = s.groups.map(group => `<tbody><tr class="ax-plan-group"><th scope="rowgroup" colspan="${s.columns.length+1}">${esc(group.title)}</th></tr>
      ${group.rows.map(([name,...values]) => `<tr><th scope="row">${esc(name)}</th>${values.map((value,i) => `<td data-plan-col="${i}">${esc(value)}</td>`).join('')}</tr>`).join('')}</tbody>`);
    return `<div class="ax-comparison" data-selected-plan="0"><div class="ax-filters ax-plan-filter" role="group" aria-label="查看套餐权益">${filters}</div>
      <table class="ax-plan-table"><caption class="sr-only">${esc(s.title)}</caption><thead><tr><th scope="col">权益</th>${headings}</tr></thead>${groups.join('')}</table></div>`;
  }
  const layouts = {
    directory,
    definitions: s => definitions(s.items),
    terms: s => definitions(s.items),
    caseStory: s => definitions(s.items),
    steps: s => `<ol class="ed-steps" role="list">${s.items.map(([name,value],i) => `<li><span class="ed-step-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><h3>${esc(name)}</h3><p>${esc(value)}</p></li>`).join('')}</ol>`,
    notes: s => `<div class="ed-notes">${s.items.map(([name,value]) => `<div><h3>${esc(name)}</h3><p>${esc(value)}</p></div>`).join('')}</div>`,
    scope: s => `<div class="ed-pair ed-scope">${s.items.map(([name,items]) => `<div><h3>${esc(name)}</h3><ul>${items.map(value => `<li>${esc(value)}</li>`).join('')}</ul></div>`).join('')}</div>`,
    faq: s => `<div class="ax-faqs">${s.items.map(([q,a]) => `<details><summary>${esc(q)}<i aria-hidden="true"></i></summary><p>${esc(a)}</p></details>`).join('')}</div>`,
    reading: s => paragraphs(s.paragraphs),
    closing: () => '',
    report: s => reportField(s.report),
    conversionPreview: s => `<div class="ax-field ed-field"><figure class="ed-proof"><figcaption>${esc(s.caption)}</figcaption>${definitions(s.items)}</figure></div>`,
    sample: s => `<div class="ax-field ed-field"><figure class="ed-proof"><figcaption>${esc(s.caption)}</figcaption>${metrics(s.metrics)}</figure></div>`,
    reportAside: s => reportField(s.report),
    comparison: s => {
      const hasRowHead = s.items.some(row => row.length > s.columns.length);
      const head = '<tr>' + (hasRowHead ? '<th scope="col"></th>' : '') + s.columns.map(name => `<th scope="col">${esc(name)}</th>`).join('') + '</tr>';
      const rows = s.items.map(row => hasRowHead
        ? `<tr><th scope="row">${esc(row[0])}</th>${row.slice(1).map(v => `<td>${esc(v)}</td>`).join('')}</tr>`
        : `<tr>${row.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('');
      return `<table class="ed-shift"><thead>${head}</thead><tbody>${rows}</tbody></table>`;
    },
    caseIndex,
    categoryPhoto: s => `<figure class="ed-category-photo"><img src="${image(s.photo || 'case-cooker.svg')}" alt="${esc(s.alt)}"></figure>`,
    lab: s => `<div class="ed-lab"><figure><img src="${media('lab-team.jpg')}" alt="实验室研究团队"></figure>
      <div>${sectionHead(s.title,s.intro)}${paragraphs(s.paragraphs)}<div class="ed-universities">
      ${[['cityu','香港城市大学'],['columbia','哥伦比亚大学'],['tsinghua','清华大学']].map(([file,name]) => `<img loading="lazy" src="${image('uni-'+file+'.png')}" alt="${name}">`).join('')}</div></div></div>${metrics(s.metrics)}`,
    faculty: s => `<div class="ed-faculty">${s.people.map(person => `<article><img src="${media('prof/' + person.image)}" alt="${esc(person.name)}" loading="lazy">
      <div><small>${esc(person.title)}</small><h3>${esc(person.name)}</h3><p>${esc(person.note)}</p></div></article>`).join('')}</div>`,
    organisations: s => `<div class="ed-orgs">${s.items.map(([role,name,detail],i) => `<article>
      <div class="ed-org-mark">${i===2 ? '<span class="wordmark" aria-label="AlensX"></span>' : `<img src="${i===0 ? image('aift.svg') : media('tolo.svg')}" alt="${esc(name)}">`}</div>
      <small>${esc(role)}</small><h3>${esc(name)}</h3><p>${esc(detail)}</p></article>`).join('')}</div><p class="ed-footnote">${esc(s.note)}</p>`,
    paths: s => `<div class="ed-pair ed-paths">${s.items.map(item => entryLink(item)).join('')}</div>`,
    plans: planCards,
    pricingTable,
    contact: s => {
      const [label,destination] = s.action;
      const [before,after] = s.note.split(label);
      return `<div class="ed-pair ed-contact">${s.items.map(item => `<article><h2>${esc(item.title)}</h2><p>${esc(item.intro)}</p>
        <a class="ax-text-link" href="${esc(item.action[1])}">${esc(item.action[0])} ${arrow}</a></article>`).join('')}</div>
        <p class="ed-footnote">${esc(before)}${link(destination,label)}${esc(after)}</p>`;
    }
  };
  function editorial(p,path) {
    const sections = window.AlensEditorial[path];
    const product = path.startsWith('products/');
    const primary = ['products','resources','about','pricing'].includes(path);
    const blocks = sections.map(s => {
      const id = s.id ? ` id="${esc(s.id)}"` : '';
      const heading = s.title && s.layout !== 'lab' ? sectionHead(s.title,s.intro) : '';
      const actions = s.actions ? `<div class="ax-buttons">${s.actions.map((action,i) => editorialAction(action,i===0)).join('')}</div>` : '';
      if (s.layout === 'closing') {
        return closingPanel(s.title, s.intro);
      }
      if (s.layout === 'reportAside') {
        return `<section class="wrap ed-block ed-aside"><div>${heading}${paragraphs(s.paragraphs)}${actions}</div>${layouts.reportAside(s)}</section>`;
      }
      return `<section class="wrap ed-block ed-${s.layout}-section"${id}><div class="ed-inner">${heading}${layouts[s.layout](s)}${actions}</div></section>`;
    }).join('');
    const type = product ? 'ed-product' : primary ? 'ed-primary' : 'ed-reader';
    return `<article class="ed-page ${type}" data-route="${esc(path)}">${hero(p, { hangPunctuation: !primary })}${blocks}</article>`;
  }

  const templates = {workspace,plugin,mcp,editorial};
  function scrollToSection(id) {
    const target = document.getElementById(id);
    if (target) window.AlensScroll.jumpTo(target);
  }
  function rememberOption(key,value,defaultValue) {
    const query = new URLSearchParams(location.hash.split('?')[1]);
    if (value === defaultValue) query.delete(key);
    else query.set(key,value);
    const target = new URL(location.href);
    target.hash = '/' + activePath + (query.size ? '?' + query.toString() : '');
    history.replaceState(history.state,'',target);
  }
  function render() {
    const [raw,params=''] = location.hash.slice(1).split('?');
    const path = raw.replace(/^\/+|\/+$/g,'') || 'products';
    const options = new URLSearchParams(params);
    const section = options.get('section');
    const entry = Object.hasOwn(data.pages,path) && data.pages[path];
    if (entry?.redirect) {
      history.replaceState(history.state,'',url(entry.redirect,entry.section));
      return render();
    }
    const changed = path !== activePath;
    if (changed) {
      const first = activePath === undefined;
      const p = entry;
      activePath = path;
      setPage(path);
      document.title = (p ? p.label : '页面不存在') + '｜AlensX';
      document.querySelector('meta[name="description"]').content = p ? p.intro : '查找 AlensX 产品和资源。';
      main.innerHTML = p ? templates[p.kind](p,path) :
        '<div class="wrap ax-hero ax-hero-text"><div class="ax-hero-copy"><h1>页面不存在</h1><p class="ax-lead">从产品概览或资源中心继续浏览。</p><div class="ax-buttons">' + button('products','产品概览',true) + button('resources','资源中心') + '</div></div></div>';
      if (!first) main.focus({preventScroll:true});
    }
    if (path === 'pricing') selectPlan(options.get('plan'));
    if (section) scrollToSection(section);
    else if (changed) window.AlensScroll.jumpTo(0);
  }
  function selectPlan(value) {
    const table = main.querySelector('[data-selected-plan]');
    if (!table) return;
    const buttons = [...table.querySelectorAll('[data-plan-select]')];
    const selected = buttons.find(btn => btn.dataset.planSelect === value) || buttons[0];
    table.dataset.selectedPlan = selected.dataset.planSelect;
    for (const btn of buttons) btn.setAttribute('aria-pressed',String(btn === selected));
    for (const cell of table.querySelectorAll('[data-plan-col]')) cell.toggleAttribute('data-highlight',cell.dataset.planCol === selected.dataset.planSelect);
    for (const head of table.querySelectorAll('[scope="rowgroup"]')) head.colSpan = matchMedia('(max-width:700px)').matches ? 2 : buttons.length+1;
  }
  matchMedia('(max-width:700px)').addEventListener('change',() => {
    if (activePath === 'pricing') selectPlan(main.querySelector('[data-selected-plan]').dataset.selectedPlan);
  });
  document.querySelector('.skip').addEventListener('click', event => {
    event.preventDefault();
    main.focus({preventScroll:true});
    window.AlensScroll.jumpTo(main);
  });
  main.addEventListener('click', event => {
    const button = event.target.closest('button, a');
    if (!button) return;
    if (button.hasAttribute('data-plan-select')) {
      selectPlan(button.dataset.planSelect);
      rememberOption('plan',button.dataset.planSelect,'0');
    }
    if (button.tagName === 'A' && button.href === location.href) {
      const section = new URLSearchParams(location.hash.split('?')[1]).get('section');
      if (section) scrollToSection(section);
    }
  });
  window.addEventListener('hashchange',render);
  render();
})();
