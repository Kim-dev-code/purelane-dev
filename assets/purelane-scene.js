/**
 * purelane-scene.js
 * Any section can opt into a background depth by rendering a marker:
 *   <div data-pl-scene="2" class="pl-scene-zone"></div>
 * at the top of its markup. This script watches all such zones with a
 * single IntersectionObserver and swaps the active .pl-scene layer +
 * data-d attribute (read by section CSS for glass intensity etc.).
 * No scroll listener, no per-frame math, no mousemove tracking.
 */
(function () {
  var stage = document.getElementById('pl-scenes');
  if (!stage) return;
  var scenes = [].slice.call(stage.querySelectorAll('.pl-scene'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setScene(n) {
    scenes.forEach(function (s, i) { s.classList.toggle('pl-on', i + 1 === n); });
    stage.setAttribute('data-d', String(n));
  }

  var zones = [].slice.call(document.querySelectorAll('[data-pl-scene]'));
  if (!zones.length || !('IntersectionObserver' in window)) return;

  var active = {};
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        var n = parseInt(e.target.getAttribute('data-pl-scene'), 10);
        active[n] = e.isIntersecting;
      });
      var top = null;
      zones.forEach(function (z) {
        var n = parseInt(z.getAttribute('data-pl-scene'), 10);
        if (active[n]) top = n;
      });
      if (top !== null) setScene(reduce ? 1 : top);
    },
    { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
  );
  zones.forEach(function (z) { io.observe(z); });
})();
