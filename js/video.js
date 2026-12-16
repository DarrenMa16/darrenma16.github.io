function fmt(s) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60).toString().padStart(2, "0");
  return m + ":" + sec;
}

document.querySelectorAll(".video-embed").forEach((wrap) => {
  const video = wrap.querySelector("video");
  if (!video) return;

  const bigBtn = wrap.querySelector(".video-play");
  const toggle = wrap.querySelector(".video-toggle");
  const seek = wrap.querySelector(".video-seek");
  const time = wrap.querySelector(".video-time");
  const fs = wrap.querySelector(".video-fs");

  wrap.classList.add("is-paused");

  function togglePlay() {
    if (video.paused) video.play();
    else video.pause();
  }

  bigBtn.addEventListener("click", togglePlay);
  toggle.addEventListener("click", togglePlay);
  video.addEventListener("click", togglePlay);

  video.addEventListener("play", () => {
    bigBtn.hidden = true;
    wrap.classList.remove("is-paused");
    toggle.textContent = "❚❚";
    toggle.setAttribute("aria-label", "Pause");
  });

  function showPaused() {
    bigBtn.hidden = false;
    wrap.classList.add("is-paused");
    toggle.textContent = "▶";
    toggle.setAttribute("aria-label", "Play");
  }
  video.addEventListener("pause", showPaused);
  video.addEventListener("ended", showPaused);

  video.addEventListener("timeupdate", () => {
    if (video.duration) seek.value = (video.currentTime / video.duration) * 100;
    time.textContent = fmt(video.currentTime);
  });

  seek.addEventListener("input", () => {
    if (video.duration) video.currentTime = (seek.value / 100) * video.duration;
  });

  fs.addEventListener("click", () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else if (wrap.requestFullscreen) {
      wrap.requestFullscreen();
    } else if (video.webkitEnterFullscreen) {   // iPhone Safari
      video.webkitEnterFullscreen();
    }
  });
});