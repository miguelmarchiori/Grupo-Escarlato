
document.addEventListener("DOMContentLoaded", () => {

    // FOLD TEXT

    document.querySelectorAll(".fold-text").forEach(root => {
        const text = root.dataset.text || root.textContent.trim();
        const split = root.dataset.split || "char";
        const hinge = root.dataset.hinge || "top";
        const trigger = root.dataset.trigger || "mount";

        const duration = 520;
        const stagger = 14;
        const angle = 78;

        const hinges = {
            top: ["X", -1],
            bottom: ["X", 1],
            left: ["Y", 1],
            right: ["Y", -1]
        };

        const [axis, sign] = hinges[hinge] || hinges.top;

        const clamp = (value, min, max) =>
            Math.min(max, Math.max(min, value));

        const ease = value => 1 - Math.pow(1 - value, 3);

        root.setAttribute("aria-label", text);

        const visual = document.createElement("span");
        visual.className = "fold-text-visual";
        visual.setAttribute("aria-hidden", "true");

        const pieces = [];

        function addPiece(content, container) {
            const segment = document.createElement("span");
            segment.className = "fold-text-segment";

            const piece = document.createElement("span");
            piece.className = "fold-text-piece";
            piece.dataset.hinge = hinge;
            piece.dataset.text = content;
            piece.textContent = content;

            segment.appendChild(piece);
            container.appendChild(segment);

            pieces.push(piece);
        }

        function build() {
            if (split === "line") {
                text.split("\n").forEach(line => {
                    const container = document.createElement("span");
                    container.className = "fold-text-segment";
                    container.style.display = "block";

                    visual.appendChild(container);
                    addPiece(line || "\u00A0", container);
                });
                return;
            }

            text.split(/(\s+)/).forEach(part => {
                if (!part) return;

                if (/^\s+$/.test(part)) {
                    visual.appendChild(document.createTextNode(part));
                    return;
                }

                if (split === "word") {
                    addPiece(part, visual);
                    return;
                }

                const word = document.createElement("span");
                word.className = "fold-text-word";

                Array.from(part).forEach(char => {
                    addPiece(char, word);
                });

                visual.appendChild(word);
            });
        }

        build();

        root.textContent = "";
        root.appendChild(visual);

        function render(elapsed) {
            pieces.forEach((piece, index) => {
                const progress = clamp(
                    (elapsed - index * stagger) / duration,
                    0,
                    1
                );

                const opened = ease(progress);
                const rotation = sign * (1 - opened) * angle;

                piece.style.opacity = opened;
                piece.style.transform =
                    `rotate${axis}(${rotation}deg)`;

                piece.style.setProperty(
                    "--fold-crease",
                    0.55 * (1 - opened)
                );
            });
        }

        function animate() {
            const start = performance.now();
            const total = duration + stagger * pieces.length;

            function frame(now) {
                const elapsed = clamp(now - start, 0, total);
                render(elapsed);

                if (elapsed < total) {
                    requestAnimationFrame(frame);
                }
            }

            requestAnimationFrame(frame);
        }

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            pieces.forEach(piece => {
                piece.style.opacity = "1";
                piece.style.transform = "none";
            });
            return;
        }

        if (trigger === "hover") {
            render(0);
            root.addEventListener("mouseenter", animate);
        } else if (trigger === "scroll") {
            render(0);

            const observer = new IntersectionObserver(entries => {
                if (entries[0].isIntersecting) {
                    animate();
                    observer.disconnect();
                }
            });

            observer.observe(root);
        } else {
            render(0);
            animate();
        }
    });


    // FORMULÁRIO DE CONTATO

    const contactForm = document.querySelector("#contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();

            if (!contactForm.reportValidity()) {
                return;
            }

            const notice = document.querySelector("#formNotice");

            notice.textContent =
                "Seus dados foram preenchidos. O formulário ainda precisa ser conectado ao canal oficial da ESCARLATO.";

            notice.style.color = "#9A0101";
        });
    }

});
