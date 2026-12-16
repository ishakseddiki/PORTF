/*
 * Which portfolio a page belongs to, and the projects it shows.
 *
 * The main portfolio has no configuration: it shows every project in data/projects.js.
 * A specialised portfolio lives in its own folder (p/<id>/) and loads its own
 * portfolio.config.js first, which sets window.PORTFOLIO_CONFIG:
 *   root      path from that folder back to the shared files ("../../")
 *   projects  [{ id, overrides }] in display order; overrides replace text fields
 *             (subtitle, overview, ...) for this portfolio only
 *   featured  ids shown first in the "All projects" folder
 *   folders   [{ filter, label }] project folders for this portfolio
 *
 * Shared project files keep their paths relative to the site root, so asset paths
 * are rewritten here for pages that sit deeper in the site.
 */
(() => {
  'use strict';

  const config = window.PORTFOLIO_CONFIG || null;
  const root = (config && config.root) || '';
  const allProjects = window.PROJECTS || [];

  const isRelative = value => typeof value === 'string' && value !== '' && !/^(?:[a-z][a-z0-9+.-]*:|\/|#|\.\.\/)/i.test(value);
  const asset = value => (root && isRelative(value) ? root + value : value);
  const ASSET_FIELDS = ['image', 'trailer', 'trailerPoster', 'caseImage', 'video', 'poster'];

  const localise = project => {
    const copy = { ...project, imageKey: project.image };
    ASSET_FIELDS.forEach(field => { if (copy[field]) copy[field] = asset(copy[field]); });
    if (Array.isArray(copy.visuals)) copy.visuals = copy.visuals.map(v => (v && v.src ? { ...v, src: asset(v.src) } : v));
    return copy;
  };

  let projects = allProjects;
  if (config) {
    const byId = new Map(allProjects.map(p => [p.id, p]));
    const featured = new Set(config.featured || []);
    projects = (config.projects || [])
      .filter(entry => byId.has(entry.id))
      .map(entry => ({ ...byId.get(entry.id), ...(entry.overrides || {}), featured: featured.has(entry.id) }));
  }

  // Gallery state is remembered per portfolio folder, so two portfolios never share it.
  const folder = location.pathname.replace(/[^/]*$/, '');

  window.SITE = {
    config,
    root,
    asset,
    projects: projects.map(localise),
    folders: (config && config.folders) || null,
    storageKey: `portfolio:projects-view:${folder}`
  };
})();
