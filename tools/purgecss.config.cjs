// Erzeugt css/bootstrap.slim.min.css aus der vollständigen css/bootstrap.min.css.
// Aufruf im Projektordner:  npx purgecss --config tools/purgecss.config.cjs
// Danach (optional) minifizieren:  npx clean-css-cli -O2 -o css/bootstrap.slim.min.css css/bootstrap.slim.min.css
// Nötig, sobald neue Bootstrap-Klassen (z. B. .card, .row-cols-lg-3) im HTML dazukommen.
module.exports = {
  content: ['index.html', 'work.html', 'legals.html', '404.html', 'webdesign-nrw.html', 'webdesign-essen.html', 'frontend-entwicklung.html', 'seo-geo.html', 'js/raster.js'],
  css: ['css/bootstrap.min.css'],
  output: 'css/bootstrap.slim.min.css',
  safelist: { standard: ['js', 'is-in', 'is-active', 'active', 'collapsed', 'show'] },
  keyframes: true,
  fontFace: true,
  variables: false,
};
