/* Header menu and cursor light for the project pages (the home page has its own copy in app.js). */
(() => {
  'use strict';
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('#primaryNav');
  if (header && toggle && nav) {
    const compact = window.matchMedia('(max-width: 980px)');
    const setOpen = (open, restoreFocus = false) => {
      header.classList.toggle('is-menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      toggle.querySelector('.nav-toggle-label').textContent = open ? 'Close' : 'Menu';
      if (restoreFocus) toggle.focus();
    };
    header.classList.add('has-mobile-nav');
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', event => { if (event.target.closest('a') && compact.matches) setOpen(false); });
    document.addEventListener('click', event => { if (!header.contains(event.target)) setOpen(false); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && header.classList.contains('is-menu-open')) setOpen(false, true);
    });
    header.addEventListener('focusout', event => { if (!header.contains(event.relatedTarget)) setOpen(false); });
    compact.addEventListener('change', () => setOpen(false));
  }

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const rootStyle = document.documentElement.style;
    window.addEventListener('pointermove', event => {
      rootStyle.setProperty('--mx', `${event.clientX}px`);
      rootStyle.setProperty('--my', `${event.clientY}px`);
      rootStyle.setProperty('--cursor-opacity', '.72');
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => rootStyle.setProperty('--cursor-opacity', '0'));
    document.documentElement.addEventListener('mouseenter', () => rootStyle.setProperty('--cursor-opacity', '.72'));
  }
})();
