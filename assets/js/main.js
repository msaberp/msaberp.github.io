(function () {
  var root = document.documentElement;

  // Theme toggle
  var toggle = document.getElementById('themeToggle');
  toggle.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  // Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Nav border on scroll
  var nav = document.querySelector('.nav');
  var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 10); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Rotating keywords
  var words = [
    'pathology foundation models',
    'INT4 quantization',
    'on-device AI',
    'attention-based MIL',
    'Core ML on iPhone'
  ];
  var el = document.getElementById('rotator');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (el && !reduce) {
    var i = 0;
    setInterval(function () {
      el.classList.add('out');
      setTimeout(function () {
        i = (i + 1) % words.length;
        el.textContent = words[i];
        el.classList.remove('out');
      }, 300);
    }, 2600);
  }

  // Reveal on scroll + active nav link
  var sections = document.querySelectorAll('.reveal');
  var links = {};
  document.querySelectorAll('.nav nav a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });

  if ('IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    sections.forEach(function (s) { revealObs.observe(s); });

    var activeObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var link = links[e.target.id];
        if (link && e.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove('active'); });
          link.classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('section[id]').forEach(function (s) { activeObs.observe(s); });
  } else {
    sections.forEach(function (s) { s.classList.add('in'); });
  }
})();
