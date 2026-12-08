/**
 * Glass Folder — vanilla port of the React "Glass Folder Cards" component.
 *
 * The portfolio has no build step, so this keeps the same three layers
 * (artwork back panel, the files inside, a frosted-glass front panel hinged
 * on its bottom edge) without React, Tailwind or TypeScript.
 *
 *   const folder = GlassFolder.create({ label, meta, art, seed, files, onSelect })
 *   container.append(folder.el)
 *   folder.setActive(true)   // opens the folder and fans its files
 *
 * Files are { name, meta, image, projectId, title }. A file with a projectId
 * renders as a button carrying data-open-project, so the page's existing
 * case-study handler opens it.
 */
(() => {
  'use strict';

  // ---- art ---------------------------------------------------------------
  function hexToRgb(hex) {
    let h = String(hex).trim().replace(/^#/, '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const n = /^[0-9a-f]{6}$/i.test(h) ? parseInt(h, 16) : 0x808080;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function rng(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashString(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
    return h >>> 0;
  }

  function makeFbm(seed) {
    const r = rng(seed);
    const perm = new Uint8Array(512);
    const grad = new Float32Array(512);
    const p = [];
    for (let i = 0; i < 256; i++) p.push(i);
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const t = p[i]; p[i] = p[j]; p[j] = t;
    }
    for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
    for (let i = 0; i < 256; i++) {
      const a = r() * Math.PI * 2;
      grad[i * 2] = Math.cos(a);
      grad[i * 2 + 1] = Math.sin(a);
    }
    const noise = (x, y) => {
      const xi = Math.floor(x), yi = Math.floor(y);
      const xf = x - xi, yf = y - yi;
      const X = xi & 255, Y = yi & 255;
      const h00 = perm[X + perm[Y]] * 2;
      const h10 = perm[X + 1 + perm[Y]] * 2;
      const h01 = perm[X + perm[Y + 1]] * 2;
      const h11 = perm[X + 1 + perm[Y + 1]] * 2;
      const d00 = grad[h00] * xf + grad[h00 + 1] * yf;
      const d10 = grad[h10] * (xf - 1) + grad[h10 + 1] * yf;
      const d01 = grad[h01] * xf + grad[h01 + 1] * (yf - 1);
      const d11 = grad[h11] * (xf - 1) + grad[h11 + 1] * (yf - 1);
      const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10);
      const v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
      return d00 + u * (d10 - d00) + v * (d01 - d00 + u * (d11 - d01 - d10 + d00));
    };
    return (x, y, octaves) => {
      let sum = 0, amp = 0.5;
      for (let i = 0; i < octaves; i++) {
        sum += amp * noise(x, y);
        const nx = 1.6 * x + 1.2 * y + 7.1;
        y = -1.2 * x + 1.6 * y + 3.3;
        x = nx;
        amp *= 0.5;
      }
      return sum;
    };
  }

  /** Domain-warped noise shaded as a liquid surface, paintable over several frames. */
  function createArtJob(width, height, recipe, seed) {
    const w = Math.max(1, Math.round(width));
    const h = Math.max(1, Math.round(height));
    const colors = recipe.colors && recipe.colors.length >= 2 ? recipe.colors : ['#111111', '#eeeeee'];
    const stops = colors.map((c, i) => ({ t: i / (colors.length - 1), c: hexToRgb(c) }));
    const scale = recipe.scale ?? 0.7;
    const warp = recipe.warp ?? 3;
    const gloss = recipe.gloss ?? 0.4;
    const veins = recipe.veins ?? 0;
    const streak = recipe.style === 'streak';
    const fbm = makeFbm(seed * 977 + 13);
    const r = rng(seed + 1);
    const ox = r() * 50, oy = r() * 50;
    const angle = (recipe.angle ?? 0) + (r() - 0.5) * 0.5;
    const ca = Math.cos(angle), sa = Math.sin(angle);
    const m = Math.min(w, h);
    const gw = Math.ceil(w / 2) + 3;
    const gh = Math.ceil(h / 2) + 3;
    const G = new Float32Array(gw * gh);
    const GQ = new Float32Array(gw * gh);
    const F = new Float32Array(w * h);
    const Q = new Float32Array(w * h);
    const pixels = new Uint8ClampedArray(w * h * 4);
    let row = 0;

    const field = gy => {
      for (let gx = 0; gx < gw; gx++) {
        const u = ((gx - 1) * 2 - w / 2) / m;
        const v = ((gy - 1) * 2 - h / 2) / m;
        let px = (u * ca - v * sa) * scale;
        let py = (u * sa + v * ca) * scale;
        if (streak) { px *= 0.14; py *= 2.2; }
        px += ox; py += oy;
        const qx = fbm(px, py, 3);
        const qy = fbm(px + 5.2, py + 1.3, 3);
        const rx = fbm(px + warp * qx + 1.7, py + warp * qy + 9.2, 3);
        const ry = fbm(px + warp * qx + 8.3, py + warp * qy + 2.8, 3);
        G[gy * gw + gx] = fbm(px + warp * rx, py + warp * ry, 4);
        GQ[gy * gw + gx] = Math.sqrt(qx * qx + qy * qy);
      }
    };

    const upsample = () => {
      const cr = (a, b, c, d) => (-a + 9 * b + 9 * c - d) / 16;
      const T = new Float32Array(w * gh);
      for (let gy = 0; gy < gh; gy++) {
        const rw = gy * gw;
        for (let x = 0; x < w; x++) {
          const c = (x >> 1) + 1;
          T[gy * w + x] = x & 1 ? cr(G[rw + c - 1], G[rw + c], G[rw + c + 1], G[rw + c + 2]) : G[rw + c];
        }
      }
      for (let y = 0; y < h; y++) {
        const c = (y >> 1) + 1;
        for (let x = 0; x < w; x++) {
          F[y * w + x] = y & 1
            ? cr(T[(c - 1) * w + x], T[c * w + x], T[(c + 1) * w + x], T[(c + 2) * w + x])
            : T[c * w + x];
          const gx = (x >> 1) + 1;
          const q0 = GQ[c * gw + gx];
          const qx = x & 1 ? (q0 + GQ[c * gw + gx + 1]) / 2 : q0;
          const q1 = y & 1
            ? (x & 1 ? (GQ[(c + 1) * gw + gx] + GQ[(c + 1) * gw + gx + 1]) / 2 : GQ[(c + 1) * gw + gx])
            : qx;
          Q[y * w + x] = (qx + q1) / 2;
        }
      }
    };

    const colorize = () => {
      const sample = [];
      const stride = Math.max(1, Math.floor(F.length / 4096));
      for (let i = 0; i < F.length; i += stride) sample.push(F[i]);
      sample.sort((a, b) => a - b);
      const lo = sample[Math.floor(sample.length * 0.02)];
      const hi = sample[Math.floor(sample.length * 0.98)];
      const k = 1 / (hi - lo || 1);
      const lx = -0.55, ly = -0.65, lz = 0.52;
      const slope = k * m * 0.012;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          let t = (F[i] - lo) * k;
          t = t < 0 ? 0 : t > 1 ? 1 : t;
          let j = 1;
          while (j < stops.length - 1 && stops[j].t < t) j++;
          const a = stops[j - 1], b = stops[j];
          let f = (t - a.t) / (b.t - a.t || 1);
          f = f < 0 ? 0 : f > 1 ? 1 : f;
          f = f * f * (3 - 2 * f);
          const gx = (F[x < w - 1 ? i + 1 : i] - F[x > 0 ? i - 1 : i]) * slope;
          const gy = (F[y < h - 1 ? i + w : i] - F[y > 0 ? i - w : i]) * slope;
          const nd = (-gx * lx - gy * ly + lz) / Math.sqrt(gx * gx + gy * gy + 1);
          const spec = Math.pow(nd > 0 ? nd : 0, 24) * gloss * 255;
          const silk = 1 + 0.035 * Math.sin(t * 150 + Q[i] * 24);
          const vein = veins * Math.max(0, 1 - Math.abs(Q[i] - 0.42) * 14) * 0.6;
          const lit = (0.82 + 0.28 * nd) * silk * (1 - vein);
          pixels[i * 4] = (a.c[0] + (b.c[0] - a.c[0]) * f) * lit + spec;
          pixels[i * 4 + 1] = (a.c[1] + (b.c[1] - a.c[1]) * f) * lit + spec;
          pixels[i * 4 + 2] = (a.c[2] + (b.c[2] - a.c[2]) * f) * lit + spec;
          pixels[i * 4 + 3] = 255;
        }
      }
    };

    const step = rows => {
      if (row >= gh) return true;
      const end = Math.min(gh, row + Math.max(1, rows));
      while (row < end) field(row++);
      if (row < gh) return false;
      upsample();
      colorize();
      return true;
    };

    return { width: w, height: h, pixels, step };
  }

  // One shared painter: every folder queues its art here and the queue spends
  // a few milliseconds a frame, so a row of folders never janks the page.
  const artCache = new Map();
  const queue = [];
  let pumping = false;

  function pump() {
    if (pumping) return;
    pumping = true;
    const tick = () => {
      const until = performance.now() + 7;
      while (queue.length && performance.now() < until) {
        const head = queue[0];
        if (head.job.step(4)) {
          queue.shift();
          const c = document.createElement('canvas');
          c.width = head.job.width;
          c.height = head.job.height;
          c.getContext('2d')?.putImageData(new ImageData(head.job.pixels, c.width, c.height), 0, 0);
          head.done(c);
        }
      }
      if (queue.length) requestAnimationFrame(tick);
      else pumping = false;
    };
    requestAnimationFrame(tick);
  }

  function paint(recipe, seed, w, h) {
    const key = JSON.stringify([recipe, seed, w, h]);
    let p = artCache.get(key);
    if (!p) {
      p = new Promise(done => {
        queue.push({ job: createArtJob(w, h, recipe, seed), done });
        pump();
      });
      artCache.set(key, p);
    }
    return p;
  }

  // ---- geometry, in the folder's own 340 × 272 units --------------------------
  const W = 340;
  const H = 272;
  const HEADROOM = 54;
  const FRONT_TOP = 74;
  const FRONT_H = H - FRONT_TOP;
  const MAX_VISIBLE = 4;

  const BACK_PATH =
    'M0 56A22 22 0 0 1 22 34L146 34C170 34 172 0 198 0L318 0A22 22 0 0 1 340 22L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z';
  const FRONT_PATH =
    'M0 22A22 22 0 0 1 22 0L118 0C144 0 146 32 172 32L318 32A22 22 0 0 1 340 54L340 ' +
    (FRONT_H - 22) + 'A22 22 0 0 1 318 ' + FRONT_H + 'L22 ' + FRONT_H + 'A22 22 0 0 1 0 ' + (FRONT_H - 22) + 'Z';

  const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const fanSlot = (index, count) => (count <= 1 ? 0 : (index / (count - 1)) * 2 - 1);

  // Scale every folder's stage to the width its layout gives it.
  const resizer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(entries => {
    entries.forEach(entry => fit(entry.target));
  });

  function fit(root) {
    const stage = root.querySelector('.gf-stage');
    const k = root.clientWidth / W;
    if (!k) return;
    stage.style.transform = `translateY(${HEADROOM * k}px) scale(${k})`;
  }

  let uidCounter = 0;

  function sheetTemplate(file, v, count) {
    const slot = fanSlot(v, count);
    const jitter = rng(hashString(file.name) + v);
    const depth = count - 1 - v;
    const style = [
      `--gf-slot:${slot}`,
      `--gf-depth:${depth}`,
      `--gf-jx:${((jitter() - 0.5) * 10).toFixed(2)}px`,
      `--gf-jr:${((jitter() - 0.5) * 3.2).toFixed(2)}deg`,
      `z-index:${v + 1}`,
    ].join(';');
    const picture = file.image
      ? `<img class="gf-sheet-art" src="${escapeHtml(file.image)}" alt="" width="272" height="184" loading="lazy" decoding="async" draggable="false" />`
      : '<span class="gf-lines" aria-hidden="true"><i style="width:86%"></i><i style="width:92%"></i><i style="width:64%"></i><i style="width:88%"></i><i style="width:42%"></i></span>';
    const open = file.projectId ? ` data-open-project="${escapeHtml(file.projectId)}"` : '';
    const label = file.title ? ` aria-label="Open case study: ${escapeHtml(file.title)}"` : '';
    return `
      <div role="listitem" class="gf-sheet-slot">
        <button type="button" class="gf-sheet${file.image ? ' gf-sheet--art' : ''}" style="${style}"${open}${label}>
          ${picture}
          <span class="gf-sheet-head">
            <span class="gf-sheet-name">${escapeHtml(file.name)}</span>
            ${file.meta ? `<span class="gf-sheet-meta">${escapeHtml(file.meta)}</span>` : ''}
          </span>
        </button>
      </div>`;
  }

  function create(options) {
    const {
      label = 'Folder',
      meta = '',
      tone = 'light',
      art = null,
      seed = 3,
      files = [],
      labelPlacement = 'bottom-left',
      appear = true,
      appearDelay = 0,
      onSelect,
    } = options;

    const uid = 'gf' + ++uidCounter;
    const start = Math.max(0, files.length - MAX_VISIBLE);
    const visible = files.slice(start);

    const root = document.createElement('div');
    root.className = 'gf-root';
    root.dataset.tone = tone;
    root.dataset.place = labelPlacement;
    if (!appear) root.dataset.entered = '';

    root.innerHTML = `
      <div class="gf-stage">
        <div class="gf-tilt">
          <div class="gf-shadow" aria-hidden="true"></div>
          <div class="gf-back" style="clip-path:path('${BACK_PATH}')" aria-hidden="true">
            <div class="gf-back-sheen"></div>
          </div>
          <svg class="gf-rim gf-back-rim" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="${BACK_PATH}" /></svg>
          <div class="gf-front" style="clip-path:path('${FRONT_PATH}')">
            <div class="gf-tint" aria-hidden="true"></div>
            <div class="gf-spec" aria-hidden="true"></div>
            <svg class="gf-rim gf-front-rim" viewBox="0 0 ${W} ${FRONT_H}" aria-hidden="true">
              <defs>
                <linearGradient id="${uid}-rim" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#fff" stop-opacity="0.95" />
                  <stop offset="0.35" stop-color="#fff" stop-opacity="0.35" />
                  <stop offset="1" stop-color="#fff" stop-opacity="0.12" />
                </linearGradient>
              </defs>
              <path d="${FRONT_PATH}" stroke="url(#${uid}-rim)" />
            </svg>
            <button type="button" class="gf-hit" aria-pressed="false"
              aria-label="Show ${escapeHtml(label)}${meta ? ', ' + escapeHtml(meta) : ''}"></button>
            <div class="gf-label" aria-hidden="true">
              <span class="gf-title"><span class="gf-active-dot"></span>${escapeHtml(label)}</span>
              ${meta ? `<span class="gf-meta">${escapeHtml(meta)}</span>` : ''}
            </div>
          </div>
          <div class="gf-files" role="list" aria-label="${escapeHtml(label)}">
            ${visible.map((file, v) => sheetTemplate(file, v, visible.length)).join('')}
          </div>
        </div>
      </div>`;

    const hit = root.querySelector('.gf-hit');
    const filesEl = root.querySelector('.gf-files');
    filesEl.inert = true;

    // back-panel artwork
    if (art) {
      const back = root.querySelector('.gf-back');
      const canvas = document.createElement('canvas');
      canvas.className = 'gf-art';
      canvas.setAttribute('aria-hidden', 'true');
      canvas.style.width = W + 24 + 'px';
      canvas.style.height = H + 24 + 'px';
      back.prepend(canvas);
      const density = Math.min(1.5, Math.max(1, window.devicePixelRatio || 1));
      paint(art, seed, Math.round((W + 24) * density), Math.round((H + 24) * density)).then(src => {
        canvas.width = src.width;
        canvas.height = src.height;
        canvas.getContext('2d')?.drawImage(src, 0, 0);
        canvas.dataset.ready = '';
      });
    }

    // selecting: anywhere on the folder except a file
    root.addEventListener('click', event => {
      if (event.target.closest('.gf-sheet')) return;
      onSelect?.();
    });

    // light and parallax follow the cursor, without layout work
    let raf = 0, px = 0, py = 0;
    const write = () => {
      raf = 0;
      root.style.setProperty('--gf-px', px.toFixed(3));
      root.style.setProperty('--gf-py', py.toFixed(3));
    };
    root.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch') return;
      const r = root.getBoundingClientRect();
      px = ((event.clientX - r.left) / r.width) * 2 - 1;
      py = ((event.clientY - r.top) / r.height) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(write);
    });
    root.addEventListener('pointerleave', () => {
      px = 0; py = 0;
      if (!raf) raf = requestAnimationFrame(write);
    });

    // assemble the first time the folder scrolls into view
    if (appear) {
      if (typeof IntersectionObserver === 'undefined') {
        root.dataset.entered = '';
      } else {
        const io = new IntersectionObserver(entries => {
          if (!entries.some(e => e.isIntersecting)) return;
          io.disconnect();
          window.setTimeout(() => { root.dataset.entered = ''; }, appearDelay);
        }, { threshold: 0.25 });
        io.observe(root);
      }
    }

    if (resizer) resizer.observe(root);
    requestAnimationFrame(() => fit(root));

    return {
      el: root,
      setActive(active) {
        root.toggleAttribute('data-open', active);
        root.toggleAttribute('data-active', active);
        hit.setAttribute('aria-pressed', String(active));
        filesEl.inert = !active;
      },
    };
  }

  window.GlassFolder = { create };
})();
