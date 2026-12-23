(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      menuButton.setAttribute("aria-label", open ? "Abrir menu" : "Fechar menu");
      nav.classList.toggle("is-open", !open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
    }));
  }

  const art = document.querySelector(".hero-art");
  if (art && window.matchMedia("(pointer:fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const core = art.querySelector(".art-core");
    const orbitOne = art.querySelector(".orbit-one");
    const orbitTwo = art.querySelector(".orbit-two");
    art.addEventListener("pointermove", event => {
      const bounds = art.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      core.style.transform = `translate(${x * 17}px,${y * 17}px)`;
      orbitOne.style.transform = `translate(${x * -10}px,${y * -10}px) rotate(${x * 8}deg)`;
      orbitTwo.style.transform = `translate(${x * 12}px,${y * 12}px) rotate(${y * 8}deg)`;
    });
    art.addEventListener("pointerleave", () => {
      core.style.transform = orbitOne.style.transform = orbitTwo.style.transform = "";
    });
  }

  const revealTargets = document.querySelectorAll(".manifesto-content,.section-heading,.service-item,.principle-inner,.process-intro,.process-step,.about-mark,.about-copy,.contact-layout");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealTargets.forEach(element => element.classList.add("reveal"));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    revealTargets.forEach(element => observer.observe(element));
  }

  const form = document.querySelector("#contact-form");
  const note = document.querySelector("#form-note");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = encodeURIComponent("Contato pelo site — Grupo ESCARLATO");
    const body = encodeURIComponent(
      "Olá, Grupo ESCARLATO!\n\n" +
      "Meu nome: " + data.get("name") + "\n" +
      "Meu e-mail: " + data.get("email") + "\n\n" +
      "Sobre meu projeto:\n" + data.get("project")
    );
    if (note) note.textContent = "Abrindo seu aplicativo de e-mail…";
    window.location.href = "mailto:?subject=" + subject + "&body=" + body;
  });

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
})();