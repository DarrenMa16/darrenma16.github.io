(function () {
  const images = document.querySelectorAll(
    ".feature-media img, .loop-steps img, .gallery-slide img"
  );
  if (!images.length) return;

  // Build the lightbox once and reuse it for every image
  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.setAttribute("aria-label", "Enlarged image");
  dialog.innerHTML =
    '<button class="lightbox-close" type="button" aria-label="Close">&times;</button>' +
    "<figure><img alt=''><figcaption></figcaption></figure>";
  document.body.appendChild(dialog);

  const bigImg = dialog.querySelector("img");
  const caption = dialog.querySelector("figcaption");

  function open(img) {
    bigImg.src = img.currentSrc || img.src;
    bigImg.alt = img.alt;

    const fig = img.closest("figure");
    const text = fig && fig.querySelector("figcaption");
    caption.textContent = text ? text.textContent.trim() : "";
    caption.hidden = !caption.textContent;

    document.documentElement.style.overflow = "hidden"; // stop page scrolling behind it
    dialog.showModal();
  }

  images.forEach((img) => {
    if (img.hasAttribute("data-no-zoom")) return;

    // Make images reachable and usable by keyboard
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", "Enlarge image: " + img.alt);

    img.addEventListener("click", () => open(img));
    img.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open(img);
      }
    });
  });

  // Click anywhere except the image itself to close
  dialog.addEventListener("click", (e) => {
    if (e.target !== bigImg) dialog.close();
  });

  dialog.addEventListener("close", () => {
    document.documentElement.style.overflow = "";
  });
})();