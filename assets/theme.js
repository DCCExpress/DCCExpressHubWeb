(() => {
  const key = 'dccexpresshub-site-theme';
  const root = document.documentElement;
  const labels = {
    hu: {light:'Váltás világos témára', dark:'Váltás sötét témára'},
    en: {light:'Switch to light theme', dark:'Switch to dark theme'},
    de: {light:'Zum hellen Design wechseln', dark:'Zum dunklen Design wechseln'}
  };
  let button;
  function refreshLabel() {
    if (!button) return;
    const target = root.dataset.theme === 'dark' ? 'light' : 'dark';
    button.title = (labels[root.lang] || labels.en)[target];
    button.setAttribute('aria-label', button.title);
  }
  function apply(value) {
    const theme = value === 'light' ? 'light' : 'dark';
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content =
      theme === 'dark' ? '#081222' : '#f5f7fa';
    refreshLabel();
  }
  function restore() {
    try { apply(localStorage.getItem(key)); }
    catch { apply(root.dataset.theme); }
  }
  restore();
  document.addEventListener('DOMContentLoaded', () => {
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-switch';
    button.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g>
      <path class="moon" d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>
    </svg>`;
    refreshLabel();
    document.querySelector('.home-actions, .head-actions').prepend(button);
    new MutationObserver(refreshLabel).observe(root, {attributes:true, attributeFilter:['lang']});
    button.addEventListener('click', () => {
      apply(root.dataset.theme === 'dark' ? 'light' : 'dark');
      try { localStorage.setItem(key, root.dataset.theme); } catch {}
    });
  });
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) restore();
  });
  window.addEventListener('pageshow', e => { if (e.persisted) restore(); });
})();
