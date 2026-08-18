// One shared "discipline" filter for the homepage project list.
//
// The filter bar buttons and the case-study domain pill links (see the
// case-study pages) both point at the same URL hashes, e.g.
// #service-design. Whichever one you click, the hash changes — and this
// file reacts to that one hashchange event to do the actual filtering.
// That keeps both surfaces in sync without repeating the filtering logic.

(function () {
  var workSection = document.getElementById('work');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card[data-disciplines]'));
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var statusLine = document.querySelector('.filter-status');

  // Nothing to filter on this page — bail out quietly.
  if (!cards.length || !filterButtons.length) return;

  var validSlugs = filterButtons.map(function (btn) {
    return btn.dataset.filter;
  });

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function scrollToWork() {
    if (!workSection) return;
    workSection.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  // How many cards carry a given discipline. Used for the button counts
  // and the "Showing N projects" status line.
  function countFor(discipline) {
    return cards.filter(function (card) {
      return card.dataset.disciplines.split(' ').indexOf(discipline) !== -1;
    }).length;
  }

  // Fill in the real counts on load, e.g. "UX Design (3)", so the numbers
  // can never drift out of sync with the cards themselves.
  filterButtons.forEach(function (btn) {
    var discipline = btn.dataset.filter;
    if (discipline === 'all') return;
    var label = btn.textContent.replace(/\s*\(\d+\)\s*$/, '').trim();
    btn.textContent = label + ' (' + countFor(discipline) + ')';
  });

  function labelFor(discipline) {
    var match = filterButtons.filter(function (btn) {
      return btn.dataset.filter === discipline;
    })[0];
    return match ? match.textContent.replace(/\s*\(\d+\)\s*$/, '').trim() : discipline;
  }

  // The one function that actually shows/hides cards. Everything else in
  // this file just changes location.hash and lets the hashchange listener
  // below call this — so there's a single source of truth for "what's
  // currently filtered".
  function applyFilter(discipline) {
    var isAll = !discipline || validSlugs.indexOf(discipline) === -1 || discipline === 'all';
    var active = isAll ? 'all' : discipline;

    cards.forEach(function (card) {
      var matches = isAll || card.dataset.disciplines.split(' ').indexOf(discipline) !== -1;
      if (matches) {
        card.removeAttribute('hidden');
      } else {
        card.setAttribute('hidden', '');
      }
    });

    // Active state is marked with aria-pressed, which also drives the
    // underline/weight styling in styles.css — not colour alone.
    filterButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === active));
    });

    if (statusLine) {
      if (isAll) {
        statusLine.textContent = 'Showing all projects';
      } else {
        var shown = countFor(discipline);
        var noun = shown === 1 ? 'project' : 'projects';
        statusLine.textContent = 'Showing ' + shown + ' ' + labelFor(discipline).toLowerCase() + ' ' + noun;
      }
    }
  }

  // Reads whatever is currently in the URL hash and applies it.
  function applyFromHash() {
    applyFilter(location.hash.slice(1));
  }

  // Filter buttons don't have an href, so they update the hash by hand.
  // The hashchange listener further down does the actual filtering.
  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      location.hash = btn.dataset.filter === 'all' ? '' : btn.dataset.filter;
    });
  });

  window.addEventListener('hashchange', applyFromHash);

  // Apply whatever's in the URL on first load, so a deep link like
  // index.html#service-design (e.g. from a case-study pill) lands filtered
  // and scrolled to the right place.
  applyFromHash();
  if (location.hash && validSlugs.indexOf(location.hash.slice(1)) !== -1) {
    scrollToWork();
  }
})();
