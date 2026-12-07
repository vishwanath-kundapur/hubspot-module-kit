// Monthly / yearly switch for every pricing table on the page.
document.querySelectorAll('[data-mk-pricing]').forEach(function (section) {
  var buttons = section.querySelectorAll('[data-period-btn]');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var period = btn.getAttribute('data-period-btn');
      section.setAttribute('data-period', period);
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      section.querySelectorAll('.mk-plan__amount').forEach(function (el) {
        var value = el.getAttribute('data-' + period);
        if (value !== null) el.textContent = value;
      });
    });
  });
});
