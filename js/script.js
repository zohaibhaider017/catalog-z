// Catalog-Z — minimal JS
// Only job here: toggle the hero video play/pause button on the Videos page.
// Everything else (nav, layout, hover states) is pure CSS/Flexbox.

(function () {
  const video = document.getElementById("hero-video");
  const toggle = document.getElementById("video-toggle");

  if (!video || !toggle) return;

  toggle.addEventListener("click", function () {
    if (video.paused) {
      video.play();
      toggle.classList.remove("fa-play");
      toggle.classList.add("fa-pause");
    } else {
      video.pause();
      toggle.classList.remove("fa-pause");
      toggle.classList.add("fa-play");
    }
  });
})();
