document.querySelectorAll(".dropdown-toggle").forEach((btn) => {
  const menu = document.getElementById(btn.getAttribute("aria-controls"));

  function setOpen(open) {
    menu.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
  }

  btn.addEventListener("click", () => {
    setOpen(!menu.classList.contains("open"));
  });

  // Click anywhere else closes it
  document.addEventListener("click", (e) => {
    if (!btn.parentElement.contains(e.target)) setOpen(false);
  });

  // Escape closes it and returns focus to the button
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      setOpen(false);
      btn.focus();
    }
  });
});