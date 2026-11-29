(() => {
  const root = document.documentElement;
  const themes = {
    void: '#070b10',
    orbital: '#05030f',
    blueprint: '#f1f5fb',
    aurora: '#0a0d14'
  };
  const densities = ['compact', 'comfortable', 'spacious'];
  try {
    const savedTheme = localStorage.getItem('theme');
    const preferred = window.matchMedia('(prefers-color-scheme: light)').matches ? 'blueprint' : 'void';
    const theme = Object.prototype.hasOwnProperty.call(themes, savedTheme) ? savedTheme : preferred;
    const savedDensity = localStorage.getItem('density');
    const density = densities.includes(savedDensity) ? savedDensity : 'comfortable';
    root.dataset.theme = theme;
    root.dataset.density = density;
    const color = document.querySelector('meta[name="theme-color"]');
    if (color) color.setAttribute('content', themes[theme]);
  } catch {
    root.dataset.theme = 'void';
    root.dataset.density = 'comfortable';
  }
})();
