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

  var hoverSelector = 'a, button, summary, .cs-domains .cs-pill';

  document.addEventListener('mouseover', function (e) {
    var card = e.target.closest('.card');
    if (card) {
      label.textContent = card.classList.contains('card-external') ? 'View the website' : 'View case study';
      dot.classList.add('is-card-hovering');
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
