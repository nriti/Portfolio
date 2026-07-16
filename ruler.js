(function () {
  var container = document.getElementById('ruler');
  if (!container) return;

  var HEIGHT = 28;
  var MINOR_STEP = 10;
  var MEDIUM_STEP = 50;
  var MAJOR_STEP = 100;

  function build() {
    var width = container.clientWidth || window.innerWidth;
    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + width + ' ' + HEIGHT);
    svg.setAttribute('width', width);
    svg.setAttribute('height', HEIGHT);
    svg.setAttribute('preserveAspectRatio', 'none');

    var fragment = document.createDocumentFragment();

    for (var x = 0; x <= width; x += MINOR_STEP) {
      var isMajor = x % MAJOR_STEP === 0;
      var isMedium = x % MEDIUM_STEP === 0;
      var tickHeight = isMajor ? 16 : (isMedium ? 10 : 6);

      var line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', x + 0.5);
      line.setAttribute('x2', x + 0.5);
      line.setAttribute('y1', HEIGHT);
      line.setAttribute('y2', HEIGHT - tickHeight);
      fragment.appendChild(line);

      if (isMajor && x > 0) {
        var text = document.createElementNS(svgNS, 'text');
        text.setAttribute('x', x + 4);
        text.setAttribute('y', 11);
        text.textContent = String(x);
        fragment.appendChild(text);
      }
    }

    svg.appendChild(fragment);
    container.innerHTML = '';
    container.appendChild(svg);
  }

  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(build, 120);
  });

  build();
})();
