// Project content lives in data/projects.js (shared with project.html); portfolio.js picks the
// projects this portfolio shows, in its order, with its own descriptions.
const projects = window.SITE.projects;


const siteHeader = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.querySelector('#primaryNav');
const compactNavigation = window.matchMedia('(max-width: 980px)');

function setNavigationOpen(open, restoreFocus = false) {
  siteHeader.classList.toggle('is-menu-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navToggle.querySelector('.nav-toggle-label').textContent = open ? 'Close' : 'Menu';
  if (restoreFocus) navToggle.focus();
}

siteHeader.classList.add('has-mobile-nav');
navToggle.addEventListener('click', () => {
  setNavigationOpen(navToggle.getAttribute('aria-expanded') !== 'true');
});

primaryNav.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || !compactNavigation.matches) return;
  setNavigationOpen(false);
  const target = document.querySelector(link.getAttribute('href'));
  if (target) {
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }
});

document.addEventListener('click', event => {
  if (!siteHeader.contains(event.target)) setNavigationOpen(false);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && siteHeader.classList.contains('is-menu-open')) {
    setNavigationOpen(false, true);
  }
});

siteHeader.addEventListener('focusout', event => {
  if (!siteHeader.contains(event.relatedTarget)) setNavigationOpen(false);
});

compactNavigation.addEventListener('change', () => {
  const focusInNavigation = primaryNav.contains(document.activeElement);
  const focusOnToggle = document.activeElement === navToggle;
  setNavigationOpen(false);
  if (compactNavigation.matches && focusInNavigation) navToggle.focus();
  if (!compactNavigation.matches && focusOnToggle) primaryNav.querySelector('a').focus();
});

const featuredEl = document.querySelector('#featuredProjects');
const gridEl = document.querySelector('#projectGrid');

function cardTemplate(project, featured = false) {
  const cardClass = featured ? 'project-card project-card--featured reveal' : 'project-card reveal';
  return `
    <article class="${cardClass}" data-project="${project.id}" data-category="${project.filters.join(' ')}">
      <img src="${project.image}" alt="${project.title} project visual" loading="lazy" />
      <div class="card-open" aria-hidden="true">↗</div>
      <div class="card-content">
        <h3>${project.title}</h3>${project.card ? `
        <div class="card-details">
          <p>${project.subtitle}</p>
          <p class="card-tech">${project.card.tech}</p>
          <p class="card-metrics">${project.card.metrics}</p>
          <span class="card-cta">${project.card.cta} <span aria-hidden="true">↗</span></span>
        </div>` : ''}
      </div>
      <a class="card-button" href="project.html?id=${project.id}" aria-label="${project.card ? project.card.cta : 'Open case study'}: ${project.title}"></a>
    </article>`;
}

featuredEl.innerHTML = projects.filter(p => p.featured).map(p => cardTemplate(p, true)).join('');
gridEl.innerHTML = projects.map(p => cardTemplate(p, false)).join('');

// Each case study has its own page.
document.addEventListener('click', e => {
  const opener = e.target.closest('[data-open-project]');
  if (opener) window.location.href = `project.html?id=${encodeURIComponent(opener.dataset.openProject)}`;
});

// ---- Category filters, drawn as glass folders ------------------------------
// Each folder holds thumbnails of its projects; the selected folder opens and
// fans them out, and clicking a thumbnail opens that case study.
const shortTitles = {
  refinery: 'Integrated refinery',
  zeolite: 'Zeolite synthesis ML',
  exchanger: 'Baffled heat exchanger',
  solubility: 'Solubility prediction',
  vcm: 'VCM production',
  corrosion: 'CO₂ corrosion',
  oil: 'Oil degradation',
  distillation: 'Distillation predictor',
  hda: 'HDA membrane reactor',
  'methane-co2-carbon': 'Methane–CO₂ to syngas',
  'co2-battery': 'CO₂ Battery',
  solarinc: 'Solarinc digital twin',
  hydrocracking: 'Hydrocracking AI optimization',
  'methane-decomposition': 'Methane decomposition for H₂',
  'corrosion-inhibition': 'CO₂ corrosion inhibition'
};

