// Sample C: Spirit Level Works. Sample design for a made-up business.
// The page works without this file; it only adds motion and the WhatsApp form.

(function () {
  window.plwReady = true; // tells the failsafe in index.html that this script started
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STEP = 80; // ms between staggered items

  // ---------- Sticky header shadow ----------
  var header = document.querySelector('.site-header');
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---------- Reveal ----------
  function show(el, delay) {
    el.style.transitionDelay = delay + 'ms';
    el.classList.add('in');
    // after the entrance, clear the delay so hover effects respond at once
    window.setTimeout(function () {
      el.style.transitionDelay = '';
      el.classList.add('done');
    }, delay + 900);
  }

  var heroItems = document.querySelectorAll('[data-hero]');
  var otherItems = document.querySelectorAll('.rv:not([data-hero])');
  var steps = document.getElementById('steps');

  if (reduced || !('IntersectionObserver' in window)) {
    heroItems.forEach(function (el) { el.classList.add('in', 'done'); });
    otherItems.forEach(function (el) { el.classList.add('in', 'done'); });
    steps.classList.add('in');
  } else {
    // hero: one after another
    heroItems.forEach(function (el, i) {
      window.setTimeout(function () { show(el, 0); }, 120 + i * STEP);
    });

    // cards, form: stagger inside the group that enters the screen
    var io = new IntersectionObserver(function (entries) {
      var batch = entries.filter(function (e) { return e.isIntersecting; });
      batch.forEach(function (e, i) {
        show(e.target, i * STEP);
        io.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    otherItems.forEach(function (el) { io.observe(el); });

    // timeline: draws once
    var tio = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        steps.classList.add('in');
        tio.disconnect();
      }
    }, { threshold: 0.3 });
    tio.observe(steps);
  }

  // ---------- Pointer tilt on the Site Standards card (desktop only) ----------
  var tilt = document.getElementById('tilt');
  var canTilt = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced;
  if (tilt && canTilt) {
    tilt.addEventListener('pointermove', function (e) {
      var r = tilt.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.transform = 'rotateX(' + (-y * 6).toFixed(2) + 'deg) rotateY(' + (x * 6).toFixed(2) + 'deg)';
    });
    tilt.addEventListener('pointerleave', function () {
      tilt.style.transform = '';
    });
  }

  // ---------- Select trade ----------
  var job = document.getElementById('job');
  var formCard = document.getElementById('form-card');

  document.querySelectorAll('.pick').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      job.value = link.getAttribute('data-trade');
      document.getElementById('visit').scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'start'
      });
      if (!reduced) {
        formCard.classList.remove('pulse');
        void formCard.offsetWidth; // restart the animation
        formCard.classList.add('pulse');
      }
    });
  });

  // ---------- Form -> WhatsApp message (no number: the visitor picks the chat) ----------
  var form = document.getElementById('visit-form');
  var submit = document.getElementById('submit');
  submit.disabled = false;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var area = document.getElementById('area').value.trim();
    var details = document.getElementById('details').value.trim();
    var urgency = form.querySelector('input[name="urgency"]:checked');

    var lines = ['Hello Spirit Level Works, I would like to request a site visit.'];
    lines.push('Job type: ' + job.value);
    if (area) lines.push('Area: ' + area);
    if (urgency) lines.push('Urgency: ' + urgency.value);
    if (details) lines.push('Details: ' + details);

    var url = 'https://wa.me/?text=' + encodeURIComponent(lines.join('\n'));
    window.open(url, '_blank', 'noopener');
  });
})();
