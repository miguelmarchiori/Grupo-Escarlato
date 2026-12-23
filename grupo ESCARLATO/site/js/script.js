(() => {
  const toggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".navigation");
  function closeMenu() {
    navigation?.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  }
  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    navigation?.classList.toggle("open", !open);
    toggle.setAttribute("aria-expanded", String(!open));
  });
  navigation?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && toggle?.getAttribute("aria-expanded") === "true") {
      closeMenu();
      toggle.focus();
    }
  });
  matchMedia("(min-width: 761px)").addEventListener("change", closeMenu);
  const artwork = document.querySelector(".artwork");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  if (artwork && matchMedia("(pointer: fine)").matches) {
    artwork.addEventListener("pointermove", event => {
      if (reducedMotion.matches) return;
      const bounds = artwork.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      artwork.style.setProperty("--tilt-x", (-y * 8) + "deg");
      artwork.style.setProperty("--tilt-y", (x * 8) + "deg");
    });
    artwork.addEventListener("pointerleave", () => {
      artwork.style.removeProperty("--tilt-x");
      artwork.style.removeProperty("--tilt-y");
    });
  }
  const artButtons = [...document.querySelectorAll("[data-art-button]")];
  const scenes = [...document.querySelectorAll("[data-art]")];
  const artLink = document.querySelector(".play-link");
  const destinations = [
    ["#institucional", "Conhecer site institucional"],
    ["#comercial", "Conhecer site comercial"],
    ["#apresentacao", "Conhecer página de apresentação"]
  ];
  artButtons.forEach(button => button.addEventListener("click", () => {
    const selected = button.dataset.artButton;
    artButtons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    scenes.forEach(scene => scene.classList.toggle("active", scene.dataset.art === selected));
    const destination = destinations[Number(selected)];
    if (artLink && destination) {
      artLink.setAttribute("href", destination[0]);
      artLink.textContent = destination[1];
    }
  }));
  const project = document.querySelector("#project");
  let suggested = "";
  document.querySelectorAll("[data-service]").forEach(link => {
    link.addEventListener("click", () => {
      if (!project) return;
      if (!project.value.trim() || project.value === suggested) {
        suggested = "Interesse em " + link.dataset.service + ".";
        project.value = suggested;
      }
    });
  });
  const form = document.querySelector("#contact-form");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = encodeURIComponent("Contato pelo site — Grupo ESCARLATO");
    const body = encodeURIComponent("Nome: " + data.get("name") + "\nE-mail: " + data.get("email") + "\n\nProjeto:\n" + data.get("project"));
    location.href = "mailto:?subject=" + subject + "&body=" + body;
  });
})();