const folderArt = [
  {
    filter: 'all',
    label: 'All projects',
    seed: 3,
    art: { style: 'streak', colors: ['#f4f7fb', '#cfdcef', '#6f97d6', '#2159b5', '#142b45', '#3f7fc4', '#dce7f5'], scale: 0.7, warp: 1.4, angle: -0.62, gloss: 0.2, veins: 0 }
  },
  {
    filter: 'process',
    label: 'Process simulation',
    seed: 7,
    art: { style: 'marble', colors: ['#0d1826', '#1d3550', '#4f6f93', '#2a1c18', '#b5562c', '#f0a15e', '#fbe3c4'], scale: 0.7, warp: 3.2, angle: -0.5, gloss: 0.5, veins: 0.5 }
  },
  {
    filter: 'multiphysics',
    label: 'Multiphysics',
    seed: 11,
    art: { style: 'marble', colors: ['#061416', '#0f3a3c', '#118279', '#0e2230', '#2f8fb0', '#9fd8d2', '#eef8f6'], scale: 0.72, warp: 3.4, angle: 0.8, gloss: 0.5, veins: 0.45 }
  },
  {
    filter: 'ai',
    label: 'AI & ML',
    seed: 5,
    art: { style: 'streak', colors: ['#f1effa', '#c9c3ee', '#6f63c9', '#1d1a3f', '#2159b5', '#8fb3ea', '#eef3fb'], scale: 0.7, warp: 1.6, angle: 0.35, gloss: 0.25, veins: 0 }
  },
  {
    filter: 'materials',
    label: 'Materials',
    seed: 13,
    art: { style: 'marble', colors: ['#10141c', '#2a2f45', '#6d5fa8', '#1d3550', '#c48a3a', '#f1d39b', '#f7f1e6'], scale: 0.72, warp: 3, angle: -0.2, gloss: 0.45, veins: 0.4 }
  }
];

const inCategory = (project, filter) => filter === 'all' || project.filters.includes(filter);

// A specialised portfolio chooses its own folders and labels; a folder with no project is left out.
const folderCategories = (window.SITE.folders
  ? window.SITE.folders.map(f => ({ ...folderArt.find(c => c.filter === f.filter), label: f.label }))
  : folderArt.filter(c => c.filter !== 'materials')
).filter(c => c.art && projects.some(p => inCategory(p, c.filter)));

const folderFiltersEl = document.querySelector('#folderFilters');

const folders = folderCategories.map((category, index) => {
  const members = projects.filter(p => inCategory(p, category.filter));
  // "All" shows the featured work; each domain shows its first four projects.
  const shown = (category.filter === 'all' ? projects.filter(p => p.featured) : members).slice(0, 4);
  const folder = GlassFolder.create({
    label: category.label,
    art: category.art,
    seed: category.seed,
    appearDelay: index * 120,
    // the first project sits at the front of the stack, nearest the glass
    files: shown.reverse().map(p => ({
      name: shortTitles[p.id] || p.title,
      image: p.image,
      projectId: p.id,
      title: p.title
    })),
    onSelect: () => setFilter(category.filter, { animate: true })
  });
  folderFiltersEl.append(folder.el);
  return { filter: category.filter, folder };
});

