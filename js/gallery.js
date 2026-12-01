document.querySelectorAll(".gallery").forEach((gallery) => {
  const track = gallery.querySelector(".gallery-track");
  const slides = track.querySelectorAll(".gallery-slide");
  const prev = gallery.querySelector(".gallery-prev");
  const next = gallery.querySelector(".gallery-next");
  const count = gallery.parentElement.querySelector(".gallery-count");

  function index() {
    return Math.round(track.scrollLeft / track.clientWidth);
  }

  function update() {
    const i = index();
    prev.disabled = i <= 0;
    next.disabled = i >= slides.length - 1;
    if (count) count.textContent = (i + 1) + " / " + slides.length;
  }

  prev.addEventListener("click", () => track.scrollBy({ left: -track.clientWidth }));
  next.addEventListener("click", () => track.scrollBy({ left: track.clientWidth }));

  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
});