const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const layers = document.querySelectorAll("[data-parallax]");
let frame = 0;

function updateParallax() {
  const offset = Math.min(window.scrollY, 600);
  for (const layer of layers) {
    layer.style.setProperty("--parallax-y", `${offset * Number(layer.dataset.parallax)}px`);
  }
  frame = 0;
}

function scheduleParallax() {
  if (frame === 0) frame = window.requestAnimationFrame(updateParallax);
}

function syncParallax() {
  if (reduceMotion.matches) {
    window.removeEventListener("scroll", scheduleParallax);
    window.cancelAnimationFrame(frame);
    frame = 0;
    for (const layer of layers) layer.style.removeProperty("--parallax-y");
  } else {
    window.addEventListener("scroll", scheduleParallax, { passive: true });
    scheduleParallax();
  }
}

reduceMotion.addEventListener("change", syncParallax);
syncParallax();

const dialog = document.querySelector(".project-dialog");
if (dialog && typeof dialog.showModal === "function") {
  const dialogImage = dialog.querySelector("img");
  const dialogTitle = dialog.querySelector("#project-title");

  for (const project of document.querySelectorAll("[data-project]")) {
    project.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      dialogImage.src = project.href;
      dialogImage.alt = project.querySelector("img").alt;
      dialogTitle.textContent = project.querySelector(".project-name").textContent;
      dialog.showModal();
    });
  }

  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;

    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
}
