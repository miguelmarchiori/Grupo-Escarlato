document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Navegação compacta em telas menores.
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#primary-navigation");

  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    };

    menuButton.addEventListener("click", () => {
      const expanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!expanded));
      navigation.classList.toggle("is-open", !expanded);
    });

    navigation.addEventListener("click", event => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMenu();
        menuButton.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  // Revelações discretas: uma única vez, sem esconder conteúdo de leitores sem suporte.
  const revealTargets = document.querySelectorAll(
    ".intro-section, .services-section .section-topline, .service-card, .differentiators-title, .differentiators-list article, .process-grid article, .page-hero, .about-overview, .mission-grid article, .values-grid article, .contact-intro, .contact-form-area"
  );

  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    revealTargets.forEach(element => {
      element.classList.add("reveal-ready");
      observer.observe(element);
    });
  }

  // Efeito magnético sutil apenas em ponteiro preciso; não altera a área clicável.
  if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll("[data-magnet]").forEach(element => {
      element.addEventListener("pointermove", event => {
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.06;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.08;
        element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      element.addEventListener("pointerleave", () => {
        element.style.transform = "";
      });
    });
  }

  // Formulário: validação e preparação transparente até configurar o canal oficial.
  const form = document.querySelector("#contactForm");
  if (form) {
    const notice = document.querySelector("#formNotice");
    const button = document.querySelector("#foldSend");
    const label = button?.querySelector(".fold-send__label");
    const status = button?.querySelector(".fold-send__sr");

    form.addEventListener("submit", event => {
      event.preventDefault();
      const requiredFields = [...form.querySelectorAll("[required]")];
      let firstInvalid = null;

      requiredFields.forEach(field => {
        const valid = field.checkValidity();
        field.setAttribute("aria-invalid", String(!valid));
        if (!valid && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        notice.textContent = "Confira os campos destacados antes de continuar.";
        notice.dataset.state = "error";
        firstInvalid.focus();
        form.reportValidity();
        return;
      }

      // O destino de atendimento será configurado quando a ESCARLATO fornecer seu contato oficial.
      notice.textContent = "Dados validados. Falta configurar o canal oficial de recebimento para concluir o envio.";
      notice.dataset.state = "error";
      if (label) label.textContent = "Canal não configurado";
      if (status) status.textContent = "Canal de recebimento ainda não configurado";
      if (button) {
        button.disabled = true;
        button.setAttribute("aria-label", "Canal de recebimento não configurado");
      }
    });

    form.querySelectorAll("input,textarea,select").forEach(field => {
      field.addEventListener("input", () => {
        if (field.checkValidity()) field.removeAttribute("aria-invalid");
      });
      field.addEventListener("change", () => {
        if (field.checkValidity()) field.removeAttribute("aria-invalid");
      });
    });
  }
});
