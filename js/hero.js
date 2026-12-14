
(function () {
  var items = [
    { id: 'gojo',    name: 'Gojo',       alt: 'Gojo plushie with white hair and blue round glasses' },
    { id: 'kitty',   name: 'Hello Kitty', alt: 'Hello Kitty plushie with a pink bow' },
    { id: 'stitch',  name: 'Stitch',     alt: 'Stitch plushie with big pink-lined ears' },
    { id: 'cow',     name: 'Cow',        alt: 'Kawaii cow plushie' },
    { id: 'chick',   name: 'Chick',      alt: 'Round yellow chick plushie' },
    { id: 'avocado', name: 'Avocado',    alt: 'Smiling avocado plushie' },
    { id: 'bunny',   name: 'Bunny',      alt: 'Cream bunny plushie with floppy ears' },
    { id: 'alien',   name: 'Alien',      alt: 'Little green alien plushie with antennae' }
  ];
  var root = document.documentElement, stage = document.getElementById('stage'),
      img = document.getElementById('stage-img'), row = document.getElementById('row'),
      view = document.getElementById('viewport'), live = document.getElementById('live'),
      prev = document.getElementById('prev'), next = document.getElementById('next');
  var current = 'cow', token = 0;

  items.forEach(function (it) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'thumb'; b.dataset.id = it.id;
    b.setAttribute('aria-pressed', it.id === current ? 'true' : 'false');
    b.setAttribute('aria-label', 'Show ' + it.name);
    b.innerHTML = '<div class="thumb-img"><img src="img/card-' + it.id + '.webp" alt="" loading="lazy"></div><span>' + it.name + '</span>';
    b.addEventListener('click', function () { select(it); });
    row.appendChild(b);
  });

  function select(it) {
    if (it.id === current) return;
    current = it.id;
    var my = ++token;
    root.dataset.theme = it.id;                      // colours cross-fade via registered properties
    Array.prototype.forEach.call(row.children, function (c) { c.setAttribute('aria-pressed', c.dataset.id === it.id ? 'true' : 'false'); });
    live.textContent = it.name + ' selected';
    stage.classList.add('is-out');                    // fast exit, slower entrance
    var pre = new Image(); pre.src = 'img/big-' + it.id + '.webp';
    var ready = pre.decode ? pre.decode().catch(function () {}) : Promise.resolve();
    setTimeout(function () {
      ready.then(function () {
        if (my !== token) return;
        img.src = pre.src; img.alt = it.alt;
        requestAnimationFrame(function () { stage.classList.remove('is-out'); });
      });
    }, 140);
  }

  function page(dir) { view.scrollBy({ left: dir * view.clientWidth, behavior: 'smooth' }); }
  prev.addEventListener('click', function () { page(-1); });
  next.addEventListener('click', function () { page(1); });
  function sync() {
    prev.disabled = view.scrollLeft < 4;
    next.disabled = view.scrollLeft + view.clientWidth >= view.scrollWidth - 4;
  }
  view.addEventListener('scroll', sync, { passive: true }); window.addEventListener('resize', sync); sync();

  // warm the cache once the page is idle so swaps feel instant
  (window.requestIdleCallback || function (f) { setTimeout(f, 1200); })(function () {
    items.forEach(function (it) { new Image().src = 'img/big-' + it.id + '.webp'; });
  });
})();
