// "Find your plushie": two answers pick a plushie; the section takes on its mood colours
(function () {
  var sec = document.getElementById('finder');
  if (!sec) return;
  var pick = {
    calm:    { me: 'cow',   friend: 'bunny',   partner: 'bunny',   little: 'cow' },
    playful: { me: 'alien', friend: 'chick',   partner: 'avocado', little: 'chick' },
    iconic:  { me: 'gojo',  friend: 'stitch',  partner: 'kitty',   little: 'stitch' }
  };
  var info = {
    cow:     ['Cow', 'The calm one. Round, soft and ready for the longest hug.'],
    bunny:   ['Bunny', 'Floppy ears, quiet manners and a very soft nose.'],
    alien:   ['Alien', 'Out of this world, and very good at being cuddled.'],
    chick:   ['Chick', 'Small, sunny and impossible to stay grumpy around.'],
    avocado: ['Avocado', 'Ripe at all times. A snack you can squish.'],
    gojo:    ['Gojo', 'The strongest plushie on the shelf, and still very squishy.'],
    stitch:  ['Stitch', 'Chaotic, cheeky and the best kind of trouble.'],
    kitty:   ['Hello Kitty', 'A classic that never goes out of style.']
  };
  var img = document.getElementById('f-img'), nm = document.getElementById('f-name'),
      ln = document.getElementById('f-line'), lk = document.getElementById('f-link'),
      box = sec.querySelector('.finder-result'), current = 'cow', timer;
  function value(n) { var c = sec.querySelector('input[name="' + n + '"]:checked'); return c ? c.value : null; }
  function show(id) {
    var d = info[id];
    nm.textContent = d[0]; ln.textContent = d[1];
    lk.innerHTML = 'See ' + d[0] + ' in the shop <i style="font-style:normal">&rarr;</i>';
    lk.href = 'shop.html#' + id;
    img.src = 'img/big-' + id + '.webp'; img.alt = d[0] + ' plushie';
    box.classList.remove('is-swap');
  }
  function update() {
    var id = pick[value('vibe')][value('who')];
    if (id === current) return;
    current = id;
    sec.dataset.theme = id;
    box.classList.add('is-swap');
    clearTimeout(timer);
    timer = setTimeout(function () { show(id); }, 170);
  }
  sec.addEventListener('change', update);
})();
