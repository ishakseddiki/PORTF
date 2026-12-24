/*
 * One case study per page (project.html?id=<id>), using the original
 * case-study layout and styles, with the project film at the top, the
 * software recording and the data visuals.
 */
(() => {
  'use strict';

  const projects = window.SITE.projects;
  const main = document.querySelector('#project');
  // A stand-alone page (co2-battery/) shows one project only, with no way into the portfolio.
  const solo = (window.SITE.config && window.SITE.config.standalone) || '';
  const id = solo || new URLSearchParams(location.search).get('id');
  const index = projects.findIndex(p => p.id === id);

  if (index < 0) {
    main.innerHTML = `<article class="case-page case-missing">
      <span class="kicker">Case study</span>
      <h1>This case study could not be found.</h1>
      <a class="button button-primary" href="index.html#work">Back to all projects</a>
    </article>`;
    return;
  }

  const p = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  if (!solo) {
    document.title = `${p.title} — Ishak Seddiki`;
    document.querySelector('meta[name="description"]').setAttribute('content', p.subtitle);
  }

  // "Back to projects" returns to the home page gallery as it was left (folder, row positions and
  // page position, saved by app.js when the project was opened); without a saved view it goes to #work.
  const RETURN_KEY = window.SITE.storageKey;
  let hasSavedView = false;
  try { hasSavedView = !!sessionStorage.getItem(RETURN_KEY); } catch { hasSavedView = false; }
  const backHref = hasSavedView ? 'index.html' : 'index.html#work';
  const backLink = cls => solo ? '' : `<a class="${cls}" href="${backHref}" data-back-to-projects><span aria-hidden="true">←</span> Back to projects</a>`;

  const list = items => (items && items.length ? `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>` : '');
  const detailBlock = (title, items) => (items && items.length
    ? `<section class="detail-block"><h3>${title}</h3>${list(items)}</section>` : '');

  const film = p.trailer
    ? `<video class="case-film" autoplay muted loop playsinline controls preload="metadata" poster="${p.trailerPoster || p.image}">
      <source src="${p.trailer}" type="video/mp4">Your browser does not support the video element.</video>`
    : `<img src="${p.caseImage || p.image}" alt="${p.title}">`;

  const recording = p.video ? `
      <section class="case-recording">
        <h3>The model running in ${p.tools[0]}</h3>
        <video${p.videoFit === 'contain' ? ' class="is-contain"' : ''} controls playsinline preload="none" poster="${p.poster || p.image}">
          <source src="${p.video}" type="video/mp4">Your browser does not support the video element.
        </video>
      </section>` : '';

  // Plain-language definitions of the technical terms used on the page.
  const glossary = p.glossary && p.glossary.length ? `
        <section class="key-terms">
          <h3>Key terms in plain words</h3>
          <dl>${p.glossary.map(([term, meaning]) => `<div><dt>${term}</dt><dd>${meaning}</dd></div>`).join('')}</dl>
        </section>` : '';

  // Graphs sit two by two; diagrams and any graph left without a partner use the full width.
  function layoutVisuals(list) {
    const full = v => ['flow', 'figure', 'scatter'].includes(v.type);
    let html = '';
    for (let i = 0; i < list.length; i++) {
      const next = list[i + 1];
      if (!full(list[i]) && next && !full(next)) {
        html += window.ProjectCharts.render(list[i]) + window.ProjectCharts.render(next);
        i++;
      } else html += `<div class="visual-wide">${window.ProjectCharts.render(list[i])}</div>`;
    }
    return html;
  }

  const visuals = p.visuals && p.visuals.length ? `
      <div class="deep-dive-head">
        <h3>Results in graphs</h3>
      </div>
      <div class="case-visuals">${layoutVisuals(p.visuals)}</div>` : '';

  const pager = solo ? '' : `
    <nav class="case-pager" aria-label="More case studies">
      <a href="project.html?id=${prev.id}"><span class="kicker">Previous</span><strong>${prev.title}</strong></a>
      <a href="project.html?id=${next.id}"><span class="kicker">Next</span><strong>${next.title}</strong></a>
    </nav>
    <div class="case-return">${backLink('case-back case-back--end')}</div>`;

  main.addEventListener('click', event => {
    if (!event.target.closest('[data-back-to-projects]')) return;
    try { sessionStorage.setItem(`${RETURN_KEY}:return`, '1'); } catch { /* the link still works */ }
  });

  // A project with its own case-study module (cases/<name>/) gets a dedicated page;
  // the back link and pager stay the same. If the module cannot load, the standard page is used.
  if (p.caseModule) {
    const base = `cases/${p.caseModule}/`;
    // The deploy replaces __BUILD__ with the commit id, so browsers fetch fresh case files after each publish.
    const version = '__BUILD__';
    const url = file => window.SITE.asset(base + file) + (version.startsWith('__') ? '' : `?v=${version}`);
    const load = file => new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = url(file);
      s.onload = resolve; s.onerror = reject;
      document.head.append(s);
    });
    const css = document.createElement('link');
    css.rel = 'stylesheet'; css.href = url('case.css');
    document.head.append(css);
    main.innerHTML = `${backLink('case-back')}<p class="case-loading">Loading case study…</p>`;
    load('data.js').then(() => load('charts.js')).then(() => load('case.js')).then(() => {
      const mod = window.CaseModules[p.caseModule];
      main.innerHTML = `${backLink('case-back')}${mod.render({ asset: window.SITE.asset, project: p, film })}${pager}`;
      mod.init(main.querySelector('.cx'));
      animatePage();
      if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
    }).catch(renderStandard);
    return;
  }
  renderStandard();

  function renderStandard() {
  main.innerHTML = `
    ${backLink('case-back')}
    <article class="case-page">
      <div class="dialog-media">${film}</div>
      <div class="dialog-body">
        <div class="dialog-head">
          <div>
            <h1 id="caseTitle">${p.title}</h1>
          </div>
        </div>

        <div class="metric-grid${p.story ? ' metric-grid--boxes' : ''}">
          ${p.metrics.map(([value, label]) => `<div class="metric"><strong>${value}</strong><span>${label}</span></div>`).join('')}
        </div>

        ${p.story ? `
        <ol class="case-story">${p.story.map((step, i) => `
          <li><span class="case-story-n" aria-hidden="true">${i + 1}</span><span class="case-story-label">${step.label}</span><h3>${step.title}</h3><p>${step.text}</p></li>`).join('')}
        </ol>
        ${p.links?.length ? `<div class="project-links">${p.links.map(link => `<a href="${link.url}" target="_blank" rel="noopener">${link.label} <span aria-hidden="true">↗</span></a>`).join('')}</div>` : ''}
        ${p.caseImage ? `<figure class="case-figure">
          <img src="${p.caseImage}" alt="${p.caseImageAlt || p.title}" loading="lazy" />
          ${p.caseImageCaption ? `<figcaption>${p.caseImageCaption}</figcaption>` : ''}
        </figure>` : ''}

        ` : `
        <section class="case-overview">
          <p>${p.overview}</p>
          ${p.links?.length ? `<div class="project-links">${p.links.map(link => `<a href="${link.url}" target="_blank" rel="noopener">${link.label} <span aria-hidden="true">↗</span></a>`).join('')}</div>` : ''}
        </section>

        ${p.caseImage ? `<figure class="case-figure">
          <img src="${p.caseImage}" alt="${p.caseImageAlt || p.title}" loading="lazy" />
          ${p.caseImageCaption ? `<figcaption>${p.caseImageCaption}</figcaption>` : ''}
        </figure>` : ''}

        <div class="case-sections">
          <section><h3>The problem</h3><p>${p.challenge}</p></section>
          <section><h3>My approach</h3><p>${p.build}</p></section>
          <section><h3>The result</h3><p>${p.outcome}</p></section>
        </div>

        `}

        ${glossary}

        ${visuals}

        <div class="deep-dive-head">
          <h3>Technical details</h3>
        </div>

        <div class="case-detail-grid">
          ${detailBlock('Methodology &amp; workflow', p.methodology)}
          ${detailBlock('Engineering configuration', p.engineering)}
          ${detailBlock('Key results &amp; insights', p.results)}
          ${detailBlock('Software &amp; deliverables', p.tools)}
        </div>

        ${recording}

        ${p.future ? `<section class="future-block"><h3>What comes next</h3><p>${p.future}</p></section>` : ''}
        ${p.note ? `<div class="case-note"><strong>Limits of this work</strong><span>${p.note}</span></div>` : ''}
      </div>
    </article>

    ${pager}`;

  window.ProjectCharts.animate(main);
  animatePage();
  }

  // ---- motion (GSAP ScrollTrigger; the page is complete without it) -------------
  function animatePage() {
  const gsap = window.gsap;
  if (!gsap || !window.ScrollTrigger || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.registerPlugin(window.ScrollTrigger);

  gsap.from('.case-page, .cx', { opacity: 0, y: 40, duration: 0.9, ease: 'power3.out' });
  gsap.from('.dialog-head > div > *, .cx-hero > h1', { opacity: 0, y: 22, duration: 0.8, ease: 'power3.out', stagger: 0.07, delay: 0.2 });

  // count the metrics up, keeping their own formatting
  main.querySelectorAll('.metric strong').forEach(el => {
    const match = el.textContent.match(/^([≈~]?)(\d[\d,]*\.?\d*)(.*)$/);
    if (!match) return;
    const [, prefix, number, suffix] = match;
    const target = parseFloat(number.replace(/,/g, ''));
    const decimals = (number.split('.')[1] || '').length;
    const grouped = number.includes(',');
    const state = { v: 0 };
    gsap.to(state, {
      v: target, duration: 1.4, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      onUpdate: () => {
        const n = Number(state.v.toFixed(decimals));
        el.textContent = prefix + (grouped ? n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : n.toFixed(decimals)) + suffix;
      }
    });
  });

  [...main.querySelectorAll('.case-overview, .case-sections > section, .case-story > li, .key-terms, .deep-dive-head, .detail-block, .cx-head, .cx-h3, .cx-fig, .cx-panel, .cx-card, .cx-fact, .cx-note, .cx-table-wrap, .wf-step, .pfd-wrap, .case-recording, .future-block, .case-note, .case-pager a')].filter(el => !el.closest('.cx-raw')).forEach(el => {
    gsap.from(el, { opacity: 0, y: 28, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  }
})();
