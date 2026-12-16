/**
 * Arc Gallery — vanilla port of the React "ArcGallery" component.
 *
 * An endless WebGL2 strip of panels (title above, picture, caption below). The faster the strip
 * moves, the more the panel passing the middle swells toward you and the pictures split into
 * colour; when it stops it eases flat. Pictures drift inside their frames and panels wipe in on load.
 *
 * Differences from the React original, for a long scrolling page with no build step:
 *  - Vertical page scrolling is never captured. While the gallery is on screen, scrolling the page
 *    also glides the strip; horizontal trackpad swipes, dragging and throwing move it directly.
 *  - Titles wrap onto up to three lines (project titles are long and must stay complete), and
 *    captions are cut to three lines with an ellipsis.
 *  - SVG pictures are rasterised at a high resolution before upload.
 *  - setItems() swaps the panels in place (used by the category filters).
 *  - A row only loops when it holds enough panels that none shows twice on screen. A shorter row
 *    is a bounded strip that starts in line with the page content and springs back at its ends.
 *  - It can be used as one of several compact rows: `direction` sets which way page scrolling
 *    glides it, and getOffset()/setOffset() save and restore where it was left.
 *  - onOpen(item, index) runs just before a panel opens its link.
 *
 *   const gallery = ArcGallery.create(container, { items, accent, ink, cursorHTML, onOpen })
 *   gallery.setItems(items, { offset })   // items: { image, title, caption, href, tag }
 *   gallery.getOffset() / gallery.setOffset(offset)
 *
 * Returns null when WebGL2 is unavailable, so the caller can keep its fallback.
 */
