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
            <span class="gallery-meta"><div><small>${escape(project.type)} · ${escape(project.origin)}</small><strong>${escape(project.name)}</strong></div><b aria-hidden="true">↗</b></span>
            <span class="gallery-area">${escape(project.area)}</span>
        </button>`;
    }

    function matches(project) {
        const category = filter === "Todos" || filter === project.category ||
            (filter === "Trabajos realizados" && project.origin !== "Desarrollo propio") ||
            (filter === "Desarrollos propios" && project.origin === "Desarrollo propio");
        return category && normalize([project.name, project.type, project.area, project.sector, project.origin].join(" ")).includes(normalize(query));
    }

    function renderGallery() {
        const items = data.all.filter(matches);
        $("#collection-grid").innerHTML = items.slice(0, limit).map(galleryCard).join("") ||
            "<p>No hay proyectos que coincidan.</p>";
        $("#collection-status").textContent = `${Math.min(limit, items.length)} de ${items.length} proyectos`;
        $("#show-all").hidden = items.length <= limit;
        $$(".filter-button").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.filter === filter)));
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
    let musicOn = false;
    let audioContext;
    let lastSound = 0;

    music.volume = Number(volume.value) / 100;

    function syncSound(enabled) {
        musicOn = enabled;
        soundToggle.setAttribute("aria-pressed", String(enabled));
        soundToggle.setAttribute("aria-label", enabled ? "Silenciar música" : "Activar música");
        $("#sound-label").textContent = enabled ? "SOUND ON" : "SOUND OFF";
        controls.classList.toggle("music-on", enabled);
    }

    soundToggle.addEventListener("click", async () => {
        if (musicOn) {
            music.pause();
            syncSound(false);
            return;
        }
        try {
            await music.play();
            syncSound(true);
            sound(580);
        } catch {
            syncSound(false);
            toast("No se pudo cargar la música. Intenta activarla de nuevo.");
        }
    });

    volume.addEventListener("input", () => {
        music.volume = Number(volume.value) / 100;
    });

    music.addEventListener("error", () => {
        if (musicOn) {
            syncSound(false);
            toast("La música no está disponible temporalmente.");
        }
    });

    function sound(frequency = 440) {
        if (!musicOn || Date.now() - lastSound < 60) return;
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;
        lastSound = Date.now();
        try {
            audioContext ||= new Audio();
            if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
            const oscillator = audioContext.createOscillator();
            const gain = audioContext.createGain();
            const now = audioContext.currentTime;
            oscillator.type = "sine";
            oscillator.frequency.setValueAtTime(frequency, now);
            oscillator.frequency.exponentialRampToValueAtTime(frequency / 1.35, now + .1);
            gain.gain.setValueAtTime(.0001, now);
            gain.gain.exponentialRampToValueAtTime(Math.max(.0002, .014 * music.volume), now + .01);
            gain.gain.exponentialRampToValueAtTime(.0001, now + .13);
            oscillator.connect(gain);
            gain.connect(audioContext.destination);
            oscillator.start(now);
            oscillator.stop(now + .14);
        } catch {}
    }

    $("#gravity-toggle").addEventListener("click", event => {
        const enabled = document.body.classList.toggle("gravity");
        event.currentTarget.setAttribute("aria-pressed", String(enabled));
        $(".gravity-state", event.currentTarget).textContent = enabled ? "ON" : "OFF";
        $('meta[name="theme-color"]').content = enabled ? "#050505" : "#fafafa";
        sound(enabled ? 330 : 550);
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
            ${project.kind === "website" && project.url ? `<a href="${project.url}" class="primary-button" target="_blank" rel="noopener">Visitar sitio web <span>↗</span></a>` :
            '<button class="primary-button" type="button" data-scroll-system>Abrir sistema <span>↓</span></button>'}`;
    }

    function showProject(id, trigger) {
        const project = findProject(id);
        if (!project || projectDialog.open) return;
        opener = trigger;
        $("#project-detail").innerHTML = projectDetail(project);
        const content = $("#project-content");
        if (project.kind === "website") {
            content.innerHTML = `<div class="system-label"><span>Vista del proyecto</span><span>${escape(project.type)}</span></div>
                <div class="project-visuals"><img src="${escape(project.cover)}" alt="Captura de ${escape(project.name)}"><p class="project-image-caption">${escape(project.description)}</p>
                ${project.url ? `<a class="primary-button" href="${project.url}" target="_blank" rel="noopener">Visitar sitio web ↗</a>` : ""}</div>`;
        } else {
            content.innerHTML = `<div class="system-label" id="system-start"><span>Panel interactivo</span><span>DATOS DE EJEMPLO</span></div>
                <div id="system-mount"></div>
                <section class="system-results"><h3>Funciones del sistema<span class="accent">.</span></h3><p>${escape(project.resultText)}</p>
                <div class="result-grid">${(project.results || []).map(([value, label]) => `<article class="result-card"><b>${escape(value)}</b><span>${escape(label)}</span></article>`).join("")}</div></section>
                <div class="project-visuals"><img src="${escape(project.cover)}" alt="Captura de la interfaz de ${escape(project.name)}" loading="lazy"><p class="project-image-caption">Vista del panel de gestión con registros de ejemplo.</p></div>`;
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
        sound(530);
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
            sound(340);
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
        if (!button.matches("#sound-toggle, #gravity-toggle, [data-project], [data-close-project]")) sound(460);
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
