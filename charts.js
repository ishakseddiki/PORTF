/*
 * Draws the project visuals described in data/projects.js and animates them
 * with GSAP ScrollTrigger when it is available. Without GSAP, or with reduced
 * motion, everything is simply shown in its final state.
 */
(() => {
  'use strict';

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = v => (Math.abs(v) >= 1000 ? v.toLocaleString('en-US') : String(v));

  const ARROW = '<svg class="flow-arrow" viewBox="0 0 32 16" aria-hidden="true"><path d="M0 8h29M22 2l7 6-7 6"/></svg>';

  function caption(v) {
    const title = v.title ? `<h3 class="visual-title">${esc(v.title)}</h3>` : '';
    const text = v.caption ? `<figcaption>${esc(v.caption)}</figcaption>` : '';
    return { title, text };
  }

  function bars(v) {
    const max = v.max || Math.max(...v.data.map(d => d[1])) * 1.08;
    const { title, text } = caption(v);
    const rows = v.data.map(([label, value, display]) => `
      <div class="bar-row">
        <span class="bar-label">${esc(label)}</span>
        <span class="bar-track"><span class="bar-fill" style="--w:${(value / max) * 100}%"></span></span>
        <span class="bar-value">${esc(display || fmt(value))}</span>
      </div>`).join('');
    return `<figure class="visual visual-bars">${title}
      ${v.unit ? `<p class="visual-unit">${esc(v.unit)}</p>` : ''}
      <div class="bar-list">${rows}</div>${text}</figure>`;
  }

  function grouped(v) {
    const { title, text } = caption(v);
    const maxes = v.series.map((_, s) => v.max || Math.max(...v.groups.map(g => g[1][s])) * 1.1);
    const legend = v.series.map((name, s) => `<span class="legend-item"><i class="swatch s${s}"></i>${esc(name)}</span>`).join('');
    const groups = v.groups.map(([label, values]) => {
      // perGroup: each group has its own unit, so bars are scaled within the group.
      const gmax = v.perGroup ? Math.max(...values) * 1.1 : null;
      return `
      <div class="group">
        <span class="group-label">${esc(label)}</span>
        ${values.map((value, s) => `
          <div class="bar-row bar-row--grouped">
            <span class="bar-label">${esc(v.series[s])}</span>
            <span class="bar-track"><span class="bar-fill s${s}" style="--w:${(value / (gmax || maxes[s])) * 100}%"></span></span>
            <span class="bar-value">${esc(v.decimals ? value.toFixed(v.decimals) : fmt(value))}</span>
          </div>`).join('')}
      </div>`;
    }).join('');
    return `<figure class="visual visual-grouped">${title}
      <div class="legend">${legend}</div>
      <div class="group-list">${groups}</div>${text}</figure>`;
  }

  function range(v) {
    const { title, text } = caption(v);
    const pos = x => ((x - v.min) / (v.max - v.min)) * 100;
    const ticks = [];
    for (let t = v.min; t <= v.max; t += 5) ticks.push(`<span class="range-tick" style="left:${pos(t)}%">${t}${esc(v.unit || '')}</span>`);
    return `<figure class="visual visual-range">${title}
      <div class="range">
        <div class="range-axis">
          <span class="range-band" style="left:${pos(v.band[0])}%;width:${pos(v.band[1]) - pos(v.band[0])}%"></span>
          <span class="range-marker" style="left:${pos(v.marker)}%"></span>
        </div>
        <div class="range-ticks">${ticks.join('')}</div>
      </div>
      <div class="legend">
        <span class="legend-item"><i class="swatch band"></i>${esc(v.bandLabel)}</span>
        <span class="legend-item"><i class="swatch marker"></i>${esc(v.markerLabel)}</span>
      </div>${text}</figure>`;
  }

  function flow(v) {
    const { title, text } = caption(v);
    const cols = v.columns.map(col => `
      <div class="flow-col">${col.map(node => `<span class="flow-node">${esc(node)}</span>`).join('')}</div>`).join(ARROW);
    const loop = v.loop ? `<div class="flow-loop"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5"/></svg><span>${esc(v.loop)}</span></div>` : '';
    return `<figure class="visual visual-flow">${title}<div class="flow">${cols}</div>${loop}${text}</figure>`;
  }

  function equations(v) {
    const rows = v.items.map(([eq, note]) => `<div class="eq-row"><span class="eq">${esc(eq)}</span><span class="eq-note">${esc(note)}</span></div>`).join('');
    return `<figure class="visual visual-equations"><h3 class="visual-title">${esc(v.title)}</h3><div class="eq-list">${rows}</div></figure>`;
  }

  function table(v) {
    const rows = v.rows.map(([a, b]) => `<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td></tr>`).join('');
    return `<figure class="visual visual-table"><h3 class="visual-title">${esc(v.title)}</h3><table>${rows}</table></figure>`;
  }

  // Objective-space scatter with a non-dominated (Pareto) front.
  function scatter(v) {
    const { title, text } = caption(v);
    // phones get a narrower drawing, so the labels keep their real size
    const phone = window.matchMedia('(max-width: 640px)').matches;
    const W = phone ? 340 : 640, H = phone ? 340 : 400, L = phone ? 62 : 58, R = 18, T = 18, B = 52;
    const sx = x => L + ((x - v.x.min) / (v.x.max - v.x.min)) * (W - L - R);
    const sy = y => H - B - ((y - v.y.min) / (v.y.max - v.y.min)) * (H - T - B);
    const grid = [];
    for (let x = v.x.min; x <= v.x.max + 1e-9; x += v.x.step) {
      grid.push(`<line class="sc-grid" x1="${sx(x)}" x2="${sx(x)}" y1="${T}" y2="${H - B}"/><text class="sc-tick" x="${sx(x)}" y="${H - B + 20}" text-anchor="middle">${fmt(x)}</text>`);
    }
    for (let y = v.y.min; y <= v.y.max + 1e-9; y += v.y.step) {
      grid.push(`<line class="sc-grid" x1="${L}" x2="${W - R}" y1="${sy(y)}" y2="${sy(y)}"/><text class="sc-tick" x="${L - 10}" y="${sy(y) + 4}" text-anchor="end">${fmt(y)}</text>`);
    }
    const shape = (kind, x, y) => kind === 'diamond'
      ? `<path class="sc-pt sc-pt--diamond" d="M${x} ${y - 7}L${x + 7} ${y}L${x} ${y + 7}L${x - 7} ${y}Z"/>`
      : `<circle class="sc-pt sc-pt--circle" cx="${x}" cy="${y}" r="6"/>`;
    const pts = v.series.map(s => s.points.map(([x, y]) => shape(s.shape, sx(x), sy(y))).join('')).join('');
    const front = v.front ? `<polyline class="sc-front" pathLength="1" points="${v.front.map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ')}"/>` : '';
    const marks = (v.marks || []).map(m => {
      const x = sx(m.at[0]), y = sy(m.at[1]), left = m.side === 'left';
      return `<g class="sc-mark"><circle cx="${x}" cy="${y}" r="13"/><text x="${x + (left ? -20 : 20)}" y="${y + 4}" text-anchor="${left ? 'end' : 'start'}">${phone ? esc(m.label).split(' ').map((w, i) => `<tspan x="${x + (left ? -20 : 20)}"${i ? ' dy="17"' : ''}>${w}</tspan>`).join('') : esc(m.label)}</text></g>`;
    }).join('');
    const legend = v.series.map(s => `<span class="legend-item"><i class="swatch sc-${esc(s.shape)}"></i>${esc(s.name)}</span>`).join('')
      + (v.front ? `<span class="legend-item"><i class="swatch sc-line"></i>${esc(v.frontLabel || 'Pareto front')}</span>` : '');
    return `<figure class="visual visual-scatter">${title}
      <div class="legend">${legend}</div>
      <svg class="sc" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(v.title || 'Scatter chart')}">
        ${grid.join('')}
        <line class="sc-axis" x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}"/><line class="sc-axis" x1="${L}" x2="${L}" y1="${T}" y2="${H - B}"/>
        ${front}${pts}${marks}
        <text class="sc-label" x="${(L + W - R) / 2}" y="${H - 8}" text-anchor="middle">${esc(v.x.label)}</text>
        <text class="sc-label sc-label--y" transform="translate(16 ${(T + H - B) / 2}) rotate(-90)" text-anchor="middle">${esc(v.y.label)}</text>
      </svg>${text}</figure>`;
  }

  function figure(v) {
    return `<figure class="visual visual-figure"><img src="${esc(v.src)}" alt="${esc(v.alt || '')}" loading="lazy" />${v.caption ? `<figcaption>${esc(v.caption)}</figcaption>` : ''}</figure>`;
  }

  const renderers = { bars, grouped, range, flow, equations, table, figure, scatter };

  function render(visual) {
    const fn = renderers[visual.type];
    return fn ? fn(visual) : '';
  }

  function animate(root) {
    const gsap = window.gsap;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!gsap || !window.ScrollTrigger || reduce) return;
    gsap.registerPlugin(window.ScrollTrigger);

    root.querySelectorAll('.visual').forEach(fig => {
      const trigger = { trigger: fig, start: 'top 82%', once: true };
      const fills = fig.querySelectorAll('.bar-fill');
      if (fills.length) {
        gsap.from(fills, { scaleX: 0, transformOrigin: 'left center', duration: 1.1, ease: 'power3.out', stagger: 0.08, scrollTrigger: trigger });
      }
      const nodes = fig.querySelectorAll('.flow-node, .flow-arrow, .flow-loop');
      if (nodes.length) {
        gsap.from(nodes, { opacity: 0, y: 14, duration: 0.6, ease: 'power2.out', stagger: 0.06, scrollTrigger: trigger });
      }
      const band = fig.querySelector('.range-band');
      if (band) {
        gsap.from(band, { scaleX: 0, transformOrigin: 'left center', duration: 1, ease: 'power3.out', scrollTrigger: trigger });
        gsap.from(fig.querySelector('.range-marker'), { left: '0%', duration: 1.4, ease: 'power3.out', scrollTrigger: trigger });
      }
      const frontLine = fig.querySelector('.sc-front');
      if (frontLine) {
        gsap.from(fig.querySelectorAll('.sc-pt'), { opacity: 0, scale: 0.4, transformOrigin: 'center', duration: 0.5, ease: 'back.out(2)', stagger: 0.05, scrollTrigger: trigger });
        gsap.fromTo(frontLine, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, delay: 0.5, ease: 'power2.inOut', scrollTrigger: trigger });
        gsap.from(fig.querySelectorAll('.sc-mark'), { opacity: 0, duration: 0.6, delay: 1.6, scrollTrigger: trigger });
      }
      const eqs = fig.querySelectorAll('.eq-row, tr');
      if (eqs.length) {
        gsap.from(eqs, { opacity: 0, x: -12, duration: 0.55, ease: 'power2.out', stagger: 0.07, scrollTrigger: trigger });
      }
    });
  }

  window.ProjectCharts = { render, animate };
})();