(() => {
  'use strict';

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  const VERT = `#version 300 es
in vec2 aPos;
uniform vec2 uView;
uniform vec2 uCenter;
uniform vec2 uSize;
uniform float uBend;
uniform float uDist;
uniform float uReveal;
out vec2 vUv;
out float vBack;
void main() {
  vec2 p = uCenter + aPos * uSize + vec2(0.0, (1.0 - uReveal) * uSize.y * 0.22);
  float nx = p.x / (uView.x * 0.5);
  float g = exp(-pow(nx / 0.5, 2.0));
  float z = uBend * uDist * (0.2 * g - 0.1);
  float s = uDist / (uDist - z);
  gl_Position = vec4(p.x * s / (uView.x * 0.5), -p.y * s / (uView.y * 0.5), 0.0, 1.0);
  vUv = aPos + 0.5;
  vBack = clamp(-z / (uDist * 0.2), 0.0, 1.0);
}`;

  const FRAG = `#version 300 es
precision highp float;
uniform sampler2D uText;
uniform sampler2D uPhoto;
uniform vec2 uSize;
uniform vec4 uImg;
uniform float uRadius;
uniform float uPhotoAspect;
uniform float uPar;
uniform float uSplit;
uniform float uReveal;
uniform vec3 uShade;
in vec2 vUv;
in float vBack;
out vec4 o;

vec2 photoUv(vec2 local) {
  float rect = uImg.z / uImg.w;
  vec2 fit = rect > uPhotoAspect ? vec2(1.0, uPhotoAspect / rect) : vec2(rect / uPhotoAspect, 1.0);
  fit /= 1.18;
  return (local - 0.5) * fit + 0.5 + vec2(uPar * (1.0 - fit.x) * 0.5, 0.0);
}

void main() {
  float edge = 1.0 - uReveal * 1.12;
  float shown = smoothstep(edge - 0.06, edge + 0.06, vUv.y);
  if (shown <= 0.0) discard;
  vec2 split = vec2(uSplit, 0.0);

  vec4 tc = texture(uText, vUv);
  vec4 text = vec4(texture(uText, vUv + split).r, tc.g, texture(uText, vUv - split).b, tc.a);
  text.a = max(text.a, max(text.r, text.b));

  vec2 px = vUv * uSize;
  vec2 hs = uImg.zw * 0.5;
  vec2 q = abs(px - (uImg.xy + hs)) - hs + uRadius;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
  float inside = 1.0 - smoothstep(-0.75, 0.75, d);
  vec2 local = (px - uImg.xy) / uImg.zw;
  vec2 puv = photoUv(local);
  vec3 photo = vec3(texture(uPhoto, puv + split * 1.4).r, texture(uPhoto, puv).g, texture(uPhoto, puv - split * 1.4).b);

  vec4 col = vec4(photo, 1.0) * inside + text * (1.0 - inside);
  // The far sides of the swell fall a little into the page colour.
  col.rgb = mix(col.rgb, uShade * col.a, vBack * 0.3);
  o = col * shown;
}`;

  const hexRgb = (hex) => {
    const h = String(hex).replace('#', '');
    const n = parseInt(h.length === 3 ? h.replace(/./g, (c) => c + c) : h, 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  };

  function create(container, opts) {
    const o = Object.assign(
      { curve: 1, split: 1, parallax: 1, ratio: 1.6, direction: 1, delay: 0, onFail: null, onOpen: null, fit: false, fileSafe: false, accent: '#142B45', ink: 'rgba(76,98,121,0.92)', shade: '#F4F7FB', titleWeight: 650, captionWeight: 400, cursorHTML: '' },
      opts,
    );
    const root = document.createElement('div');
    root.className = 'arc-gallery';
    const canvas = document.createElement('canvas');
    canvas.className = 'arc-gallery__canvas';
    canvas.setAttribute('aria-hidden', 'true');
    root.append(canvas);
    let dot = null;
    if (o.cursorHTML) {
      dot = document.createElement('div');
      dot.className = 'arc-gallery__cursor';
      dot.setAttribute('aria-hidden', 'true');
      dot.style.transform = 'scale(0)';
      dot.innerHTML = o.cursorHTML;
      root.append(dot);
    }
    const list = document.createElement('ul');
    list.className = 'arc-gallery__list';
    root.append(list);

    // WebGL cannot read picture files on pages opened straight from disk; there the caller must
    // pass embedded (data:) pictures and set fileSafe, or it keeps its fallback.
    if (location.protocol === 'file:' && !o.fileSafe) return null;
    const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: true });
    if (!gl) return null;
    container.append(root);
    let failed = false;
    const fail = (err) => {
      if (failed) return;
      failed = true;
      console.warn('ArcGallery disabled:', err);
      root.remove();
      o.onFail?.();
    };

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shader = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn('ArcGallery shader:', gl.getShaderInfoLog(s));
      return s;
    };
    const vs = shader(gl.VERTEX_SHADER, VERT);
    const fs = shader(gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    const SX = 48;
    const SY = 6;
    const verts = [];
    for (let j = 0; j <= SY; j++) for (let i = 0; i <= SX; i++) verts.push(i / SX - 0.5, j / SY - 0.5);
    const idx = [];
    for (let j = 0; j < SY; j++)
      for (let i = 0; i < SX; i++) {
        const a = j * (SX + 1) + i;
        idx.push(a, a + 1, a + SX + 1, a + 1, a + SX + 2, a + SX + 1);
      }
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    const u = (name) => gl.getUniformLocation(prog, name);
    const U = { view: u('uView'), center: u('uCenter'), size: u('uSize'), bend: u('uBend'), dist: u('uDist'), split: u('uSplit'), reveal: u('uReveal'), text: u('uText'), photo: u('uPhoto'), img: u('uImg'), radius: u('uRadius'), aspect: u('uPhotoAspect'), par: u('uPar'), shade: u('uShade') };

    const family = getComputedStyle(root).fontFamily;
    let items = [];
    let pictures = [];
    let aspects = [];
    let textures = [];
    let photos = [];
    let generation = 0;
    let W = 0;
    let H = 0;
    let dpr = 1;
    let size = { w: 0, h: 0, img: 0, top: 0, name: 0, cap: 0, wrap: 0 };
    let gap = 0;

    const setTex = (min) => {
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    };

    const upload = (i) => {
      const img = pictures[i];
      if (!img || !img.complete || !img.naturalWidth) return;
      let src = img;
      if (/\.svg($|\?)|^data:image\/svg/i.test(img.src)) {
        // Vector art: rasterise sharply instead of at its small intrinsic size.
        const c = document.createElement('canvas');
        c.width = 1600;
        c.height = Math.round((1600 * img.naturalHeight) / img.naturalWidth);
        const g = c.getContext('2d');
        g.fillStyle = '#ffffff';
        g.fillRect(0, 0, c.width, c.height);
        g.drawImage(img, 0, 0, c.width, c.height);
        src = c;
      }
      aspects[i] = img.naturalWidth / img.naturalHeight;
      gl.bindTexture(gl.TEXTURE_2D, photos[i]);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      try {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      } catch (err) {
        // e.g. pages opened from file://, where the browser will not let WebGL read pictures
        fail(err);
        return;
      }
      gl.generateMipmap(gl.TEXTURE_2D);
      setTex(gl.LINEAR_MIPMAP_LINEAR);
    };

    // Break text into lines no wider than `width`.
    const wrapLines = (g, text, width) => {
      const lines = [];
      let line = '';
      for (const word of text.split(' ')) {
        const test = line ? `${line} ${word}` : word;
        if (g.measureText(test).width > width && line) {
          lines.push(line);
          line = word;
        } else line = test;
      }
      if (line) lines.push(line);
      return lines;
    };

    const paint = (i) => {
      const it = items[i];
      const cw = Math.round(size.w * dpr);
      const ch = Math.round(size.h * dpr);
      if (!it || !cw || !ch) return;
      const c = document.createElement('canvas');
      c.width = cw;
      c.height = ch;
      const g = c.getContext('2d');
      g.textBaseline = 'alphabetic';
      // Title: up to three lines, sitting on the picture; long titles shrink a little to stay whole.
      let name = size.name * dpr;
      let lines;
      for (let k = 0; k < 6; k++) {
        g.font = `${o.titleWeight} ${name}px ${family}`;
        lines = wrapLines(g, it.title, size.w * dpr * 0.96);
        if (lines.length <= 3) break;
        name *= 0.92;
      }
      g.fillStyle = o.accent;
      const lh = name * 1.16;
      const base = size.top * dpr - name * 0.42;
      lines.slice(0, 3).forEach((l, k, arr) => g.fillText(l, 0, base - (arr.length - 1 - k) * lh));
      // Number tag above the title.
      if (it.tag) {
        g.font = `700 ${size.cap * dpr * 0.82}px ${family}`;
        g.fillStyle = o.ink;
        g.fillText(it.tag, 0, base - (Math.min(3, lines.length) - 1) * lh - name * 1.25);
      }
      // Caption: three lines at most, with an ellipsis.
      if (it.caption) {
        const fsz = size.cap * dpr;
        g.font = `${o.captionWeight} ${fsz}px ${family}`;
        g.fillStyle = o.ink;
        g.textBaseline = 'top';
        const capLines = wrapLines(g, it.caption, size.wrap * dpr);
        if (capLines.length > 3) {
          let last = capLines[2];
          while (last.length && g.measureText(`${last}…`).width > size.wrap * dpr) last = last.replace(/\s*\S+$/, '');
          capLines.length = 3;
          capLines[2] = `${last.replace(/[,;:.\s]+$/, '')}…`;
        }
        capLines.forEach((l, k) => g.fillText(l, 0, (size.top + size.img) * dpr + fsz * 1.1 + k * fsz * 1.35));
      }
      gl.bindTexture(gl.TEXTURE_2D, textures[i]);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      setTex(gl.LINEAR);
    };
    const paintAll = () => items.forEach((_, i) => paint(i));

    const layout = () => {
      W = root.clientWidth;
      H = root.clientHeight;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const phone = W < 640;
      const k = 0.04 * 1.16 * 3 + 0.04 + 1 / o.ratio + 0.03 * 5.15;
      let w;
      if (o.fit) {
        // Compact row: the panel size follows the screen and the row's height follows the panel,
        // so two rows fit on a laptop screen together.
        const upright = !phone && W < 1024 && window.innerHeight > window.innerWidth;
        w = phone ? Math.min(W * 0.92, 430) : upright ? Math.min(W * 0.72, 600) : Math.min(W * 0.46, 760, (window.innerHeight * 0.6) / k);
      } else {
        const upright = !phone && W < 1024 && H > W;
        w = Math.min(phone ? Math.min(W * 0.8, 360) : upright ? Math.min(W * 0.56, 460) : Math.min(W * 0.3, 520), (H * 0.9) / k);
      }
      const name = Math.max(w * 0.04, 15);
      const cap = Math.max(w * 0.03, 13);
      const wrap = phone ? w * 0.96 : w * 0.86;
      // Room for three title lines, plus a number tag line when any item has one.
      const top = name * (1.16 * 3 + (items.some((it) => it.tag) ? 1.2 : 0.5));
      const img = w / o.ratio;
      const captions = items.some((it) => it.caption);
      size = { w, h: top + img + (captions ? cap * (1.1 + 1.35 * 3) : cap * 0.6), img, top, name, cap, wrap };
      gap = phone ? 14 : W < 1024 ? 18 : 26;
      if (o.fit) {
        const want = `${Math.ceil(size.h + (phone ? 24 : 36))}px`;
        if (root.style.height !== want) root.style.height = want;
        H = root.clientHeight;
      }
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      paintAll();
    };

    // Where the strip may rest, in panels. `anchor` puts the first panel in line with the page
    // content (the gallery itself bleeds to the screen edges).
    const bounds = () => {
      const n = items.length;
      const step = Math.max(1, size.w + gap);
      const content = root.parentElement ? root.parentElement.clientWidth : W;
      const pad = Math.max(14, (W - Math.min(W, content)) / 2);
      const anchor = (W / 2 - pad - size.w / 2) / step;
      const loop = n > 0 && n * step >= W + step;
      if (loop) return { loop, anchor, min: -Infinity, max: Infinity };
      let min = anchor;
      let max = n - 1 - anchor;
      if (min > max) min = max = anchor; // everything fits: the row starts in line with the content
      return { loop, anchor, min, max };
    };

    let raf = 0;
    let then = performance.now();
    let started = false;
    const pos = { x: 0, v: 0 };
    const bend = { x: 0, v: 0 };
    const drag = { off: 0, vel: 0, down: false, x: 0, t: 0, v: 0, moved: 0, id: -1 };
    let born = Infinity;
    const ptr = { x: 0, y: 0, tx: 0, ty: 0, on: 0, inside: false };
    let hovered = -1;
    const hits = [];
    let running = false;
    let visible = false;
    let lastInput = 0;
    const touched = () => { lastInput = performance.now(); };
    const shade = hexRgb(o.shade);

    const frame = (now) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      let settling = false;
      const n = items.length;
      const stepPx = size.w + gap;
      const bd = bounds();
      if (!drag.down) {
        drag.off += drag.vel * dt;
        drag.vel *= Math.exp(-dt * 2.2);
        if (drag.off < bd.min || drag.off > bd.max) {
          // A bounded row springs back from its ends.
          drag.vel = 0;
          const back = clamp(drag.off, bd.min, bd.max) - drag.off;
          drag.off += back * (1 - Math.exp(-dt * 9));
          if (Math.abs(back) > 1e-4) settling = true;
          else drag.off = clamp(drag.off, bd.min, bd.max);
        } else if (Math.abs(drag.vel) < 0.35 && now - lastInput > 160) {
          // Once input stops, settle so a panel lines up with the page content.
          const target = clamp(Math.round(drag.off - bd.anchor) + bd.anchor, bd.min, bd.max);
          const snap = target - drag.off;
          drag.off += snap * (1 - Math.exp(-dt * 7));
          if (Math.abs(snap) > 1e-4) settling = true;
        }
      }
      const goal = drag.off;
      if (!started) {
        pos.x = goal;
        started = true;
      }
      const sub = Math.ceil(dt / 0.008);
      for (let q = 0; q < sub; q++) {
        const h = dt / sub;
        pos.v += (34 * (goal - pos.x) - 2 * Math.sqrt(34) * 0.95 * pos.v) * h;
        pos.x += pos.v * h;
        const target = reduced ? 0 : Math.min(1.4, Math.abs(pos.v) * 0.55) * o.curve;
        bend.v += (28 * (target - bend.x) - 2 * Math.sqrt(28) * 0.8 * bend.v) * h;
        bend.x += bend.v * h;
      }
      const spl = reduced ? 0 : clamp(pos.v * 0.0022, -0.008, 0.008) * o.split;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(prog);
      gl.bindVertexArray(vao);
      gl.uniform2f(U.view, W, H);
      gl.uniform2f(U.size, size.w, size.h);
      gl.uniform1f(U.bend, bend.x);
      gl.uniform1f(U.dist, Math.max(900, W * 1.1));
      gl.uniform1f(U.split, spl);
      gl.uniform1i(U.text, 0);
      gl.uniform1i(U.photo, 1);
      gl.uniform4f(U.img, 0, size.top, size.w, size.img);
      gl.uniform1f(U.radius, 14);
      gl.uniform3f(U.shade, shade[0], shade[1], shade[2]);
      const cy = 0;
      hovered = -1;
      hits.length = 0;
      let cursorMoving = false;
      const since = reduced ? 99 : (performance.now() - born) / 1000;
      if (n && stepPx > 0) {
        const base = Math.floor(pos.x);
        const reach = Math.ceil((W / 2 + size.w) / stepPx) + 1;
        const from = bd.loop ? base - reach : 0;
        const to = bd.loop ? base + reach : n - 1;
        for (let k = from; k <= to; k++) {
          const i = ((k % n) + n) % n;
          const x = (k - pos.x) * stepPx;
          if (Math.abs(x) > W / 2 + size.w) continue;
          const t = clamp((since - 0.15 - ((x + W / 2) / W) * 0.45) / 1.1);
          const rv = 1 - (1 - t) ** 3;
          if (rv <= 0) continue;
          gl.uniform1f(U.reveal, rv);
          gl.uniform1f(U.par, reduced ? 0 : clamp(x / (W * 0.5), -1.4, 1.4) * o.parallax);
          gl.uniform1f(U.aspect, aspects[i] || o.ratio);
          gl.activeTexture(gl.TEXTURE1);
          gl.bindTexture(gl.TEXTURE_2D, photos[i]);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, textures[i]);
          gl.uniform2f(U.center, x, cy);
          hits.push({ x, i });
          gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
          const top = cy - size.h / 2 + size.top;
          if (ptr.inside && !drag.down && Math.abs(ptr.tx - x) < size.w / 2 && ptr.ty > top && ptr.ty < top + size.img) hovered = i;
        }
      }

      if (dot) {
        const k = 1 - Math.exp(-dt * 10);
        ptr.x += (ptr.tx - ptr.x) * k;
        ptr.y += (ptr.ty - ptr.y) * k;
        const onGoal = hovered >= 0 && !reduced ? 1 : 0;
        if (Math.abs(ptr.tx - ptr.x) + Math.abs(ptr.ty - ptr.y) > 0.3 || Math.abs(onGoal - ptr.on) > 1e-3) cursorMoving = true;
        ptr.on += (onGoal - ptr.on) * (1 - Math.exp(-dt * 9));
        dot.style.transform = `translate3d(${(W / 2 + ptr.x).toFixed(1)}px, ${(H / 2 + ptr.y).toFixed(1)}px, 0) translate(-50%, -50%) scale(${ptr.on.toFixed(3)})`;
      }
      canvas.style.cursor = hovered >= 0 && items[hovered].href ? 'pointer' : '';

      const moving = settling || since < 2 + o.delay || Math.abs(goal - pos.x) > 1e-4 || Math.abs(pos.v) > 1e-3 || bend.x > 1e-3 || Math.abs(bend.v) > 1e-3 || drag.down || Math.abs(drag.vel) > 1e-3 || cursorMoving;
      if (visible && moving) raf = requestAnimationFrame(frame);
      else running = false;
    };

    const wake = () => {
      if (running || !visible) return;
      running = true;
      then = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        wake();
      },
      { rootMargin: '100px' },
    );
    io.observe(root);

    function setItems(next, opts2 = {}) {
      const my = ++generation;
      textures.forEach((t) => gl.deleteTexture(t));
      photos.forEach((t) => gl.deleteTexture(t));
      items = next.slice();
      aspects = [];
      textures = items.map(() => gl.createTexture());
      photos = items.map(() => gl.createTexture());
      list.innerHTML = items.map((it, i) => `<li><a href="${it.href}" data-index="${i}">${it.title}${it.caption ? `. ${it.caption}` : ''}</a></li>`).join('');
      pictures = items.map((it, i) => {
        const img = new Image();
        img.decoding = 'async';
        img.addEventListener('load', () => {
          if (my !== generation) return;
          upload(i);
          wake();
        });
        img.src = it.image;
        return img;
      });
      // Start from the first panel (or a saved place) and replay the wipe-in once ready.
      drag.vel = 0;
      started = false;
      born = Infinity;
      layout();
      drag.off = Number.isFinite(opts2.offset) ? opts2.offset : bounds().min > -Infinity ? bounds().min : bounds().anchor;
      const ready = Promise.all([document.fonts.ready, ...pictures.map((img) => img.decode().catch(() => undefined))]);
      // Reveal when everything is ready, or after 4 s at the latest, so a slow picture never leaves it blank.
      Promise.race([ready, new Promise((r) => setTimeout(r, 4000))]).then(() => {
        if (my !== generation || failed) return;
        paintAll();
        items.forEach((_, i) => upload(i));
        born = performance.now() + o.delay * 1000;
        wake();
      });
      wake();
    }

    let timer = 0;
    const ro = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        layout();
        wake();
      }, 80);
    });
    ro.observe(root);

    root.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const b = root.getBoundingClientRect();
      ptr.tx = e.clientX - b.left - b.width / 2;
      ptr.ty = e.clientY - b.top - b.height / 2;
      if (!ptr.inside) {
        ptr.x = ptr.tx;
        ptr.y = ptr.ty;
      }
      ptr.inside = true;
      wake();
    });
    root.addEventListener('pointerleave', () => {
      ptr.inside = false;
      wake();
    });
    root.addEventListener('pointerdown', (e) => {
      if (reduced || e.button !== 0) return;
      drag.down = true;
      drag.id = e.pointerId;
      drag.x = e.clientX;
      drag.t = performance.now();
      drag.v = 0;
      drag.vel = 0;
      drag.moved = 0;
      wake();
    });
    root.addEventListener('pointermove', (e) => {
      if (!drag.down || e.pointerId !== drag.id) return;
      const now = performance.now();
      const dx = e.clientX - drag.x;
      drag.moved += Math.abs(dx);
      if (drag.moved > 6 && !root.hasPointerCapture(e.pointerId)) root.setPointerCapture(e.pointerId);
      const step = Math.max(1, size.w + gap);
      const bd = bounds();
      // Past the ends of a bounded row the strip only gives a little.
      drag.off -= (dx / step) * (drag.off < bd.min || drag.off > bd.max ? 0.35 : 1);
      const v = -dx / step / Math.max(0.008, (now - drag.t) / 1000);
      drag.v += (v - drag.v) * 0.35;
      drag.x = e.clientX;
      drag.t = now;
      touched();
    });
    const onUp = (e) => {
      if (!drag.down || e.pointerId !== drag.id) return;
      drag.down = false;
      drag.vel = clamp(drag.v, -6, 6);
      wake();
    };
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onUp);
    canvas.addEventListener('click', (e) => {
      if (drag.moved > 6) return;
      let at = hovered;
      if (at < 0) {
        const b = root.getBoundingClientRect();
        const tx = e.clientX - b.left - b.width / 2;
        const ty = e.clientY - b.top - b.height / 2;
        const top = -size.h / 2 + size.top;
        const hit = hits.find((h) => Math.abs(tx - h.x) < size.w / 2 && ty > top && ty < top + size.img);
        if (hit) at = hit.i;
      }
      const href = at >= 0 ? items[at].href : undefined;
      if (!href) return;
      o.onOpen?.(items[at], at);
      window.location.assign(href);
    });
    // The hidden keyboard / screen-reader list opens the same pages.
    list.addEventListener('click', (e) => {
      const a = e.target.closest('a[data-index]');
      if (a) o.onOpen?.(items[+a.dataset.index], +a.dataset.index);
    });
    // Horizontal trackpad swipes move the strip directly; vertical wheel stays with the page.
    root.addEventListener(
      'wheel',
      (e) => {
        if (reduced || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        e.preventDefault();
        const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? H : 1;
        drag.vel = 0;
        drag.off += ((e.deltaX * unit) / Math.max(1, size.w + gap)) * 0.9;
        touched();
        wake();
      },
      { passive: false },
    );
    // Scrolling the page past the gallery glides the strip with it.
    let lastY = window.scrollY;
    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        const dy = y - lastY;
        lastY = y;
        if (!visible || reduced || drag.down || !bounds().loop) return;
        drag.off += ((dy * o.direction) / Math.max(1, size.w + gap)) * 0.75;
        touched();
        wake();
      },
      { passive: true },
    );

    setItems(o.items || []);
    const getOffset = () => drag.off;
    const setOffset = (v) => {
      if (!Number.isFinite(v)) return;
      drag.off = v;
      drag.vel = 0;
      pos.x = v;
      pos.v = 0;
      lastInput = performance.now();
      wake();
    };
    return failed ? null : { el: root, setItems, getOffset, setOffset };
  }

  window.ArcGallery = { create };
})();
