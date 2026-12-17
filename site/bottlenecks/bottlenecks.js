(function () {
  var tocDetails = document.getElementById('toc-details');
  var lastClick = null; // the link just chosen wins while the page scrolls to it
  var desktop = window.matchMedia('(min-width: 1000px)');

  // Desktop: the contents list is always visible as a sidebar. Small screens: collapsed by default.
  function syncToc() { tocDetails.open = desktop.matches; }
  syncToc();
  desktop.addEventListener('change', syncToc);

  // Open a collapsed subsection (and any collapsed parent) when it is linked to.
  function openTarget(id) {
    var el = id && document.getElementById(id);
    for (var n = el; n; n = n.parentElement) {
      if (n.tagName === 'DETAILS' && n !== tocDetails) n.open = true;
    }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    openTarget(a.getAttribute('href').slice(1));
    // On small screens, fold the contents list away after a choice.
    if (!desktop.matches && tocDetails.contains(a)) tocDetails.open = false;
    lastClick = { id: a.getAttribute('href').slice(1), t: Date.now() };
  });
  window.addEventListener('hashchange', function () { openTarget(location.hash.slice(1)); });
  if (location.hash) {
    openTarget(location.hash.slice(1));
    var t = document.getElementById(location.hash.slice(1));
    if (t) t.scrollIntoView();
  }

  // Highlight the section currently on screen in the contents list.
  if (!('IntersectionObserver' in window)) return;
  var links = {};
  document.querySelectorAll('.toc a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  var targets = Object.keys(links).map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var visible = new Set();
  function paint() {
    // The topmost visible target wins; fall back to the last one scrolled past.
    var current = null;
    targets.forEach(function (t) {
      if (t.getBoundingClientRect().top < window.innerHeight * 0.35) current = t;
    });
    if (!current) current = targets[0];
    // Right after a click, or when the page bottoms out before the target reaches the top,
    // highlight the link that was chosen if it is on screen.
    if (lastClick) {
      var el = document.getElementById(lastClick.id), r = el && el.getBoundingClientRect();
      var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      var onScreen = r && r.top >= 0 && r.top < window.innerHeight;
      if (onScreen && (atBottom || Date.now() - lastClick.t < 1500)) current = el;
      else if (!onScreen && Date.now() - lastClick.t > 1500) lastClick = null;
    }
    Object.keys(links).forEach(function (id) { links[id].classList.remove('active', 'in-section'); });
    var a = links[current.id];
    a.classList.add('active');
    var parent = a.parentElement.parentElement.closest('li');
    if (parent) parent.firstElementChild.classList.add('in-section');
  }
  var io = new IntersectionObserver(function () { paint(); }, { rootMargin: '0px 0px -60% 0px', threshold: [0, 1] });
  targets.forEach(function (t) { io.observe(t); });
  window.addEventListener('scroll', function () { window.requestAnimationFrame(paint); }, { passive: true });
  paint();
})();
