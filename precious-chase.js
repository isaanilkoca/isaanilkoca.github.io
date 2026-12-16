// Precious Chase: loads the gameplay clip only when it is near the viewport, pauses it off screen,
// and tints the stage with the colour of the biome currently on screen.
(function () {
  var BIOMES = [[0, 'Glowmoss Forest', '80,220,205'], [4.4, 'Crystal Mines', '110,130,255'], [9, 'Ember Caverns', '255,106,50'],
                [13, 'Frostbound Hollow', '140,215,255'], [17.4, 'Sunset Ruins', '255,150,110']];
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, io = 'IntersectionObserver' in window;
  document.querySelectorAll('[data-pc-stage]').forEach(function (stage) {
    var v = stage.querySelector('video'), label = stage.querySelector('.pc-biome'), cur = -1;
    if (still || !v || !io) return;
    v.addEventListener('timeupdate', function () {
      var i = 0; BIOMES.forEach(function (b, n) { if (v.currentTime >= b[0]) i = n; });
      if (i !== cur) { cur = i; stage.style.setProperty('--pc', BIOMES[i][2]); if (label) label.textContent = BIOMES[i][1]; }
    });
    new IntersectionObserver(function (e) {
      if (e[e.length - 1].isIntersecting) { if (!v.src) v.src = v.dataset.src; var p = v.play(); if (p) p.catch(function () {}); } else v.pause();
    }, { rootMargin: '150px' }).observe(stage);
  });
  var items = document.querySelectorAll('.pc-track, .pc-in');
  if (!io) { items.forEach(function (el) { el.classList.add('on'); }); return; }
  var seen = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); seen.unobserve(e.target); } }); }, { threshold: .2 });
  items.forEach(function (el) { seen.observe(el); });
})();
