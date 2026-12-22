// Dark unless the reader picks light. The <head> sets it before the first paint; this is the button.
{
  const root = document.documentElement, b = document.querySelector('.look'), meta = document.querySelector('meta[name=theme-color]');
  const name = () => b.setAttribute('aria-label', root.dataset.theme ? 'Use dark appearance' : 'Use light appearance');
  b.addEventListener('click', () => {
    const light = !root.dataset.theme;
    if (light) root.dataset.theme = 'light'; else delete root.dataset.theme;
    meta.content = light ? '#f2f3f5' : '#121315';
    try { localStorage.setItem('unitable-theme', light ? 'light' : 'dark'); } catch {}
    name();
  });
  name();
}
