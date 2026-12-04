document.addEventListener('DOMContentLoaded', function () {
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var revealEls = document.querySelectorAll('.reveal');
  var statEls = document.querySelectorAll('.stat[data-count]');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function inView(el) {
    var r = el.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight;
    return r.top < vh - 60 && r.bottom > 0;
  }

  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    var num = el.querySelector('b') || el;
    var dur = 1400;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = Math.round(target * eased);
      num.textContent = val.toLocaleString('ru-RU') + suffix;
      if (p < 1) requestAnimationFrame(step);
      else num.textContent = target.toLocaleString('ru-RU') + suffix;
    }
    requestAnimationFrame(step);
  }

  if (reduced) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
    statEls.forEach(function (el) { var num = el.querySelector('b') || el; num.textContent = parseFloat(el.getAttribute('data-count')).toLocaleString('ru-RU') + (el.getAttribute('data-suffix') || ''); });
    return;
  }

  var statDone = new WeakMap();
  function onScroll() {
    revealEls.forEach(function (el) {
      if (!el.classList.contains('in') && inView(el)) el.classList.add('in');
    });
    statEls.forEach(function (el) {
      if (!statDone.get(el) && inView(el)) {
        statDone.set(el, true);
        animateCount(el);
      }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});