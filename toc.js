(function () {
  var toc = document.querySelector('.cs-toc');
  if (!toc) return;

  var sections = Array.from(document.querySelectorAll('.cs-content > .cs-section[id]'));
  if (!sections.length) return;

  var nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Sections on this page');

  var links = sections.map(function (section) {
    var eyebrow = section.querySelector('.cs-eyebrow');
    var label = eyebrow ? eyebrow.textContent : section.id;

    var link = document.createElement('a');
    link.href = '#' + section.id;
    link.textContent = label;
    nav.appendChild(link);
    return link;
  });

  toc.appendChild(nav);

  if (!('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        var index = sections.indexOf(entry.target);
        if (index === -1) return;
        if (entry.isIntersecting) {
          links.forEach(function (link) {
            link.classList.remove('is-active');
          });
          links[index].classList.add('is-active');
        }
      });
    },
    { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
})();
