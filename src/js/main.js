// Mobile menu toggle for the Module Kit header.
(function () {
  var btn = document.querySelector('.mk-menu-btn');
  var nav = document.getElementById('mk-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    }
  });
})();

// Footer year: set in the browser so the footer can stay pre-rendered and cached.
document.querySelectorAll('.mk-year').forEach((el) => { el.textContent = new Date().getFullYear(); });

// Header shadow once the page scrolls.
(function () {
  var header = document.querySelector('.mk-header');
  if (!header) return;
  var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();
