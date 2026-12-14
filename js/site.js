// Dock: the frosted nav bar appears once the hero has scrolled out of view
(function () {
  var hero = document.querySelector('.hero');
  if (!hero || !('IntersectionObserver' in window)) return;
  var root = document.documentElement;
  new IntersectionObserver(function (es) {
    root.classList.toggle('is-docked', !es[0].isIntersecting);
  }).observe(hero);
})();
// Close the mobile menu when a link inside it is used or Escape is pressed
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  document.querySelectorAll('.mnav[open]').forEach(function (d) { d.open = false; });
});
