(function () {
  if (!window.matchMedia('(pointer: fine)').matches) return;

  var dot = document.createElement('div');
  dot.className = 'cursor-dot';
  dot.innerHTML = '<span class="cursor-label">View case study</span>';
  document.body.appendChild(dot);
  document.body.classList.add('has-custom-cursor');

  var label = dot.querySelector('.cursor-label');

  window.addEventListener('mousemove', function (e) {
    dot.style.left = e.clientX + 'px';
    dot.style.top = e.clientY + 'px';
    dot.classList.add('is-visible');
  });

  document.addEventListener('mouseleave', function () {
    dot.classList.remove('is-visible');
  });

  // Linked domain pills are real <a> tags, so plain "a" already covers them.
  // Grey (unlinked) domain pills are plain <span>s, so they're correctly
  // left out here — hovering one won't fade the cursor, since there's
  // nothing to click.
  var hoverSelector = 'a, button, summary';

  // Filter buttons keep the cursor fully visible on hover, instead of
  // fading to 20% opacity like other links — otherwise they'd be hard to
  // see while you're choosing one.
  var noFadeSelector = '.filter-btn';

  document.addEventListener('mouseover', function (e) {
    var card = e.target.closest('.card');
    if (card) {
      label.textContent = card.classList.contains('card-external') ? 'View the website' : 'View case study';
      dot.classList.add('is-card-hovering');
    } else if (e.target.closest(noFadeSelector)) {
      // no fade — leave the cursor as-is
    } else if (e.target.closest(hoverSelector)) {
      dot.classList.add('is-hovering');
    }
  });

  document.addEventListener('mouseout', function (e) {
    if (e.target.closest('.card')) {
      dot.classList.remove('is-card-hovering');
    } else if (e.target.closest(hoverSelector)) {
      dot.classList.remove('is-hovering');
    }
  });
})();
