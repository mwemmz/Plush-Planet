// Story: one pinned scene. One swipe, scroll flick or arrow tap moves to the next plushie.
(function () {
  var story = document.getElementById('story');
  if (!story) return;
  var ALT = {
    cow: 'Kawaii cow plushie', chick: 'Round yellow chick plushie',
    avocado: 'Smiling avocado plushie', bunny: 'Cream bunny plushie with floppy ears'
  };
  var steps = [].slice.call(story.querySelectorAll('.story-step'));
  var ids = steps.map(function (s) { return s.dataset.id; });
  var chapters = [].slice.call(story.querySelectorAll('.chapter'));
  var btns = [].slice.call(story.querySelectorAll('[data-go]'));
  var pin = story.querySelector('.story-pin');
  var stage = document.getElementById('story-stage'), img = document.getElementById('story-img');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var current = 'cow', token = 0, axis = 'y';

  function show(id) {
    if (id === current) return;
    var dir = ids.indexOf(id) > ids.indexOf(current) ? 1 : -1;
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
    // the old plushie leaves the way the gesture went; the new one arrives from the other side
    var ox = axis === 'x' ? -dir * 48 : 0, oy = axis === 'y' ? -dir * 34 : 0;
    stage.style.setProperty('--ox', ox); stage.style.setProperty('--oy', oy);
    stage.classList.add('is-out');
    var pre = new Image(); pre.src = 'img/big-' + id + '.webp';
    var ready = pre.decode ? pre.decode().catch(function () {}) : Promise.resolve();
    setTimeout(function () {
      ready.then(function () {
        if (my !== token) return;
        img.src = pre.src; img.alt = ALT[id];
        img.style.transition = 'none';
        stage.style.setProperty('--ox', -ox); stage.style.setProperty('--oy', -oy);
        void img.offsetWidth;
        img.style.transition = '';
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

  function stepTop(i) { return steps[i].getBoundingClientRect().top + window.pageYOffset; }
  function goTo(i, ax) {
    axis = ax || 'y';
    window.scrollTo({ top: stepTop(i), behavior: reduce ? 'auto' : 'smooth' });
  }
  btns.forEach(function (b, i) { b.addEventListener('click', function () { goTo(i, 'y'); }); });

  // is the scene pinned on screen right now?
  function pinned() {
    var r = story.getBoundingClientRect();
    return r.top <= 1 && r.bottom >= window.innerHeight - 1;
  }
  function idx() { return ids.indexOf(current); }

  // one gesture = one plushie. At the first or last one the page scrolls on as normal.
  var busy = false, quiet;
  function lock() { busy = true; clearTimeout(quiet); quiet = setTimeout(function () { busy = false; }, 850); }
  function step(dir, ax, e) {
    var t = idx() + dir;
    if (t < 0 || t >= ids.length) return false;   // let the page scroll
    if (e && e.cancelable) e.preventDefault();
    if (!busy) { lock(); goTo(t, ax); }
    return true;
  }

  window.addEventListener('wheel', function (e) {
    if (!pinned()) return;
    var horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    var d = horizontal ? e.deltaX : e.deltaY;
    if (Math.abs(d) < 3) return;
    var dir = d > 0 ? 1 : -1;
    var t = idx() + dir;
    if (t < 0 || t >= ids.length) return;
    e.preventDefault();
    if (busy) { clearTimeout(quiet); quiet = setTimeout(function () { busy = false; }, 180); return; }
    lock(); goTo(t, horizontal ? 'x' : 'y');
  }, { passive: false });

  var sx = 0, sy = 0, tracking = false;
  pin.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) { tracking = false; return; }
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; tracking = pinned();
  }, { passive: true });
  pin.addEventListener('touchmove', function (e) {
    if (!tracking || !e.cancelable) return;
    var dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy;
    var dir = (Math.abs(dx) > Math.abs(dy) ? -dx : -dy) > 0 ? 1 : -1;
    var t = idx() + dir;
    if (t >= 0 && t < ids.length) e.preventDefault();   // we handle this swipe, not the page
  }, { passive: false });
  pin.addEventListener('touchend', function (e) {
    if (!tracking) return;
    tracking = false;
    var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    var horizontal = Math.abs(dx) > Math.abs(dy), d = horizontal ? -dx : -dy;
    if (Math.abs(d) < 36) return;
    step(d > 0 ? 1 : -1, horizontal ? 'x' : 'y', null);
  }, { passive: true });

  window.addEventListener('keydown', function (e) {
    if (!pinned() || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    var k = e.key;
    if (k === 'ArrowDown' || k === 'ArrowRight' || k === 'PageDown') { if (step(1, k === 'ArrowRight' ? 'x' : 'y', e)) return; }
    if (k === 'ArrowUp' || k === 'ArrowLeft' || k === 'PageUp') { step(-1, k === 'ArrowLeft' ? 'x' : 'y', e); }
  });

  (window.requestIdleCallback || function (f) { setTimeout(f, 1500); })(function () {
    Object.keys(ALT).forEach(function (k) { new Image().src = 'img/big-' + k + '.webp'; });
  });
})();
