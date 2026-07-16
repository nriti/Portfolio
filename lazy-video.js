(function () {
  var videos = Array.from(document.querySelectorAll('video[data-src]'));
  if (!videos.length) return;

  if (!('IntersectionObserver' in window)) {
    videos.forEach(function (video) {
      video.src = video.dataset.src;
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        var video = entry.target;
        if (entry.isIntersecting) {
          if (!video.src) {
            video.src = video.dataset.src;
            video.load();
          }
          video.play().catch(function () {});
        } else {
          video.pause();
        }
      });
    },
    { rootMargin: '200px 0px', threshold: 0 }
  );

  videos.forEach(function (video) {
    observer.observe(video);
  });
})();
