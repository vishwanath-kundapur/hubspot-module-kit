// Previous / next buttons, dots and optional autoplay for every testimonial slider on the page.
document.querySelectorAll('[data-mk-slider]').forEach(function (root) {
  var track = root.querySelector('.mk-quotes__track');
  var slides = Array.prototype.slice.call(root.querySelectorAll('.mk-quote'));
  var dotsWrap = root.querySelector('.mk-quotes__dots');
  if (!track || slides.length === 0) return;
  var current = 0;

  var dots = slides.map(function (_, i) {
    var d = document.createElement('button');
    d.type = 'button';
    d.setAttribute('role', 'tab');
    d.setAttribute('aria-label', 'Show testimonial ' + (i + 1));
    d.addEventListener('click', function () { go(i); });
    dotsWrap.appendChild(d);
    return d;
  });

  function mark(i) {
    current = i;
    dots.forEach(function (d, k) { d.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
  }
  function go(i) {
    var n = (i + slides.length) % slides.length;
    track.scrollTo({ left: slides[n].offsetLeft - track.offsetLeft - (track.clientWidth - slides[n].clientWidth) / 2, behavior: 'smooth' });
    mark(n);
  }

  root.querySelectorAll('.mk-quotes__btn').forEach(function (b) {
    b.addEventListener('click', function () { go(current + Number(b.getAttribute('data-dir'))); });
  });
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
  });

  // keep the dots in step when people swipe
  var t;
  track.addEventListener('scroll', function () {
    clearTimeout(t);
    t = setTimeout(function () {
      var mid = track.scrollLeft + track.clientWidth / 2 + track.offsetLeft;
      var best = 0, dist = Infinity;
      slides.forEach(function (s, i) {
        var d = Math.abs(s.offsetLeft + s.clientWidth / 2 - mid);
        if (d < dist) { dist = d; best = i; }
      });
      mark(best);
    }, 80);
  });
  mark(0);

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (root.hasAttribute('data-autoplay') && !reduce) {
    var timer = setInterval(function () { go(current + 1); }, 6000);
    root.addEventListener('pointerenter', function () { clearInterval(timer); });
    root.addEventListener('focusin', function () { clearInterval(timer); });
  }
});
