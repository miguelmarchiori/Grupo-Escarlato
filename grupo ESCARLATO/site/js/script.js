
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


    // FORMULÁRIO DE CONTATO + FOLDSEND NATIVO

    const contactForm = document.querySelector("#contactForm");

    if (contactForm) {
        const sendButton = document.querySelector("#foldSend");
        const notice = document.querySelector("#formNotice");
        const label = sendButton.querySelector(".fold-send__label");
        const status = sendButton.querySelector(".fold-send__sr");
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let locked = false;
        let resetTimer;

        const resetButton = () => {
            sendButton.dataset.state = "ready";
            sendButton.disabled = false;
            sendButton.setAttribute("aria-label", "Preparar mensagem");
            label.textContent = "Preparar mensagem";
            status.textContent = "";
            locked = false;
        };

        contactForm.addEventListener("submit", event => {
            event.preventDefault();
            if (!contactForm.reportValidity() || locked) return;

            locked = true;
            clearTimeout(resetTimer);
            sendButton.disabled = true;
            sendButton.dataset.state = "fold";
            sendButton.setAttribute("aria-label", "Preparando dados");
            status.textContent = "Preparando dados";
            notice.textContent = "Validando os dados do formulário...";
            notice.style.color = "#909595";

            const finishPreparation = () => {
                sendButton.dataset.state = "done";
                sendButton.setAttribute("aria-label", "Dados preparados");
                label.textContent = "Dados preparados";
                status.textContent = "Dados preparados";
                notice.textContent = "Dados validados. O envio ainda não foi realizado: conecte um canal oficial de atendimento para concluir o formulário.";
                notice.style.color = "#909595";
                resetTimer = window.setTimeout(resetButton, 2100);
            };

            if (reduceMotion) {
                finishPreparation();
                return;
            }

            window.setTimeout(() => {
                sendButton.dataset.state = "fly";
                window.setTimeout(finishPreparation, 570);
            }, 480);
        });
    }


    // SCROLL EXPAND — EXPANSÃO DA MÍDIA CONFORME A ROLAGEM

    document.querySelectorAll("[data-scroll-expand]").forEach(root => {
        const track = root.querySelector(".scroll-expand__track");
        const stage = root.querySelector(".scroll-expand__stage");
        const frame = root.querySelector(".scroll-expand__frame");
        const media = root.querySelector(".scroll-expand__media");
        const title = root.querySelector(".scroll-expand__title");
        const overlay = root.querySelector(".scroll-expand__overlay");
        const scrim = root.querySelector(".scroll-expand__scrim");
        const hint = root.querySelector(".scroll-expand__hint");

        if (!track || !stage || !frame || !media) return;

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const settings = {
            startWidth: 42,
            startHeight: 58,
            startRadius: 24,
            endRadius: 0,
            mediaZoom: 1.18,
            scrollDistance: 1.15,
            holdDistance: .28,
            smoothing: .11,
            overlayScrim: .48
        };

        let stageHeight = 0;
        let current = 0;
        let target = 0;
        let raf = 0;
        let lastTime = 0;

        const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
        const smoothstep = (a, b, value) => {
            const t = clamp((value - a) / (b - a || 1e-6), 0, 1);
            return t * t * (3 - 2 * t);
        };

        const measure = () => {
            stageHeight = window.innerHeight;
            stage.style.height = stageHeight + "px";
            track.style.height = stageHeight * (1 + settings.scrollDistance + settings.holdDistance) + "px";
            stage.style.setProperty("--se-title-size", clamp(root.clientWidth * .067, 32, 84) + "px");
        };

        const readProgress = () => {
            const top = track.getBoundingClientRect().top;
            return clamp(-top / (stageHeight * settings.scrollDistance), 0, 1);
        };

        const applyProgress = progress => {
            const eased = smoothstep(0, 1, progress);
            const width = settings.startWidth + (100 - settings.startWidth) * eased;
            const height = settings.startHeight + (100 - settings.startHeight) * eased;
            const insetX = Math.max(0, (100 - width) / 2);
            const insetY = Math.max(0, (100 - height) / 2);
            const radius = settings.startRadius + (settings.endRadius - settings.startRadius) * eased;

            frame.style.clipPath = `inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${radius}px)`;
            media.style.transform = `scale(${settings.mediaZoom + (1 - settings.mediaZoom) * eased})`;

            const scrimProgress = settings.overlayScrim * eased;
            scrim.style.opacity = scrimProgress;

            const titleOut = smoothstep(.4, .88, progress);
            title.style.opacity = 1 - titleOut;
            title.style.transform = `translate3d(0, ${-28 * titleOut}px, 0) scale(${1 + .06 * titleOut})`;

            const hintOut = smoothstep(0, .12, progress);
            hint.style.opacity = 1 - hintOut;
            hint.style.transform = `translate3d(0, ${8 * hintOut}px, 0)`;

            const contentIn = smoothstep(.68, 1, progress);
            overlay.style.opacity = contentIn;
            overlay.style.transform = `translate3d(0, ${18 * (1 - contentIn)}px, 0)`;
        };

        const tick = now => {
            raf = 0;
            const dt = lastTime ? Math.min((now - lastTime) / 1000, 1 / 30) : 1 / 60;
            lastTime = now;
            const factor = 1 - Math.exp(-dt / settings.smoothing);
            current += (target - current) * factor;

            if (Math.abs(target - current) < .0004) current = target;
            applyProgress(current);

            if (current !== target) raf = requestAnimationFrame(tick);
            else lastTime = 0;
        };

        const onScroll = () => {
            target = readProgress();
            if (reduceMotion) {
                current = target;
                applyProgress(current);
                return;
            }
            if (!raf) raf = requestAnimationFrame(tick);
        };

        const onResize = () => {
            measure();
            target = readProgress();
            current = target;
            applyProgress(current);
        };

        measure();
        target = readProgress();
        current = reduceMotion ? 1 : target;
        applyProgress(current);

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onResize);
        const observer = new ResizeObserver(onResize);
        observer.observe(root);

        if (reduceMotion) {
            current = 1;
            target = 1;
            applyProgress(1);
        }

        root._scrollExpandCleanup = () => {
            if (raf) cancelAnimationFrame(raf);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onResize);
            observer.disconnect();
        };
    });


});
