// Story: one pinned scene. Scrolling steps through four plushies; the section mood follows.
(function () {
  var story = document.getElementById('story');
  if (!story) return;
  var ALT = {
    cow: 'Kawaii cow plushie', chick: 'Round yellow chick plushie',
    avocado: 'Smiling avocado plushie', bunny: 'Cream bunny plushie with floppy ears'
  };
  var steps = [].slice.call(story.querySelectorAll('.story-step'));
  var chapters = [].slice.call(story.querySelectorAll('.chapter'));
  var btns = [].slice.call(story.querySelectorAll('[data-go]'));
  var stage = document.getElementById('story-stage'), img = document.getElementById('story-img');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var current = 'cow', token = 0;

  function show(id) {
    if (id === current) return;
    current = id;
    var my = ++token;
    story.dataset.theme = id;
    chapters.forEach(function (c) {
      var on = c.dataset.id === id;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-hidden', on ? 'false' : 'true');
      if ('inert' in c) c.inert = !on;
    });
    btns.forEach(function (b) { b.setAttribute('aria-current', b.dataset.go === id ? 'true' : 'false'); });
    stage.classList.add('is-out');
    var pre = new Image(); pre.src = 'img/big-' + id + '.webp';
    var ready = pre.decode ? pre.decode().catch(function () {}) : Promise.resolve();
    setTimeout(function () {
      ready.then(function () {
        if (my !== token) return;
        img.src = pre.src; img.alt = ALT[id];
        requestAnimationFrame(function () { stage.classList.remove('is-out'); });
      });
    }, 140);
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) show(e.target.dataset.id); });
    }, { rootMargin: '-50% 0px -50% 0px' });
    steps.forEach(function (s) { io.observe(s); });
  }
  btns.forEach(function (b, i) {
    b.addEventListener('click', function () {
      steps[i].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  });
  (window.requestIdleCallback || function (f) { setTimeout(f, 1500); })(function () {
    Object.keys(ALT).forEach(function (k) { new Image().src = 'img/big-' + k + '.webp'; });
  });
})();
