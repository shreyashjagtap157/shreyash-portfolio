(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const themes = {
    void: '#070b10',
    orbital: '#05030f',
    blueprint: '#f1f5fb',
    aurora: '#0a0d14'
  };
  const densities = ['compact', 'comfortable', 'detailed'];
  const motions = ['auto', 'reduced', 'full'];
  try {
    const savedTheme = localStorage.getItem('theme');
    const preferred = window.matchMedia('(prefers-color-scheme: light)').matches ? 'blueprint' : 'void';
    const theme = Object.prototype.hasOwnProperty.call(themes, savedTheme) ? savedTheme : preferred;
    const savedDensity = localStorage.getItem('density');
    const density = savedDensity === 'spacious' ? 'detailed' : (densities.includes(savedDensity) ? savedDensity : 'comfortable');
    const savedMotion = localStorage.getItem('motion');
    const motion = motions.includes(savedMotion) ? savedMotion : 'auto';
    root.dataset.theme = theme;
    root.dataset.density = density;
    root.dataset.motion = motion;
    if (savedDensity === 'spacious') localStorage.setItem('density', 'detailed');
    const color = document.querySelector('meta[name="theme-color"]');
    if (color) color.setAttribute('content', themes[theme]);
  } catch {
    root.dataset.theme = 'void';
    root.dataset.density = 'comfortable';
    root.dataset.motion = 'auto';
  }
})();
