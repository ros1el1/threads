const menuButton = document.querySelector(".nav-toggle");
if (menuButton) {
  const header = menuButton.parentElement;
  const menuIsOpen = () => menuButton.getAttribute("aria-expanded") === "true";
  const closeMenu = () => menuButton.setAttribute("aria-expanded", "false");

  header.classList.add("menu-ready");
  menuButton.hidden = false;
  menuButton.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", String(!menuIsOpen()));
  });

  document.addEventListener("pointerdown", (event) => {
    if (menuIsOpen() && !header.contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuIsOpen() && header.contains(document.activeElement)) {
      closeMenu();
      menuButton.focus();
    }
  });
}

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

if (layers.length) {
  reduceMotion.addEventListener("change", syncParallax);
  syncParallax();
}

const dialog = document.querySelector(".project-dialog");
if (dialog && typeof dialog.showModal === "function") {
  const projects = [...document.querySelectorAll("[data-project]")];
  const dialogImage = dialog.querySelector("img");
  const dialogTitle = dialog.querySelector("#project-title");
  let currentProject = 0;

  function showProject(index) {
    currentProject = (index + projects.length) % projects.length;
    const project = projects[currentProject];
    dialogImage.src = project.href;
    dialogImage.alt = project.querySelector("img").alt;
    dialogTitle.textContent = project.querySelector(".project-name").textContent;
  }

  for (const [index, project] of projects.entries()) {
    project.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      showProject(index);
      dialog.showModal();
    });
  }

  dialog.querySelector(".next-project").addEventListener("click", () => showProject(currentProject + 1));
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showProject(currentProject + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });

  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;

    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
}
