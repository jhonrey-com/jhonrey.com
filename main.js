const MODULE_SPECS = {
  manuscript: {
    title: 'Unified Manuscript Sheet & Copyediting Marks',
    summary:
      'Draft chapters inside Focused, Editorial, or Full Studio layouts without moving files between apps. Apply 15 traditional proofreading symbols, inspect changes in Split Diff, compare snapshots, and lock completed chapters against accidental edits.',
    runtime: 'Web Studio + Tauri Desktop',
    format: '.qv / .qvscene / .docx / .md',
    exports: 'Print PDF, EPUB 3, DOCX, Markdown',
  },
  bible: {
    title: 'Story Bible & Dual-Mode Narrative Graph',
    summary:
      'Link characters, locations, timelines, and lore straight from manuscript text using [[wikilinks]] and #tags. Switch between a 90-degree orthogonal Storyboard and a live Force Graph synced directly with active scenes.',
    runtime: 'Offline IndexedDB + Local Files',
    format: '.qv / .qvbible',
    exports: 'JSON Archive, Markdown Notes, Series Bible',
  },
  typeset: {
    title: 'Interior Trim Pagination & Front Matter Compiler',
    summary:
      'Format chapters for standard print dimensions (5x8, 5.5x8.5, 6x9, 8.5x11) with custom uploaded .ttf or .otf typefaces, drop caps, running headers, dedication pages, and automatic Table of Contents layout.',
    runtime: 'Browser Print CSS + PDF Writer',
    format: '.qvstyle / .ttf / .otf / .woff2',
    exports: 'Print-Ready PDF, Validated EPUB 3',
  },
  cover: {
    title: 'Front, Spine, Back & Dust-Jacket Cover Studio',
    summary:
      'Assemble layered typography, geometric vector shapes, gradients, and transparent assets with magnetic alignment guides, undo history, and spine-width calculation tied to book page count.',
    runtime: '2D Canvas + SVG Pipeline',
    format: '.qvdesign / .svg / .png',
    exports: 'Vector SVG, Print PDF, 1x/2x/3x PNG',
  },
};

function initThemeToggle() {
  const button = document.getElementById('theme-toggle');
  if (!button) return;

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  let saved = null;
  try {
    saved = window.localStorage.getItem('jhonrey.theme');
  } catch {
    saved = null;
  }

  const prefersLight =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: light)').matches;

  let current = saved === 'light' || saved === 'dark' ? saved : prefersLight ? 'light' : 'dark';

  const apply = (theme) => {
    current = theme;
    document.documentElement.dataset.theme = theme;
    button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#08080a' : '#f5f6f8');
    }
    try {
      window.localStorage.setItem('jhonrey.theme', theme);
    } catch {
      // Storage disabled
    }
  };

  apply(current);
  button.addEventListener('click', () => {
    apply(current === 'dark' ? 'light' : 'dark');
  });
}

function initModuleTabs() {
  const tabs = Array.from(document.querySelectorAll('[data-module]'));
  const titleEl = document.getElementById('wb-title');
  const summaryEl = document.getElementById('wb-summary');
  const runtimeEl = document.getElementById('wb-runtime');
  const formatEl = document.getElementById('wb-format');
  const exportsEl = document.getElementById('wb-exports');

  if (tabs.length === 0 || !titleEl || !summaryEl || !runtimeEl || !formatEl || !exportsEl) {
    return;
  }

  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-module') || 'manuscript';
      const spec = MODULE_SPECS[key] || MODULE_SPECS.manuscript;

      for (const other of tabs) {
        const active = other === tab;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-selected', String(active));
      }

      titleEl.textContent = spec.title;
      summaryEl.textContent = spec.summary;
      runtimeEl.textContent = spec.runtime;
      formatEl.textContent = spec.format;
      exportsEl.textContent = spec.exports;
    });
  }
}

initThemeToggle();
initModuleTabs();
