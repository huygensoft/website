// Runs before the page is drawn, so the chosen colour theme does not flash.
(function () {
  var stored = null;
  try {
    stored = window.localStorage.getItem('huygensoft:theme');
  } catch {
    // Storage can be blocked; use the system setting.
  }
  var dark = stored === 'dark' || (stored !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
})();
