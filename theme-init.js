// Applies the saved (or system) theme before first paint, so there is no flash.
// It's an external file because the CSP forbids inline scripts.
// Keep the key and values in step with src/lib/theme.ts.
(() => {
  const KEY = 'gamedex:theme';
  let setting = 'system';
  try {
    const saved = window.localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark') setting = saved;
  } catch {
    // Storage can be unavailable (privacy modes); fall back to the system theme.
  }
  const dark =
    setting === 'dark' ||
    (setting === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.dataset.themeSetting = setting;
})();
