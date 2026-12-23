document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Atualiza o ano sem deixar o rodapé desatualizado.
  document.querySelectorAll("[data-current-year]").forEach(element => {
    element.textContent = String(new Date().getFullYear());
  });

  // Menu compacto: estados visuais, ARIA, Escape e fechamento ao navegar.
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#primary-navigation");
  const header = document.querySelector(".header");

  if (menuButton && navigation) {
    const label = menuButton.querySelector(".menu-toggle__label");

    const setMenuOpen = open => {
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Fechar navegação" : "Abrir navegação");
      navigation.classList.toggle("is-open", open);

      if (label) {
        label.textContent = open ? "FECHAR" : "MENU";
      }
    };

    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    navigation.addEventListener("click", event => {
      if (event.target.closest("a")) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", event => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";

      if (event.key === "Escape" && isOpen) {
        setMenuOpen(false);
        menuButton.focus();
      }
    });

    document.addEventListener("pointerdown", event => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";

      if (isOpen && header && !header.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) {
        setMenuOpen(false);
      }
    });
  }

  // O briefing é preparado apenas no navegador. Nenhum dado é transmitido.
  const form = document.querySelector("#briefingForm");

  if (form) {
    const fields = document.querySelector("#briefingFields");
    const result = document.querySelector("#briefingResult");
    const output = document.querySelector("#briefingOutput");
    const status = document.querySelector("#briefingStatus");
    const copyButton = document.querySelector("#copyBriefing");
    const copyStatus = document.querySelector("#copyStatus");

    if (fields) {
      fields.disabled = false;
    }

    // Links dos formatos preenchem o tipo de projeto no briefing.
    const requestedType = new URLSearchParams(window.location.search).get("tipo");
    const projectTypeField = form.elements.namedItem("projectType");

    if (
      requestedType &&
      projectTypeField &&
      Array.from(projectTypeField.options).some(option => option.value === requestedType)
    ) {
      projectTypeField.value = requestedType;
    }

    const getValue = name => {
      const field = form.elements.namedItem(name);
      return field ? field.value.trim() : "";
    };

    form.addEventListener("submit", event => {
      event.preventDefault();

      const requiredFields = Array.from(form.querySelectorAll("[required]"));
      let firstInvalid = null;

      requiredFields.forEach(field => {
        const valid = field.checkValidity();
        field.setAttribute("aria-invalid", String(!valid));

        if (!valid && !firstInvalid) {
          firstInvalid = field;
        }
      });

      if (firstInvalid) {
        if (status) {
          status.textContent = "Confira os campos obrigatórios para montar o briefing.";
        }

        firstInvalid.focus();
        form.reportValidity();
        return;
      }

      const company = getValue("company") || "Não informado";
      const projectType = getValue("projectType");
      const goal = getValue("goal");
      const details = getValue("details");

      const briefing = [
        "Olá! Gostaria de conversar sobre um projeto com o Grupo ESCARLATO.",
        "",
        `Empresa: ${company}`,
        `Tipo de projeto: ${projectType}`,
        `Objetivo principal: ${goal}`,
        "",
        "Sobre o projeto:",
        details,
        "",
        "Gostaria de entender o escopo, o prazo e o investimento."
      ].join("\n");

      if (output) {
        output.value = briefing;
      }

      if (result) {
        result.hidden = false;
      }

      if (status) {
        status.textContent = "Briefing montado neste navegador. Agora você pode copiar o texto abaixo.";
      }

      if (copyStatus) {
        copyStatus.textContent = "O texto ainda não foi enviado. Copie e guarde a mensagem para usar quando o atendimento estiver disponível.";
      }

      if (result) {
        result.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "nearest"
        });
      }
    });

    form.querySelectorAll("input, select, textarea").forEach(field => {
      field.addEventListener("input", () => {
        if (field.checkValidity()) {
          field.removeAttribute("aria-invalid");
        }
      });

      field.addEventListener("change", () => {
        if (field.checkValidity()) {
          field.removeAttribute("aria-invalid");
        }
      });
    });

    if (copyButton && output) {
      copyButton.addEventListener("click", async () => {
        if (!output.value.trim()) {
          if (copyStatus) {
            copyStatus.textContent = "Monte o briefing antes de copiar.";
          }
          return;
        }

        try {
          if (!navigator.clipboard || !navigator.clipboard.writeText) {
            throw new Error("Clipboard API indisponível");
          }

          await navigator.clipboard.writeText(output.value);

          if (copyStatus) {
            copyStatus.textContent = "Briefing copiado. Você pode colar o texto onde preferir.";
          }
        } catch (error) {
          output.focus();
          output.select();

          if (copyStatus) {
            copyStatus.textContent = "A cópia automática não está disponível neste navegador. O texto foi selecionado: use Ctrl+C ou o comando Copiar.";
          }
        }
      });
    }
  }
});