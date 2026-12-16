/*
 * Small SVG chart engine for the CO₂ Battery case study (no library needed).
 * Line, grouped-bar and donut charts with hover tooltips, legends, raw-data
 * tables, SVG/PNG export and fullscreen. Charts redraw at their real width,
 * so text stays readable on phones.
 *
 * Only the points that are passed in are drawn as markers; straight segments
 * between them are visual joins, never extra data.
 */
(() => {
  'use strict';

  const FONT = 'Inter, ui-sans-serif, -apple-system, "Segoe UI", sans-serif';
  const INK = '#142B45', MUTED = '#4C6279', GRID = 'rgba(50,80,120,.14)', AXIS = 'rgba(50,80,120,.45)';
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const fmt = (v, d) => (d == null ? String(v) : Number(v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }));

  function niceTicks(min, max, count = 5) {
    const span = max - min || 1;
    const step0 = span / count;
    const mag = Math.pow(10, Math.floor(Math.log10(step0)));
    const norm = step0 / mag;
    const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * mag;
    const start = Math.floor(min / step) * step;
    const end = Math.ceil(max / step) * step;
    const ticks = [];
    for (let v = start; v <= end + step / 2; v += step) ticks.push(Number(v.toFixed(10)));
    return ticks;
  }
  const decimalsOf = step => Math.max(0, -Math.floor(Math.log10(step) + 1e-9));

  function text(x, y, s, o = {}) {
    return `<text x="${x}" y="${y}" fill="${o.fill || MUTED}" font-family='${FONT}' font-size="${o.size || 12}"${o.weight ? ` font-weight="${o.weight}"` : ''} text-anchor="${o.anchor || 'start'}"${o.rotate ? ` transform="rotate(${o.rotate} ${x} ${y})"` : ''}${o.baseline ? ` dominant-baseline="${o.baseline}"` : ''}>${esc(s)}</text>`;
  }

  // ---------- line / step / area ------------------------------------------------------------
  function lineSVG(spec, W) {
    const small = W < 520;
    const H = Math.round(Math.max(260, Math.min(420, W * (spec.ratio || 0.56))));
    const m = { t: 18, r: small ? 14 : 24, b: small ? 54 : 58, l: small ? 52 : 66 };
    const iw = W - m.l - m.r, ih = H - m.t - m.b;
    const cats = spec.x.cats;
    const all = spec.series.flatMap(s => s.data);
    const xs = cats ? [0, cats.length - 1] : all.map(d => d[0]);
    const xmin = spec.x.min ?? Math.min(...xs), xmax = spec.x.max ?? Math.max(...xs);
    const ys = all.map(d => d[1]).concat((spec.refY || []).map(r => r.v));
    const yt = niceTicks(spec.y.min ?? Math.min(0, ...ys), spec.y.max ?? Math.max(...ys), small ? 4 : 5);
    const ymin = spec.y.min ?? yt[0], ymax = spec.y.max ?? yt[yt.length - 1];
    const pad = cats ? 0.5 : 0;
    const X = v => m.l + ((v - xmin + pad) / (xmax - xmin + 2 * pad || 1)) * iw;
    const Y = v => m.t + ih - ((v - ymin) / (ymax - ymin || 1)) * ih;
    const yd = spec.y.decimals ?? decimalsOf(yt[1] - yt[0]);
    let g = '';
    yt.filter(v => v >= ymin && v <= ymax).forEach(v => {
      g += `<line x1="${m.l}" x2="${m.l + iw}" y1="${Y(v)}" y2="${Y(v)}" stroke="${GRID}"/>`;
      g += text(m.l - 8, Y(v) + 4, fmt(v, yd), { anchor: 'end', size: small ? 11 : 12 });
    });
    if (cats) {
      cats.forEach((c, i) => {
        const lines = String(c).split('\n');
        lines.forEach((ln, k) => { g += text(X(i), m.t + ih + 18 + k * 13, ln, { anchor: 'middle', size: small ? 10 : 11.5 }); });
      });
    } else {
      const xt = spec.x.ticks || niceTicks(xmin, xmax, small ? 5 : 8);
      const xd = spec.x.decimals ?? decimalsOf((xt[1] - xt[0]) || 1);
      xt.filter(v => v >= xmin && v <= xmax).forEach(v => {
        g += `<line x1="${X(v)}" x2="${X(v)}" y1="${m.t + ih}" y2="${m.t + ih + 5}" stroke="${AXIS}"/>`;
        g += text(X(v), m.t + ih + 19, fmt(v, xd), { anchor: 'middle', size: small ? 11 : 12 });
      });
    }
    g += `<line x1="${m.l}" x2="${m.l + iw}" y1="${m.t + ih}" y2="${m.t + ih}" stroke="${AXIS}"/>`;
    if (ymin < 0 && ymax > 0) g += `<line x1="${m.l}" x2="${m.l + iw}" y1="${Y(0)}" y2="${Y(0)}" stroke="${AXIS}"/>`;
    g += text(m.l + iw / 2, H - 10, spec.x.label, { anchor: 'middle', size: small ? 11.5 : 12.5, fill: INK, weight: 600 });
    g += text(15, m.t + ih / 2, spec.y.label, { anchor: 'middle', size: small ? 11.5 : 12.5, fill: INK, weight: 600, rotate: -90 });

    (spec.bands || []).forEach(b => {
      g += `<rect x="${X(b.x0)}" y="${m.t}" width="${X(b.x1) - X(b.x0)}" height="${ih}" fill="${b.color}" opacity=".08"/>`;
      const bl = small ? (b.short ?? b.label) : b.label;
      if (bl) g += text(X(b.x0) + 8, m.t + 16, bl, { size: 11, fill: b.color, weight: 650 });
    });
    (spec.refY || []).forEach(r => {
      g += `<line x1="${m.l}" x2="${m.l + iw}" y1="${Y(r.v)}" y2="${Y(r.v)}" stroke="${r.color || '#B4232A'}" stroke-dasharray="6 5" stroke-width="1.5"/>`;
      g += text(m.l + iw - 6, Y(r.v) - 7, r.label, { anchor: 'end', size: 11, fill: r.color || '#B4232A', weight: 650 });
    });

    const points = [];
    spec.series.forEach((s, si) => {
      const pts = s.data.map(d => [X(d[0]), Y(d[1]), d]);
      let path = '';
      pts.forEach(([x, y], i) => {
        if (i === 0) path += `M${x},${y}`;
        else if (s.step) path += `H${x}V${y}`;
        else path += `L${x},${y}`;
      });
      if (s.stepEnd != null) path += `H${X(s.stepEnd)}`;
      if (s.area) {
        const base = Y(Math.max(ymin, 0));
        const lastX = s.stepEnd != null ? X(s.stepEnd) : pts[pts.length - 1][0];
        g += `<path d="${path}V${base}H${pts[0][0]}Z" fill="${s.color}" opacity=".14"/>`;
        if (lastX) { /* closed above */ }
      }
      g += `<path d="${path}" fill="none" stroke="${s.color}" stroke-width="${s.width || 2.4}"${s.dash ? ` stroke-dasharray="${s.dash}"` : ''} stroke-linejoin="round" stroke-linecap="round"/>`;
      if (s.markers !== false) {
        pts.forEach(([x, y]) => {
          g += s.hollow
            ? `<circle cx="${x}" cy="${y}" r="4.2" fill="#fff" stroke="${s.color}" stroke-width="2"/>`
            : `<circle cx="${x}" cy="${y}" r="4" fill="${s.color}" stroke="#fff" stroke-width="1.5"/>`;
        });
      }
      if (s.labels) {
        pts.forEach(([x, y, d]) => { g += text(x, y - 11, d[2] ?? fmt(d[1], spec.y.decimals), { anchor: 'middle', size: 11, fill: s.color, weight: 650 }); });
      }
      pts.forEach(([x, y, d]) => points.push({ x, y, si, d }));
    });
    (spec.notes || []).forEach(n => {
      const x = X(n.x), y = Y(n.y);
      g += `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="${n.color || INK}" stroke-width="1.4"/>`;
      g += text(x + (n.dx ?? 10), y + (n.dy ?? -12), n.text, { anchor: n.anchor || 'start', size: 11.5, fill: n.color || INK, weight: 650 });
    });
    return { svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(spec.title)}"><rect width="${W}" height="${H}" fill="#fff"/>${g}</svg>`, points, H };
  }

  // ---------- grouped bars -------------------------------------------------------------------
  function barSVG(spec, W) {
    const small = W < 520;
    const H = Math.round(Math.max(260, Math.min(400, W * (spec.ratio || 0.52))));
    const m = { t: 22, r: small ? 12 : 22, b: small ? 52 : 56, l: small ? 52 : 64 };
    const iw = W - m.l - m.r, ih = H - m.t - m.b;
    const vals = spec.series.flatMap(s => s.values).concat((spec.refY || []).map(r => r.v));
    const yt = niceTicks(0, spec.y.max ?? Math.max(...vals) * 1.08, small ? 4 : 5);
    const ymax = spec.y.max ?? yt[yt.length - 1];
    const Y = v => m.t + ih - (v / ymax) * ih;
    const yd = spec.y.decimals ?? decimalsOf(yt[1] - yt[0]);
    let g = '';
    yt.filter(v => v <= ymax).forEach(v => {
      g += `<line x1="${m.l}" x2="${m.l + iw}" y1="${Y(v)}" y2="${Y(v)}" stroke="${GRID}"/>`;
      g += text(m.l - 8, Y(v) + 4, fmt(v, yd), { anchor: 'end', size: small ? 11 : 12 });
    });
    const n = spec.cats.length, k = spec.series.length;
    const band = iw / n, gw = band * (k > 1 ? 0.76 : 0.56), bw = gw / k;
    const bars = [];
    spec.cats.forEach((c, i) => {
      String(c).split('\n').forEach((ln, j) => { g += text(m.l + band * i + band / 2, m.t + ih + 18 + j * 13, ln, { anchor: 'middle', size: small ? 10.5 : 12 }); });
      spec.series.forEach((s, si) => {
        const v = s.values[i];
        const x = m.l + band * i + (band - gw) / 2 + bw * si;
        const y = Y(v), h = m.t + ih - y;
        const color = Array.isArray(s.color) ? s.color[i] : s.color;
        g += `<rect x="${x + 1}" y="${y}" width="${Math.max(2, bw - 2)}" height="${Math.max(0.8, h)}" rx="3" fill="${color}" data-bar="${bars.length}"/>`;
        if (spec.valueLabels !== false && (bw > 26 || k === 1)) {
          g += text(x + bw / 2, y - 6, s.fmt ? s.fmt(v) : fmt(v, spec.y.decimals), { anchor: 'middle', size: small ? 10 : 11, fill: INK, weight: 650 });
        }
        bars.push({ si, i, v, name: s.name, cat: String(c).replace('\n', ' ') });
      });
    });
    g += `<line x1="${m.l}" x2="${m.l + iw}" y1="${m.t + ih}" y2="${m.t + ih}" stroke="${AXIS}"/>`;
    (spec.refY || []).forEach(r => {
      g += `<line x1="${m.l}" x2="${m.l + iw}" y1="${Y(r.v)}" y2="${Y(r.v)}" stroke="${r.color || '#B4232A'}" stroke-dasharray="6 5" stroke-width="1.6"/>`;
      g += text(m.l + iw - 4, Y(r.v) - 7, r.label, { anchor: 'end', size: 11, fill: r.color || '#B4232A', weight: 650 });
    });
    g += text(m.l + iw / 2, H - 10, spec.x.label, { anchor: 'middle', size: small ? 11.5 : 12.5, fill: INK, weight: 600 });
    g += text(15, m.t + ih / 2, spec.y.label, { anchor: 'middle', size: small ? 11.5 : 12.5, fill: INK, weight: 600, rotate: -90 });
    return { svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(spec.title)}"><rect width="${W}" height="${H}" fill="#fff"/>${g}</svg>`, bars, H };
  }

  // ---------- donut ----------------------------------------------------------------------------
  function donutSVG(spec, W) {
    const small = W < 520;
    const n = spec.items.length;
    const R = small ? 100 : 118, r = R * 0.6;
    const cx = small ? W / 2 : Math.min(W * 0.32, 190), cy = small ? 118 : 150;
    const H = small ? 250 + n * 40 : 300;
    const total = spec.items.reduce((a, b) => a + b.value, 0);
    let a0 = -Math.PI / 2, g = '';
    spec.items.forEach((it, i) => {
      const a1 = a0 + (it.value / total) * Math.PI * 2;
      const large = a1 - a0 > Math.PI ? 1 : 0;
      const p = (rad, ang) => `${cx + rad * Math.cos(ang)},${cy + rad * Math.sin(ang)}`;
      g += `<path d="M${p(R, a0)}A${R},${R} 0 ${large} 1 ${p(R, a1)}L${p(r, a1)}A${r},${r} 0 ${large} 0 ${p(r, a0)}Z" fill="${it.color}" stroke="#fff" stroke-width="2" data-bar="${i}"/>`;
      a0 = a1;
    });
    g += text(cx, cy - 2, spec.center[0], { anchor: 'middle', size: small ? 18 : 21, fill: INK, weight: 750 });
    g += text(cx, cy + 17, spec.center[1], { anchor: 'middle', size: 11.5 });
    spec.items.forEach((it, i) => {
      const x = small ? 24 : cx + R + 44;
      const y = small ? 252 + i * 40 : cy - 44 + i * 40;
      g += `<rect x="${x}" y="${y - 10}" width="12" height="12" rx="3" fill="${it.color}"/>`;
      g += text(x + 20, y, it.name, { size: 13, fill: INK, weight: 650 });
      g += text(x + 20, y + 17, `${fmt(100 * it.value / total, 1)} % · ${fmt(it.value, 3)} MW`, { size: 12 });
    });
    const bars = spec.items.map((it, i) => ({ i, v: it.value, name: it.name, share: 100 * it.value / total }));
    return { svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(spec.title)}"><rect width="${W}" height="${H}" fill="#fff"/>${g}</svg>`, bars, H };
  }

  // ---------- figure wrapper -------------------------------------------------------------------
  function tableHTML(t) {
    return `<div class="cx-table-wrap"><table class="cx-table"><thead><tr>${t.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  function legendHTML(spec) {
    const items = spec.legend || (spec.type === 'line' || (spec.type === 'bar' && spec.series.length > 1)
      ? spec.series.filter(s => !s.noLegend).map(s => ({ name: s.name, color: Array.isArray(s.color) ? s.color[0] : s.color, dash: s.dash, hollow: s.hollow })) : []);
    if (!items.length) return '';
    return `<ul class="cx-legend">${items.map(it => `<li><i style="--c:${it.color}"${it.dash ? ' class="is-dash"' : ''}></i>${it.name}</li>`).join('')}</ul>`;
  }

  function mount(el, spec) {
    el.classList.add('cx-chart');
    el.innerHTML = `
      <figcaption class="cx-chart-head">
        <div><span class="cx-chart-num">${spec.num}</span><h4>${spec.title}</h4>${spec.sub ? `<p>${spec.sub}</p>` : ''}</div>
        <div class="cx-chart-tools" role="group" aria-label="Chart tools">
          <button type="button" data-act="svg" title="Download as SVG">SVG</button>
          <button type="button" data-act="png" title="Download as PNG">PNG</button>
          <button type="button" data-act="full" title="Fullscreen" aria-label="Fullscreen">⤢</button>
        </div>
      </figcaption>
      ${legendHTML(spec)}
      <div class="cx-plot"><div class="cx-tip" role="status" aria-live="polite"></div></div>
      <p class="cx-source">Source: ${spec.source}</p>
      ${spec.table ? `<details class="cx-raw"><summary>Raw data</summary>${tableHTML(spec.table)}</details>` : ''}`;
    const plot = el.querySelector('.cx-plot');
    const tip = el.querySelector('.cx-tip');
    let state = null;

    const draw = () => {
      const W = Math.max(280, Math.floor(plot.clientWidth));
      state = spec.type === 'line' ? lineSVG(spec, W) : spec.type === 'bar' ? barSVG(spec, W) : donutSVG(spec, W);
      plot.querySelector('svg')?.remove();
      plot.insertAdjacentHTML('afterbegin', state.svg);
    };
    draw();
    let lastW = plot.clientWidth;
    new ResizeObserver(() => { if (Math.abs(plot.clientWidth - lastW) > 4) { lastW = plot.clientWidth; draw(); } }).observe(plot);

    const showTip = (html, x, y) => {
      tip.innerHTML = html;
      tip.classList.add('is-on');
      const pw = plot.clientWidth, tw = tip.offsetWidth;
      tip.style.left = `${Math.min(Math.max(4, x - tw / 2), pw - tw - 4)}px`;
      tip.style.top = `${Math.max(2, y - tip.offsetHeight - 14)}px`;
    };
    const hideTip = () => tip.classList.remove('is-on');

    plot.addEventListener('pointermove', e => {
      const svg = plot.querySelector('svg');
      if (!svg || !state) return;
      const box = svg.getBoundingClientRect();
      const x = e.clientX - box.left, y = e.clientY - box.top;
      if (spec.type === 'line') {
        let best = null, bd = 1e9;
        state.points.forEach(p => { const d = Math.hypot(p.x - x, (p.y - y) * 0.6); if (d < bd) { bd = d; best = p; } });
        if (!best || bd > 60) return hideTip();
        const s = spec.series[best.si];
        showTip(spec.tip ? spec.tip(best.d, s) : `<b>${s.name}</b><span>${best.d[0]} · ${best.d[1]}</span>`, best.x, best.y);
      } else {
        const t = e.target.closest('[data-bar]');
        if (!t) return hideTip();
        const b = state.bars[Number(t.dataset.bar)];
        const r = t.getBoundingClientRect();
        showTip(spec.tip(b), r.left - box.left + r.width / 2, r.top - box.top);
      }
    });
    plot.addEventListener('pointerleave', hideTip);

    el.querySelector('.cx-chart-tools').addEventListener('click', e => {
      const act = e.target.closest('button')?.dataset.act;
      if (!act) return;
      const svgText = plot.querySelector('svg').outerHTML;
      const name = spec.file || 'chart';
      if (act === 'svg') {
        const url = URL.createObjectURL(new Blob([svgText], { type: 'image/svg+xml' }));
        const a = Object.assign(document.createElement('a'), { href: url, download: `${name}.svg` });
        a.click(); setTimeout(() => URL.revokeObjectURL(url), 500);
      } else if (act === 'png') {
        const svg = plot.querySelector('svg');
        const w = Number(svg.getAttribute('width')), h = Number(svg.getAttribute('height'));
        const img = new Image();
        const url = URL.createObjectURL(new Blob([svgText], { type: 'image/svg+xml' }));
        img.onload = () => {
          const c = document.createElement('canvas'); c.width = w * 2; c.height = h * 2;
          const ctx = c.getContext('2d'); ctx.scale(2, 2); ctx.drawImage(img, 0, 0);
          URL.revokeObjectURL(url);
          c.toBlob(b => {
            const u = URL.createObjectURL(b);
            Object.assign(document.createElement('a'), { href: u, download: `${name}.png` }).click();
            setTimeout(() => URL.revokeObjectURL(u), 500);
          });
        };
        img.src = url;
      } else if (act === 'full') {
        if (document.fullscreenElement) document.exitFullscreen();
        else el.requestFullscreen?.();
      }
    });
    document.addEventListener('fullscreenchange', () => { if (document.fullscreenElement === el || !document.fullscreenElement) setTimeout(draw, 60); });
  }

  window.CaseCharts = { mount, fmt };
})();
