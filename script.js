(() => {
    const data = window.PORTFOLIO;
    const $ = (selector, scope = document) => scope.querySelector(selector);
    const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const precisePointer = matchMedia("(hover: hover) and (pointer: fine)");

    const escape = value => String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);

    const projectColors = project => `--app-ink:${project.ink};--app-accent:${project.accent};--tint:${project.tint}`;

    function miniature(project) {
        return `<div class="mini-preview" style="${projectColors(project)}" aria-hidden="true">
            <div class="mini-app"><div class="mini-sidebar"><span class="mini-logo">${escape(project.initials)}</span><i></i><i></i><i></i><i></i></div>
            <div class="mini-main"><b>${escape(project.preview)}</b><div class="mini-metrics">${project.metrics.map(([label, value]) => `<span>${escape(label)}<strong>${escape(value)}</strong></span>`).join("")}</div>
            ${project.rows.map(([name, value]) => `<div class="mini-row"><span>${escape(name)}</span><i></i><b>${escape(value)}</b></div>`).join("")}<div class="mini-chart">${[45, 70, 52, 88, 65, 95, 75].map(value => `<i style="--bar:${value}%"></i>`).join("")}</div></div></div></div>`;
    }

    function projectCard(project) {
        return `<button class="project-card reveal" type="button" data-project="${project.id}" data-cursor="Ver proyecto" aria-label="Ver demo de ${escape(project.name)}">
            ${miniature(project)}<span class="card-copy"><small>${escape(project.type)} · Demo</small><strong>${escape(project.name)}</strong><span class="project-cta">Ver demo <b aria-hidden="true">↗</b></span></span></button>`;
    }

    $("#project-left").innerHTML = data.projects.slice(0, 3).map(projectCard).join("");
    $("#project-right").innerHTML = data.projects.slice(3).map(projectCard).join("");

    function realCard(item) {
        const content = `<div class="real-image" style="--real-tint:${item.tint}"><img src="${item.image}" alt="Vista de ${escape(item.name)}" width="600" height="380" loading="lazy" decoding="async"></div><div class="real-copy"><small>${escape(item.type)}</small><h3>${escape(item.name)}</h3><p>${escape(item.description)}</p><span class="real-link">${item.url ? "Visitar sitio ↗" : "Vista limitada"}</span></div>`;
        return item.url ? `<a href="${item.url}" class="real-card reveal" target="_blank" rel="noopener">${content}</a>` :
            `<article class="real-card reveal">${content}</article>`;
    }

    $("#real-grid").innerHTML = data.real.map(realCard).join("");
    $("#experience-list").innerHTML = data.experience.map((item, index) => `<button class="experience-item" type="button" data-evidence="${index}"><div><span>${escape(item.date)}</span><b>${escape(item.name)}</b><span>${escape(item.role)}</span></div><strong aria-hidden="true">↗</strong></button>`).join("");

    function industryItem(item, duplicate) {
        const [label, id] = item;
        const attrs = duplicate ? ' tabindex="-1" aria-hidden="true"' : "";
        return id ? `<button type="button" class="industry-item${duplicate ? " industry-duplicate" : ""}" data-project="${id}"${attrs}>${escape(label)}<span aria-hidden="true">↗</span></button>` :
            `<a class="industry-item${duplicate ? " industry-duplicate" : ""}" href="#contacto"${attrs}>${escape(label)}<span aria-hidden="true">↗</span></a>`;
    }

    ["#industry-left", "#industry-right"].forEach((selector, index) => {
        const items = data.industries[index];
        $(selector).innerHTML = items.map(item => industryItem(item, false)).join("") + items.map(item => industryItem(item, true)).join("");
    });

    let soundEnabled = false;
    let audioContext;
    let lastSound = 0;

    function sound(frequency = 450) {
        if (!soundEnabled || Date.now() - lastSound < 50) return;
        lastSound = Date.now();
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;
        try {
            audioContext ||= new Audio();
            if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
            const oscillator = audioContext.createOscillator();
            const gain = audioContext.createGain();
            const now = audioContext.currentTime;
            oscillator.type = "sine";
            oscillator.frequency.setValueAtTime(frequency, now);
            oscillator.frequency.exponentialRampToValueAtTime(frequency / 1.35, now + .12);
            gain.gain.setValueAtTime(.0001, now);
            gain.gain.exponentialRampToValueAtTime(.025, now + .015);
            gain.gain.exponentialRampToValueAtTime(.0001, now + .16);
            oscillator.connect(gain);
            gain.connect(audioContext.destination);
            oscillator.start(now);
            oscillator.stop(now + .17);
        } catch {}
    }

    $("#sound-toggle").addEventListener("click", event => {
        soundEnabled = !soundEnabled;
        event.currentTarget.setAttribute("aria-pressed", String(soundEnabled));
        $("#sound-label").textContent = soundEnabled ? "SOUND ON" : "SOUND OFF";
        if (soundEnabled) sound(620);
    });

    $("#gravity-toggle").addEventListener("click", event => {
        const enabled = document.body.classList.toggle("gravity");
        event.currentTarget.setAttribute("aria-pressed", String(enabled));
        $(".gravity-state", event.currentTarget).textContent = enabled ? "ON" : "OFF";
        $('meta[name="theme-color"]').content = enabled ? "#050505" : "#fafafa";
        sound(enabled ? 325 : 520);
    });

    $("#motion-toggle").addEventListener("click", event => {
        const paused = $("#rubros").classList.toggle("motion-paused");
        event.currentTarget.setAttribute("aria-pressed", String(paused));
        event.currentTarget.textContent = paused ? "Reanudar lista" : "Pausar lista";
    });

    const projectDialog = $("#project-dialog");
    const evidenceDialog = $("#evidence-dialog");
    let opener;
    let toastTimeout;

    function toast(message) {
        const item = $("#toast");
        item.textContent = message;
        item.classList.add("show");
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => item.classList.remove("show"), 2600);
    }

    function showProject(id, trigger) {
        const project = data.projects.find(item => item.id === id);
        if (!project) return;
        opener = trigger;
        $("#project-detail").innerHTML = `<button type="button" class="close-button" data-close-project data-cursor="Cerrar" aria-label="Cerrar proyecto">×</button>
            <p class="eyebrow">PROYECTO DE MUESTRA · ${escape(project.type)}</p><h2 id="project-title">${escape(project.name)}<span class="accent">.</span></h2>
            <p>${escape(project.intro)}</p><div class="project-problem"><h3>El problema</h3><p>${escape(project.problem)}</p></div><div class="project-problem"><h3>Qué se construyó</h3><p>${escape(project.build)}</p></div>
            <dl class="project-meta"><div><dt>Negocio</dt><dd>${escape(project.name)}</dd></div><div><dt>Rubro</dt><dd>${escape(project.sector)}</dd></div><div><dt>Año</dt><dd>${project.year} · Demo conceptual</dd></div><div><dt>Prueba</dt><dd>Interactiva · Datos ficticios</dd></div></dl>
            <button type="button" class="primary-button" data-scroll-demo>Probar demo interactiva <span>↓</span></button>`;
        $("#project-content").innerHTML = `<div class="demo-label" id="demo-start"><span>Vista previa funcional</span><span>DATOS DE MUESTRA</span></div>
            <div id="demo-mount"></div><section class="demo-results"><h3>Lo que muestra la prueba<span class="accent">.</span></h3><p>${escape(project.resultText)}</p>
            <div class="result-grid">${project.results.map(([value, label]) => `<article class="result-card"><b>${escape(value)}</b><span>${escape(label)}</span></article>`).join("")}</div></section>`;
        window.createDemo(project, $("#demo-mount"));
        document.body.classList.add("dialog-open");
        projectDialog.showModal();
        $("#project-detail").scrollTop = 0;
        $("#project-content").scrollTop = 0;
        projectDialog.scrollTop = 0;
        for (const cursor of $$("#cursor-point, #cursor-tail, #cursor-label")) projectDialog.append(cursor);
        const closeControl = matchMedia("(max-width: 740px)").matches ? $(".dialog-close-mobile") : $(".project-detail .close-button");
        closeControl.focus({ preventScroll: true });
        if (window.gsap && !reduceMotion.matches) {
            gsap.fromTo("#project-detail > :not(.close-button)", { opacity: 0, y: 13 }, { opacity: 1, y: 0, duration: .35, stagger: .036, clearProps: "transform,opacity" });
        }
        sound(560);
    }

    function showEvidence(index, trigger) {
        const item = data.experience[index];
        if (!item) return;
        opener = trigger;
        $("#evidence-title").textContent = item.name + " · " + item.date;
        $("#evidence-image").src = item.image;
        $("#evidence-image").alt = "Documento: " + item.name;
        document.body.classList.add("dialog-open");
        evidenceDialog.showModal();
        evidenceDialog.querySelector(".close-button").focus();
    }

    [projectDialog, evidenceDialog].forEach(dialog => {
        dialog.addEventListener("close", () => {
            if (projectDialog.open || evidenceDialog.open) return;
            document.body.classList.remove("dialog-open");
            for (const cursor of $$("#cursor-point, #cursor-tail, #cursor-label")) document.body.append(cursor);
            if (opener?.isConnected) opener.focus({ preventScroll: true });
            if (dialog === evidenceDialog) $("#evidence-image").removeAttribute("src");
            sound(345);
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
        } else if (button.matches("[data-evidence]")) {
            showEvidence(Number(button.dataset.evidence), button);
        } else if (button.matches("[data-close-project]")) {
            projectDialog.close();
        } else if (button.matches("[data-close-evidence]")) {
            evidenceDialog.close();
        } else if (button.matches("[data-scroll-demo]")) {
            $("#demo-start").scrollIntoView({ behavior: reduceMotion.matches ? "instant" : "smooth", block: "start" });
            $("#demo-mount").querySelector("button")?.focus({ preventScroll: true });
        } else if (button.matches("[data-copy]")) {
            try {
                await navigator.clipboard.writeText(button.dataset.copy);
                toast("Correo copiado.");
            } catch {
                toast(button.dataset.copy);
            }
        }
        if (!button.matches("#sound-toggle, #gravity-toggle, [data-project], [data-close-project], [data-close-evidence]")) sound(470);
    });

    const sectionLinks = $$(".navigation a");
    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(entries => {
            const entry = entries.filter(item => item.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
            if (!entry) return;
            const current = entry.target.id === "proyectos-reales" ? "trabajos" : entry.target.id;
            const before = $(".navigation a[aria-current]")?.hash;
            sectionLinks.forEach(link => {
                if (link.hash === "#" + current) link.setAttribute("aria-current", "page");
                else link.removeAttribute("aria-current");
            });
            if (before !== "#" + current) sound(390);
        }, { rootMargin: "-20% 0px -50% 0px", threshold: 0 });
        ["#trabajos", "#proyectos-reales", "#sobre-mi", "#rubros", "#contacto"].forEach(selector => sectionObserver.observe($(selector)));
    }

    if (precisePointer.matches && !reduceMotion.matches) {
        const point = $("#cursor-point");
        const tail = $("#cursor-tail");
        const label = $("#cursor-label");
        let x = -100;
        let y = -100;
        let tx = -100;
        let ty = -100;
        let frame = 0;
        function follow() {
            tx += (x - tx) * .18;
            ty += (y - ty) * .18;
            tail.style.transform = `translate(${tx - 7}px, ${ty - 7}px)`;
            if (Math.abs(x - tx) + Math.abs(y - ty) > .5) frame = requestAnimationFrame(follow);
            else frame = 0;
        }
        document.addEventListener("pointermove", event => {
            if (event.pointerType !== "mouse") return;
            x = event.clientX;
            y = event.clientY;
            document.body.classList.add("pointer-active");
            point.style.transform = `translate(${x - 3}px, ${y - 3}px)`;
            label.style.transform = `translate(${Math.min(x + 16, innerWidth - 100)}px, ${Math.min(y + 16, innerHeight - 27)}px)`;
            const target = event.target.closest("[data-cursor]");
            label.textContent = target ? target.dataset.cursor : "";
            label.classList.toggle("visible", Boolean(target));
            if (!frame) frame = requestAnimationFrame(follow);
        }, { passive: true });
        document.addEventListener("pointerleave", () => {
            document.body.classList.remove("pointer-active");
            label.classList.remove("visible");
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
        if (reduceMotion.matches || !("IntersectionObserver" in window)) return;
        const targets = $$(".reveal").filter(element => element.getBoundingClientRect().top > innerHeight + 10);
        targets.forEach(element => element.classList.add("pending"));
        const fallback = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.remove("pending");
                entry.target.classList.add("revealed");
                fallback.unobserve(entry.target);
            });
        }, { rootMargin: "0px 0px -20px 0px", threshold: .05 });
        targets.forEach(target => fallback.observe(target));
        const base = "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/";
        loadScript(base + "gsap.min.js").then(() => loadScript(base + "ScrollTrigger.min.js")).then(() => {
            if (!window.gsap || !window.ScrollTrigger || reduceMotion.matches) return;
            gsap.registerPlugin(ScrollTrigger);
            const remaining = targets.filter(element => element.classList.contains("pending"));
            fallback.disconnect();
            remaining.forEach(element => {
                element.classList.remove("pending");
                gsap.from(element, {
                    y: 22,
                    opacity: 0,
                    duration: .55,
                    ease: "power2.out",
                    clearProps: "transform,opacity",
                    scrollTrigger: { trigger: element, start: "top 94%", once: true }
                });
            });
        }).catch(() => {});
    }

    initReveals();
})();
