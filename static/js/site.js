// Site behaviour: contact drawer, accessible tabs, resource filters and Meta event hooks.
(function () {
  // Meta Pixel / CAPI hook. Sends only when a Meta Pixel (fbq) is installed; otherwise a no-op.
  function track(name, data) {
    if (typeof window.fbq === 'function') window.fbq('trackCustom', name, data || {});
    if (typeof window.gtag === 'function') window.gtag('event', name, data || {});
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-meta-event]');
    if (el) track(el.getAttribute('data-meta-event'), { href: el.getAttribute('href'), page: location.pathname });
  });

  // ViewContent events: 45s dwell or 60% scroll, once per page.
  var main = document.getElementById('main-content');
  var view = main && main.getAttribute('data-meta-view');
  if (view) {
    var fired = false;
    var fire = function () { if (!fired) { fired = true; track(view, { page: location.pathname }); } };
    setTimeout(fire, 45000);
    addEventListener('scroll', function () {
      var h = document.documentElement;
      if ((h.scrollTop + innerHeight) / h.scrollHeight >= 0.6) fire();
    }, { passive: true });
  }

  // Contact drawer (Talk to Us).
  var drawer = document.getElementById('contact-drawer');
  var opener = null;
  document.querySelectorAll('[data-open-contact]').forEach(function (b) {
    b.addEventListener('click', function () {
      opener = b;
      var m = b.closest('details'); if (m) m.open = false;
      if (drawer.showModal) drawer.showModal(); else drawer.setAttribute('open', '');
    });
  });
  if (drawer) {
    drawer.querySelector('[data-close-contact]').addEventListener('click', function () { drawer.close(); });
    drawer.addEventListener('click', function (e) { if (e.target === drawer) drawer.close(); });
    drawer.addEventListener('close', function () { if (opener) opener.focus(); });
  }

  // Generic WAI-ARIA tabs with ArrowLeft/ArrowRight/Home/End.
  function setupTablist(list, select) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    list.addEventListener('keydown', function (e) {
      var i = tabs.indexOf(document.activeElement); if (i < 0) return;
      var n = e.key === 'ArrowRight' ? (i + 1) % tabs.length : e.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1;
      if (n < 0) return;
      e.preventDefault(); tabs[n].focus(); select(tabs[n], true);
    });
    tabs.forEach(function (t) { t.addEventListener('click', function () { select(t, true); }); });
    return tabs;
  }
  function mark(tabs, tab) {
    tabs.forEach(function (t) { var on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
  }

  // Security roadmap tabs. Both panels stay in the DOM (and visible without JS) so crawlers index both.
  document.querySelectorAll('[data-tabs]').forEach(function (root) {
    root.classList.add('js-tabs');
    var ev = root.getAttribute('data-meta-event-tab');
    var tabs;
    function select(tab, user) {
      mark(tabs, tab);
      tabs.forEach(function (t) { document.getElementById(t.getAttribute('aria-controls')).classList.toggle('is-hidden', t !== tab); });
      if (user) { history.replaceState(null, '', '#' + tab.getAttribute('aria-controls')); if (ev) track(ev, { tab: tab.getAttribute('aria-controls') }); }
    }
    tabs = setupTablist(root.querySelector('[role="tablist"]'), select);
    var initial = tabs.filter(function (t) { return '#' + t.getAttribute('aria-controls') === location.hash; })[0] || tabs[0];
    select(initial, false);
    if (initial !== tabs[0]) root.scrollIntoView();
  });

  // Resource category filter (?category=blogs|use-cases|guides|docs).
  document.querySelectorAll('[data-filter]').forEach(function (root) {
    var cards = root.querySelectorAll('[data-category]');
    var panel = root.querySelector('[role="tabpanel"]');
    var tabs;
    function select(tab, user) {
      mark(tabs, tab);
      var cat = tab.getAttribute('data-filter-cat');
      cards.forEach(function (c) { c.hidden = cat !== 'all' && c.getAttribute('data-category') !== cat; });
      panel.setAttribute('aria-labelledby', tab.id);
      if (user) { var u = new URL(location.href); if (cat === 'all') u.searchParams.delete('category'); else u.searchParams.set('category', cat); history.replaceState(null, '', u); }
    }
    tabs = setupTablist(root.querySelector('[role="tablist"]'), select);
    var q = new URLSearchParams(location.search).get('category');
    select(tabs.filter(function (t) { return t.getAttribute('data-filter-cat') === q; })[0] || tabs[0], false);
  });
})();
