// Floating pill nav: appears after about 200px of scrolling, hides again near the top
(function () {
  var root = document.documentElement, on = false, queued = false;
  function update() {
    queued = false;
    var y = window.pageYOffset || document.documentElement.scrollTop;
    var next = on ? y > 120 : y > 200;   // small gap so it does not flicker at the edge
    if (next !== on) { on = next; root.classList.toggle('is-docked', on); }
  }
  window.addEventListener('scroll', function () {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();
// Close the mobile menu with Escape
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  document.querySelectorAll('.mnav[open]').forEach(function (d) { d.open = false; });
});
