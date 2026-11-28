const SCREENSHOTS = {
  editor: {
    src: './assets/editor-workspace.png',
    alt: 'Quillvibe Manuscript Editor with left Binder, centered writing sheet, and right Scene Inspector',
    caption: 'Binder tree, distraction-free writing sheet, 15 copyediting marks, and Scene Inspector.',
  },
  split: {
    src: './assets/editor-split-diff.png',
    alt: 'Quillvibe Split Reference and Revision Diff pane inside the Manuscript workspace',
    caption: 'Resizable Split Reference drawer and snapshot diff inspection beside active prose.',
  },
  graph: {
    src: './assets/story-graph.png',
    alt: 'Quillvibe dual-mode Storyboard and Force Graph synced with Story Bible entries',
    caption: 'Storyboard connectors and live Force Graph linked with Story Bible characters and scenes.',
  },
  cover: {
    src: './assets/cover-studio.png',
    alt: 'Quillvibe Book Cover Studio with layered text, vector shapes, spine layout, and alignment tools',
    caption: 'Front, spine, back, and dust-jacket flap designer with Vector SVG and Print PDF export.',
  },
};

function initThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  let stored = null;
  try {
    stored = window.localStorage.getItem('jhonrey.theme');
  } catch {
    stored = null;
  }

  const prefersDark =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;

  let current = stored === 'light' || stored === 'dark' ? stored : prefersDark ? 'dark' : 'light';

  const apply = (mode) => {
    current = mode;
    document.documentElement.dataset.theme = mode;
    toggle.setAttribute('aria-label', mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    if (metaTheme) {
      metaTheme.setAttribute('content', mode === 'dark' ? '#0c0d10' : '#ffffff');
    }
    try {
      window.localStorage.setItem('jhonrey.theme', mode);
    } catch {
      // Storage unavailable
    }
  };

  apply(current);
  toggle.addEventListener('click', () => {
    apply(current === 'light' ? 'dark' : 'light');
  });
}

function initScreenshotTabs() {
  const tabs = Array.from(document.querySelectorAll('[data-shot]'));
  const img = document.getElementById('stage-img');
  const caption = document.getElementById('stage-caption');
  if (tabs.length === 0 || !img || !caption) return;

  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-shot') || 'editor';
      const item = SCREENSHOTS[key] || SCREENSHOTS.editor;

      for (const other of tabs) {
        const active = other === tab;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-selected', String(active));
      }

      img.setAttribute('src', item.src);
      img.setAttribute('alt', item.alt);
      caption.textContent = item.caption;
    });
  }
}

initThemeToggle();
initScreenshotTabs();
