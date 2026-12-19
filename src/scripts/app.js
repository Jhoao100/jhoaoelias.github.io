(() => {
    const data = window.PORTFOLIO;
    const $ = (selector, scope = document) => scope.querySelector(selector);
    const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = matchMedia("(hover: hover) and (pointer: fine)");
    const mobile = matchMedia("(max-width: 740px)");

    const escape = value => String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);

    const normalize = value => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const findProject = id => data.all.find(item => item.id === id);
    const cover = (project, lazy = true) => `<span class="cover" style="--cover-tint:${escape(project.tint || "#e5e8ec")}"><img src="${escape(project.cover)}" alt="" width="820" height="500" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async"></span>`;

    function sceneCard(project) {
        return `<button class="scene-card" type="button" data-project="${project.id}" data-cursor="Ver proyecto" aria-label="Ver proyecto ${escape(project.name)}">
            ${cover(project, false)}
            <span class="scene-title">${escape(project.name)} <span aria-hidden="true">↗</span></span>
        </button>`;
    }

    $("#scene-work").innerHTML = data.featured.map(id => sceneCard(findProject(id))).join("");
    $("#project-count").textContent = `(${data.all.length})`;

    let filter = "Todos";
    let query = "";
    let limit = 16;

    function galleryCard(project) {
        return `<button class="gallery-card" type="button" data-project="${project.id}" data-cursor="Ver proyecto" aria-label="Ver proyecto ${escape(project.name)}">
            ${cover(project)}
            <span class="gallery-meta"><img class="card-mark" src="${escape(project.logo)}" width="23" height="23" alt="" loading="lazy"><div><small>${escape(project.type)} · ${escape(project.origin)}</small><strong>${escape(project.name)}</strong></div><b aria-hidden="true">↗</b></span>
            <span class="gallery-area">${escape(project.area)}</span>
        </button>`;
    }

    function matches(project) {
        const category = filter === "Todos" || filter === project.category ||
            (filter === "Trabajos realizados" && project.origin !== "Desarrollo propio") ||
            (filter === "Desarrollos propios" && project.origin === "Desarrollo propio");
        return category && normalize([project.name, project.type, project.area, project.sector, project.origin].join(" ")).includes(normalize(query));
    }

    let cardObserver;
    function animateGallery() {
        if (reduced.matches || !("IntersectionObserver" in window)) return;
        cardObserver?.disconnect();
        cardObserver = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.remove("enter-pending");
                entry.target.classList.add("enter-visible");
                cardObserver.unobserve(entry.target);
            }
        }, { threshold: .08 });
        $$(".gallery-card").forEach((card, index) => {
            if (card.getBoundingClientRect().top < innerHeight) return;
            card.classList.add("enter-pending");
            card.style.transitionDelay = ((index % (mobile.matches ? 2 : 4)) * 45) + "ms";
            cardObserver.observe(card);
        });
    }

    function renderGallery() {
        const items = data.all.filter(matches);
        $("#collection-grid").innerHTML = items.slice(0, limit).map(galleryCard).join("") ||
            "<p>No hay proyectos que coincidan.</p>";
        $("#collection-status").textContent = `${Math.min(limit, items.length)} de ${items.length} proyectos`;
        $("#show-all").hidden = items.length <= limit;
        $$(".filter-button").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.filter === filter)));
        animateGallery();
    }

    $("#project-filters").innerHTML = data.filters.map(item => `<button type="button" class="filter-button" data-filter="${escape(item)}" aria-pressed="${item === filter}">${escape(item)}</button>`).join("");
    $("#project-search").addEventListener("input", event => {
        query = event.target.value;
        limit = 30;
        renderGallery();
    });
    $("#show-all").addEventListener("click", () => {
        limit = data.all.length;
        renderGallery();
    });
    renderGallery();

    $("#experience-list").innerHTML = data.experience.map((item, index) =>
        `<button class="experience-item" type="button" data-evidence="${index}"><div><span>${escape(item.date)}</span><b>${escape(item.name)}</b><span>${escape(item.role)}</span></div><strong aria-hidden="true">↗</strong></button>`
    ).join("");

    function industryItem(item, duplicate) {
        const [label, id] = item;
        const attrs = duplicate ? ' tabindex="-1" aria-hidden="true"' : "";
        return `<button class="industry-item${duplicate ? " industry-duplicate" : ""}" type="button" data-project="${id}"${attrs}>${escape(label)}<span aria-hidden="true">↗</span></button>`;
    }

    ["#industry-left", "#industry-right"].forEach((selector, index) => {
        const items = data.industries[index];
        $(selector).innerHTML = items.map(item => industryItem(item, false)).join("") + items.map(item => industryItem(item, true)).join("");
    });

    const music = $("#site-music");
    const soundToggle = $("#sound-toggle");
    const controls = $(".header-controls");
    const volume = $("#volume-slider");
    let musicOn = true;
    let audioContext;
    let lastSound = 0;
    let startingMusic = false;
    let gainBus;
    let storedVolume = 30;

    try {
        musicOn = localStorage.getItem("je-sound") !== "off";
        const savedVolume = localStorage.getItem("je-volume");
        if (savedVolume !== null && Number.isFinite(Number(savedVolume))) storedVolume = Math.max(0, Math.min(100, Number(savedVolume)));
    } catch {}

    volume.value = String(storedVolume);
    music.volume = storedVolume / 100;

    function syncSound(enabled) {
        musicOn = enabled;
        soundToggle.setAttribute("aria-pressed", String(enabled));
        soundToggle.setAttribute("aria-label", enabled ? "Silenciar sonido" : "Activar sonido");
        $("#sound-label").textContent = enabled ? "SOUND ON" : "SOUND OFF";
        controls.classList.toggle("music-on", enabled);
        controls.classList.toggle("music-waiting", enabled && music.paused);
        soundToggle.title = enabled && music.paused ? "El sonido comienza al primer toque permitido por tu navegador" : enabled ? "Silenciar sonido" : "Activar sonido";
    }

    function startMusic() {
        if (!musicOn || !music.paused || startingMusic) return;
        startingMusic = true;
        try {
            const pending = music.play();
            Promise.resolve(pending).then(() => {
                if (!musicOn) music.pause();
                syncSound(musicOn);
            }).catch(() => {
                syncSound(musicOn);
            }).finally(() => { startingMusic = false; });
        } catch { startingMusic = false; }
    }

    function unlockAudio() {
        if (!musicOn) return;
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (Audio) {
            try {
                audioContext ||= new Audio();
                if (!gainBus) {
                    gainBus = audioContext.createGain();
                    gainBus.gain.value = Math.max(0, Number(volume.value) / 100);
                    gainBus.connect(audioContext.destination);
                }
                if (audioContext.state !== "running") audioContext.resume().catch(() => {});
            } catch {}
        }
        startMusic();
    }

    soundToggle.addEventListener("click", () => {
        if (musicOn && music.paused) {
            unlockAudio();
            sound(620);
            return;
        }
        if (musicOn) {
            music.pause();
            syncSound(false);
            try { localStorage.setItem("je-sound", "off"); } catch {}
        } else {
            syncSound(true);
            try { localStorage.setItem("je-sound", "on"); } catch {}
            unlockAudio();
            sound(620);
        }
    });

    volume.addEventListener("input", () => {
        const level = Number(volume.value) / 100;
        music.volume = level;
        if (gainBus && audioContext) gainBus.gain.setTargetAtTime(level, audioContext.currentTime, .03);
        try { localStorage.setItem("je-volume", volume.value); } catch {}
    });

    music.addEventListener("playing", () => syncSound(musicOn));
    music.addEventListener("pause", () => syncSound(musicOn));

    function sound(frequency = 590) {
        if (!musicOn || Date.now() - lastSound < 75 || !audioContext || !gainBus) return;
        lastSound = Date.now();
        try {
            const now = audioContext.currentTime + .006;
            for (const [pitch, delay, strength] of [[frequency, 0, .21], [frequency * 1.52, .028, .075]]) {
                const oscillator = audioContext.createOscillator();
                const envelope = audioContext.createGain();
                const onset = now + delay;
                oscillator.type = "sine";
                oscillator.frequency.setValueAtTime(pitch, onset);
                oscillator.frequency.exponentialRampToValueAtTime(pitch * .77, onset + .09);
                envelope.gain.setValueAtTime(.0001, onset);
                envelope.gain.exponentialRampToValueAtTime(strength, onset + .009);
                envelope.gain.exponentialRampToValueAtTime(.0001, onset + .14);
                oscillator.connect(envelope);
                envelope.connect(gainBus);
                oscillator.start(onset);
                oscillator.stop(onset + .15);
                oscillator.onended = () => { oscillator.disconnect(); envelope.disconnect(); };
            }
        } catch {}
    }

    function handleActivation(event) {
        if (!musicOn || event.target.closest("#sound-toggle, #volume-slider")) return;
        unlockAudio();
        const action = event.target.closest("button, a, input, select, label");
        if (action?.matches("[data-project]")) sound(510);
        else if (action?.matches("[data-close-project], [data-close-media]")) sound(390);
        else if (action?.matches("#gravity-toggle")) sound(330);
        else sound(action ? 690 : 570);
    }

    document.addEventListener("pointerup", handleActivation, { capture: true, passive: true });
    document.addEventListener("pointerup", event => {
        if (event.pointerType !== "touch" || reduced.matches || !event.target.closest("button, a")) return;
        const spark = document.createElement("span");
        spark.className = "tap-spark";
        spark.style.left = event.clientX + "px";
        spark.style.top = event.clientY + "px";
        const dialog = event.target.closest("dialog");
        (dialog || document.body).append(spark);
        spark.addEventListener("animationend", () => spark.remove(), { once: true });
    }, { capture: true, passive: true });
    document.addEventListener("click", handleActivation, { capture: true, passive: true });
    document.addEventListener("keydown", event => {
        if (event.repeat || event.target.matches("input, textarea, select")) return;
        if (["Enter", " ", "Escape"].includes(event.key)) handleActivation(event);
    }, true);
    syncSound(musicOn);
    if (musicOn) startMusic();

    $("#gravity-toggle").addEventListener("click", event => {
        const enabled = document.body.classList.toggle("gravity");
        event.currentTarget.setAttribute("aria-pressed", String(enabled));
        $(".gravity-state", event.currentTarget).textContent = enabled ? "ON" : "OFF";
        $('meta[name="theme-color"]').content = enabled ? "#050505" : "#fafafa";

    });

    $("#motion-toggle").addEventListener("click", event => {
        const paused = $("#rubros").classList.toggle("motion-paused");
        event.currentTarget.setAttribute("aria-pressed", String(paused));
        event.currentTarget.textContent = paused ? "Reanudar movimiento" : "Pausar movimiento";
    });

    const projectDialog = $("#project-dialog");
    const mediaDialog = $("#media-dialog");
    let opener;
    let toastTimeout;

    function toast(message) {
        const item = $("#toast");
        item.textContent = message;
        item.classList.add("show");
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => item.classList.remove("show"), 2800);
    }

    function projectDetail(project) {
        const contextLabel = project.origin === "Desarrollo propio" ? "Zona objetivo" : "Contexto";
        const year = project.year ? `<div><dt>Año</dt><dd>${project.year}</dd></div>` : "";
        return `<button type="button" class="close-button" data-close-project data-cursor="Cerrar" aria-label="Cerrar proyecto">×</button>
            <p class="eyebrow">${escape(project.origin)} · ${escape(project.type)}</p>
            <h2 id="project-title">${escape(project.name)}<span class="accent">.</span></h2>
            <p>${escape(project.intro)}</p>
            <div class="project-problem"><h3>El problema</h3><p>${escape(project.problem)}</p></div>
            <div class="project-problem"><h3>Qué se desarrolló</h3><p>${escape(project.build)}</p></div>
            <dl class="project-meta">
                <div><dt>Rubro</dt><dd>${escape(project.sector)}</dd></div>
                <div><dt>${contextLabel}</dt><dd>${escape(project.area)}</dd></div>
                ${year}
                <div><dt>Tipo</dt><dd>${escape(project.origin)}</dd></div>
            </dl>
            ${project.id === "labarca" ? `<a href="${project.url}" class="primary-button" target="_blank" rel="noopener">Visitar La Barca <span>↗</span></a>` :
            `<button class="primary-button" type="button" data-scroll-system>${project.kind === "case" ? "Ver el trabajo" : "Abrir sistema"} <span>↓</span></button>`}`;
    }

    function showProject(id, trigger) {
        const project = findProject(id);
        if (!project || projectDialog.open) return;
        opener = trigger;
        $("#project-detail").innerHTML = projectDetail(project);
        const content = $("#project-content");
        $("#mobile-project-name").textContent = project.name;
        if (project.kind === "case") {
            content.innerHTML = window.casePage(project);
        } else {
            content.innerHTML = `<div class="system-label" id="system-start"><span>Panel interactivo</span><span>Registros ilustrativos</span></div>
                <div id="system-mount"></div>
                <section class="system-results"><h3>Qué incluye<span class="accent">.</span></h3><p>${escape(project.resultText)}</p>
                <div class="result-grid">${(project.results || []).map(([value, label]) => `<article class="result-card"><b>${escape(value)}</b><span>${escape(label)}</span></article>`).join("")}</div></section>
                <div class="project-visuals"><img src="${escape(project.cover)}" alt="Vista del sistema ${escape(project.name)}" loading="lazy"><p class="project-image-caption">Vista de la interfaz con datos de referencia.</p></div>`;
            if (project.kind === "specialized") window.createSystem(project, $("#system-mount"));
            else window.createOperations(project, $("#system-mount"));
        }
        document.body.classList.add("dialog-open");
        projectDialog.showModal();
        $("#project-detail").scrollTop = 0;
        content.scrollTop = 0;
        projectDialog.scrollTop = 0;
        for (const cursor of $$("#cursor-point, #cursor-tail, #cursor-label")) projectDialog.append(cursor);
        const close = mobile.matches ? $(".dialog-close-mobile") : $(".project-detail .close-button");
        close.focus({ preventScroll: true });

    }

    function showMedia(title, path, trigger) {
        opener = trigger;
        $("#media-title").textContent = title;
        $("#media-image").src = path;
        $("#media-image").alt = title;
        document.body.classList.add("dialog-open");
        mediaDialog.showModal();
        $("[data-close-media]").focus({ preventScroll: true });
    }

    [projectDialog, mediaDialog].forEach(dialog => {
        dialog.addEventListener("close", () => {
            if (projectDialog.open || mediaDialog.open) return;
            document.body.classList.remove("dialog-open");
            for (const cursor of $$("#cursor-point, #cursor-tail, #cursor-label")) document.body.append(cursor);
            if (opener?.isConnected) opener.focus({ preventScroll: true });
            if (dialog === mediaDialog) $("#media-image").removeAttribute("src");

        });
        dialog.addEventListener("click", event => {
            if (event.target !== dialog) return;
            const bounds = dialog.getBoundingClientRect();
            if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
        });
    });

    document.addEventListener("click", async event => {
        const button = event.target.closest("button, a");
        if (!button) return;
        if (button.matches("[data-project]")) {
            showProject(button.dataset.project, button);
        } else if (button.matches("[data-filter]")) {
            filter = button.dataset.filter;
            limit = 30;
            renderGallery();
        } else if (button.matches("[data-evidence]")) {
            const item = data.experience[Number(button.dataset.evidence)];
            if (item) showMedia(item.name + " · " + item.date, item.image, button);
        } else if (button.matches("[data-code-open]")) {
            const item = data.code[Number(button.dataset.codeOpen)];
            if (item) showMedia(item.name, item.image, button);
        } else if (button.matches("[data-close-project]")) {
            projectDialog.close();
        } else if (button.matches("[data-close-media]")) {
            mediaDialog.close();
        } else if (button.matches("[data-scroll-system]")) {
            $("#system-start")?.scrollIntoView({ behavior: reduced.matches ? "instant" : "smooth", block: "start" });
        } else if (button.matches("[data-copy]")) {
            try {
                await navigator.clipboard.writeText(button.dataset.copy);
                toast("Correo copiado.");
            } catch {
                toast(button.dataset.copy);
            }
        }

    });

    const links = $$(".navigation a");
    if ("IntersectionObserver" in window) {
        const sections = new IntersectionObserver(entries => {
            const selected = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
            if (!selected) return;
            const id = selected.target.id === "coleccion" ? "trabajos" : selected.target.id;
            const before = $(".navigation a[aria-current]")?.hash;
            links.forEach(link => {
                if (link.hash === "#" + id) link.setAttribute("aria-current", "page");
                else link.removeAttribute("aria-current");
            });
            if (before !== "#" + id) sound(390);
        }, { rootMargin: "-20% 0px -49% 0px" });
        ["#trabajos", "#coleccion", "#sobre-mi", "#rubros", "#contacto"].forEach(selector => sections.observe($(selector)));
    }

    if (pointer.matches && !reduced.matches) {
        const point = $("#cursor-point");
        const tail = $("#cursor-tail");
        const label = $("#cursor-label");
        let x = -100;
        let y = -100;
        let tx = -100;
        let ty = -100;
        let frame = 0;
        function follow() {
            tx += (x - tx) * .19;
            ty += (y - ty) * .19;
            tail.style.transform = `translate(${tx - 7}px, ${ty - 7}px)`;
            if (Math.abs(x - tx) + Math.abs(y - ty) > .5) frame = requestAnimationFrame(follow);
            else frame = 0;
        }
        document.addEventListener("pointermove", event => {
            if (event.pointerType !== "mouse") return;
            x = event.clientX;
            y = event.clientY;
            point.style.transform = `translate(${x - 3}px, ${y - 3}px)`;
            document.body.classList.add("pointer-active");
            label.style.transform = `translate(${Math.min(x + 15, innerWidth - 100)}px, ${Math.min(y + 15, innerHeight - 28)}px)`;
            const target = event.target.closest("[data-cursor]");
            label.textContent = target ? target.dataset.cursor : "";
            label.classList.toggle("visible", Boolean(target));
            if (!frame) frame = requestAnimationFrame(follow);
        }, { passive: true });
        document.addEventListener("pointerleave", () => {
            label.classList.remove("visible");
            document.body.classList.remove("pointer-active");
        });
    }

    function loadScript(source) {
        return new Promise((resolve, reject) => {
            const script = document.createElement("script");
            script.src = source;
            script.async = true;
            script.onload = resolve;
            script.onerror = reject;
            document.head.append(script);
        });
    }

    function initReveals() {
        if (reduced.matches || !("IntersectionObserver" in window)) return;
        const targets = $$(".reveal").filter(element => element.getBoundingClientRect().top > innerHeight + 10);
        targets.forEach(element => element.classList.add("pending"));
        const fallback = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.remove("pending");
                entry.target.classList.add("revealed");
                fallback.unobserve(entry.target);
            });
        }, { rootMargin: "0px 0px -15% 0px", threshold: .04 });
        targets.forEach(target => fallback.observe(target));
        const base = "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/";
        loadScript(base + "gsap.min.js").then(() => loadScript(base + "ScrollTrigger.min.js")).then(() => {
            if (!window.gsap || !window.ScrollTrigger || reduced.matches) return;
            gsap.registerPlugin(ScrollTrigger);
            const remaining = targets.filter(element => element.classList.contains("pending"));
            fallback.disconnect();
            remaining.forEach(element => {
                element.classList.remove("pending");
                gsap.from(element, {
                    y: 21,
                    opacity: 0,
                    duration: .48,
                    ease: "power2.out",
                    clearProps: "transform,opacity",
                    scrollTrigger: { trigger: element, start: "top 95%", once: true }
                });
            });
        }).catch(() => {});
    }

    initReveals();
})();
