(() => {
  const media = matchMedia('(prefers-color-scheme: dark)');
  let selectedTheme;
  try {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'dark' || saved === 'light') selectedTheme = saved;
  } catch {
    // A restricted browser can still use the system preference.
  }

  const apply = () => {
    document.documentElement.dataset.theme = selectedTheme ?? (media.matches ? 'dark' : 'light');
  };

  apply();
  media.addEventListener('change', apply);

  window.togglePortfolioTheme = () => {
    selectedTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    apply();
    try {
      localStorage.setItem('portfolio-theme', selectedTheme);
    } catch {
      // The theme remains active on this page.
    }
  };
})();
