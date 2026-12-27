// Applique le thème avant le premier affichage, pour éviter un flash clair en mode sombre.
(function () {
  var theme = null;
  try {
    theme = localStorage.getItem('mfp:theme');
  } catch {
    /* Stockage indisponible : on suit le réglage du système. */
  }
  var dark = theme === 'dark' || (theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.style.background = dark ? '#09161b' : '#f0f4f5';
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = dark ? '#09161b' : '#f0f4f5';
})();