// The projects are shown in two compact rows of curved WebGL gallery
// (components/ui/arc-gallery.*). A folder swaps both rows to that domain's projects, split
// between the rows so none is shown twice. Opening a project remembers the folder, where each
// row was left and the page position, so "Back to projects" on the project page returns here.
// Where WebGL cannot run, the card grid stays and the folders filter it instead.
const RETURN_KEY = window.SITE.storageKey;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Opened from disk (file://), the gallery uses the embedded copies in data/project-thumbs.js.
const embeddedPictures = location.protocol === 'file:' ? window.PROJECT_THUMBS || null : null;
const galleryItems = filter => projects
  .filter(p => inCategory(p, filter))
  .map(p => ({ image: embeddedPictures?.[p.imageKey] || p.image, title: p.title, href: `project.html?id=${p.id}` }));
const rowItems = (filter, row) => galleryItems(filter).filter((_, i) => i % 2 === row);

const stage = document.createElement('div');
stage.className = 'arc-stage';
stage.id = 'project-gallery';
stage.innerHTML = `<div class="arc-stage__head" aria-live="polite">
    <h3 class="arc-stage__title"></h3>
  </div>
  <div class="arc-stage__rows"></div>`;
const stageTitle = stage.querySelector('.arc-stage__title');
const stageRows = stage.querySelector('.arc-stage__rows');
const galleries = [];
let currentFilter = null;
let switchTimer = 0;

function useCardGrid() {
  gridEl.classList.remove('has-arc');
  stage.remove();
  galleries.length = 0;
}

function rememberView() {
  try {
    sessionStorage.setItem(RETURN_KEY, JSON.stringify({
      filter: currentFilter,
      offsets: galleries.map(g => g.getOffset()),
      scrollY: Math.round(window.scrollY)
    }));
  } catch { /* storage may be unavailable; the link still works */ }
}

if (window.ArcGallery) {
  gridEl.prepend(stage);
  for (const row of [0, 1]) {
    const g = ArcGallery.create(stageRows, {
      items: [],
      direction: row ? -1 : 1,
      delay: row * 0.18,
      fit: true,
      fileSafe: !!embeddedPictures && projects.every(p => embeddedPictures[p.imageKey]),
      cursorHTML: '<span>View</span>',
      onOpen: rememberView,
      onFail: useCardGrid
    });
    if (!g) { useCardGrid(); break; }
    galleries.push(g);
  }
  if (galleries.length === 2) gridEl.classList.add('has-arc');
  else useCardGrid();
}

function updateStageHead(filter) {
  const category = folderCategories.find(c => c.filter === filter);
  stageTitle.textContent = category.label;
}

// Bring the two rows fully on screen after a folder is chosen, keeping as much of the folders as fits.
function revealStage() {
  const r = stage.getBoundingClientRect();
  const header = 96;
  if (r.bottom <= innerHeight - 12 && r.top >= header) return;
  const by = Math.min(r.bottom - innerHeight + 24, r.top - header);
  window.scrollBy({ top: by, behavior: reduceMotion ? 'auto' : 'smooth' });
}

function setFilter(filter, { animate = false, offsets = null } = {}) {
  folders.forEach(entry => entry.folder.setActive(entry.filter === filter));
  [...gridEl.querySelectorAll('.project-card')].forEach(card => {
    card.classList.toggle('is-hidden', !inCategory({ filters: card.dataset.category.split(' ') }, filter));
  });
  if (!galleries.length) { currentFilter = filter; return; }
  if (filter === currentFilter && !offsets) { if (animate) revealStage(); return; }
  currentFilter = filter;
  const swap = () => {
    updateStageHead(filter);
    galleries.forEach((g, row) => g.setItems(rowItems(filter, row), { offset: offsets?.[row] }));
    stage.classList.remove('is-leaving');
  };
  clearTimeout(switchTimer);
  if (animate && !reduceMotion) {
    // The old rows fade and sink away, then the new ones wipe in panel by panel.
    stage.classList.add('is-leaving');
    switchTimer = setTimeout(swap, 260);
    revealStage();
  } else {
    swap();
  }
}

// Coming back from a project page: same folder, same row positions, same place on the page.
let saved = null;
try {
  const navigation = performance.getEntriesByType('navigation')[0];
  const returning = sessionStorage.getItem(`${RETURN_KEY}:return`) === '1' || navigation?.type === 'back_forward';
  sessionStorage.removeItem(`${RETURN_KEY}:return`);
  if (returning) saved = JSON.parse(sessionStorage.getItem(RETURN_KEY) || 'null');
} catch { saved = null; }

if (saved && folderCategories.some(c => c.filter === saved.filter)) {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  setFilter(saved.filter, { offsets: saved.offsets });
  const restoreScroll = () => window.scrollTo({ top: saved.scrollY, behavior: 'instant' });
  restoreScroll();
  requestAnimationFrame(() => {
    restoreScroll();
    galleries.forEach((g, row) => g.setOffset(saved.offsets?.[row]));
  });
} else {
  setFilter('all');
}

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.11, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  window.addEventListener('pointermove', event => {
    document.documentElement.style.setProperty('--mx', `${event.clientX}px`);
    document.documentElement.style.setProperty('--my', `${event.clientY}px`);
    document.documentElement.style.setProperty('--cursor-opacity', '.72');
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => {
    document.documentElement.style.setProperty('--cursor-opacity', '0');
  });
  document.documentElement.addEventListener('mouseenter', () => {
    document.documentElement.style.setProperty('--cursor-opacity', '.72');
  });
}
