(() => {
    const data = window.PORTFOLIO;
    const $ = (selector, scope = document) => scope.querySelector(selector);
    const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = matchMedia("(hover: hover) and (pointer: fine)");
    const mobile = matchMedia("(max-width: 740px)");
    const routes = ["trabajos", "coleccion", "sobre-mi", "rubros", "contacto"];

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
    let limit = data.all.length;

    function galleryCard(project) {
        return `<button class="gallery-card" type="button" data-project="${project.id}" data-cursor="Ver proyecto" aria-label="Ver proyecto ${escape(project.name)}">
            ${cover(project)}
            <span class="gallery-meta"><img class="card-mark" src="${escape(project.logo)}" width="23" height="23" alt="" loading="lazy"><div><small>${escape(project.type)} · ${escape(project.origin === "Desarrollo propio" ? "Concepto propio" : project.origin)}</small><strong>${escape(project.name)}</strong></div><b aria-hidden="true">↗</b></span>
            <span class="gallery-area">${escape(project.origin === "Desarrollo propio" ? "Diseño para " + project.area : project.area)}</span>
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

    $("#code-art").innerHTML = data.code.map((item, index) => `<button class="code-open" type="button" data-code-open="${index}"><img src="${escape(item.image)}" alt="${escape(item.name)}" loading="lazy"><span>${escape(item.name)} <b>↗</b></span></button>`).join("");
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
        $(selector).innerHTML = items.map(item => industryItem(item, false)).join("") + Array.from({length:3}, () => items.map(item => industryItem(item, true)).join("")).join("");
    });

    const music = $("#site-music");
    const soundToggle = $("#sound-toggle");
    const controls = $(".header-controls");
    const volume = $("#volume-slider");
    let musicOn = true;
    let audioContext;
    let lastSound = 0;
    let musicStarted = false;
    let playbackAttempt = 0;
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

    function startMusic(gesture = false) {
        if (!musicOn || musicStarted && !music.paused) return;
        if (!gesture && playbackAttempt > 0) return;
        const attempt = ++playbackAttempt;
        try {
            Promise.resolve(music.play()).then(() => {
                if (!musicOn) music.pause();
                syncSound(musicOn);
            }).catch(() => {
                if (attempt === playbackAttempt) syncSound(musicOn);
            });
        } catch { syncSound(musicOn); }
    }

    function unlockAudio(frequency) {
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
                if (audioContext.state !== "running") audioContext.resume().then(() => { if (frequency) sound(frequency); }).catch(() => {});
                else if (frequency) sound(frequency);
            } catch {}
        }
        startMusic(true);
    }

    soundToggle.addEventListener("click", () => {
        if (musicOn && !musicStarted) {
            unlockAudio(620);
            return;
        }
        if (musicOn) {
            music.pause();
            syncSound(false);
            try { localStorage.setItem("je-sound", "off"); } catch {}
        } else {
            syncSound(true);
            try { localStorage.setItem("je-sound", "on"); } catch {}
            unlockAudio(620);
        }
    });

    volume.addEventListener("input", () => {
        const level = Number(volume.value) / 100;
        music.volume = level;
        if (gainBus && audioContext) gainBus.gain.setTargetAtTime(level, audioContext.currentTime, .03);
        try { localStorage.setItem("je-volume", volume.value); } catch {}
    });

    music.addEventListener("playing", () => { musicStarted = true; syncSound(musicOn); });
    music.addEventListener("pause", () => { musicStarted = false; syncSound(musicOn); });

    function sound(frequency = 590) {
        if (!musicOn || Date.now() - lastSound < 75 || !audioContext || audioContext.state !== "running" || !gainBus) return;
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
        const action = event.target.closest("button, a, input, select, label");
        let pitch = action ? 690 : 570;
        if (action?.matches("[data-project]")) pitch = 510;
        else if (action?.matches("[data-close-project], [data-close-media]")) pitch = 390;
        else if (action?.matches("#gravity-toggle")) pitch = 330;
        unlockAudio(pitch);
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
    document.addEventListener("touchend", handleActivation, { capture: true, passive: true });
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
        updateTheme();

    });

    function setIndustryMode(index) {
        $("#rubros").classList.toggle("motion-paused", index);
        $("#motion-toggle").setAttribute("aria-pressed", String(index));
        $("#wave-toggle").setAttribute("aria-pressed", String(!index));
    }

    $("#motion-toggle").addEventListener("click", () => setIndustryMode(true));
    $("#wave-toggle").addEventListener("click", () => setIndustryMode(false));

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

    const conceptFeatures = {
        ferreteria: [["Unidad / caja / metro", "Venta con unidades de medida"], ["Reposición", "Avisos de existencias bajas"], ["Mostrador", "Boleta y control de inventario"]],
        botica: [["Lotes", "Fecha y aviso de vencimiento"], ["Búsqueda", "Por producto o principio activo"], ["Cierre diario", "Resumen y movimientos de caja"]],
        libreria: [["Paquetes", "Listas escolares agrupadas"], ["Catálogo", "Útiles, precios y existencias"], ["Pedidos", "Resumen para compartir por WhatsApp"]],
        bodega: [["Fiados", "Saldo y abonos por cuenta"], ["Caja", "Ventas, cobros y efectivo"], ["Stock", "Productos y reposición"]],
        taller: [["Agenda", "Ingreso programado por vehículo"], ["Órdenes", "Diagnóstico, reparación y entrega"], ["Costos", "Repuestos y mano de obra"]],
        restaurante: [["Mesas", "Comandas por puesto"], ["Cocina", "Pendiente, preparando y listo"], ["Turno", "Recuento de platos y ventas"]]
    };

    function projectDetail(project) {
        const concept = project.origin === "Desarrollo propio";
        const year = project.year ? `<div><dt>Año</dt><dd>${project.year}</dd></div>` : "";
        return `<button type="button" class="close-button" data-close-project data-cursor="Cerrar" aria-label="Cerrar proyecto">×</button>
            <div class="project-brand-lock"><img src="${escape(project.logo)}" alt=""><span>${concept ? "Concepto propio" : "Trabajo realizado"}<br>${escape(project.type)}</span></div>
            <h2 id="project-title">${escape(project.name)}<span class="accent">.</span></h2>
            <p class="project-intro">${escape(project.intro)}</p>
            <div class="project-problem"><h3>Necesidad</h3><p>${escape(project.problem)}</p></div>
            <div class="project-problem"><h3>Enfoque</h3><p>${escape(project.build)}</p></div>
            <dl class="project-meta"><div><dt>Rubro</dt><dd>${escape(project.sector)}</dd></div><div><dt>${concept ? "Zona objetivo" : "Contexto"}</dt><dd>${escape(project.area)}</dd></div>${year}</dl>
            ${project.id === "labarca" ? `<a href="${escape(project.url)}" class="primary-button" target="_blank" rel="noopener">Visitar La Barca <span>↗</span></a>` : `<button class="primary-button" type="button" data-scroll-system>Ver imágenes <span>↓</span></button>`}`;
    }

    const conceptRecords = {
    "ferreteria": {
        "metrics": [
            [
                "Referencias",
                "4"
            ],
            [
                "Por reponer",
                "2"
            ]
        ],
        "rows": [
            [
                "Cemento tipo I",
                "MAT-042 · bolsa 42,5 kg",
                "12 bolsas"
            ],
            [
                "Tornillos para madera",
                "FIJ-018 · caja x 100",
                "4 cajas"
            ],
            [
                "Cable THW calibre 14",
                "ELE-014 · rollo abierto",
                "28 m"
            ],
            [
                "Llave ajustable 8″",
                "HER-008 · vitrina",
                "3 und."
            ]
        ]
    },
    "botica": {
        "metrics": [
            [
                "Lotes",
                "4"
            ],
            [
                "Por vencer",
                "2"
            ]
        ],
        "rows": [
            [
                "Paracetamol",
                "LT-0187 · 12/2027",
                "Disponible"
            ],
            [
                "Suero oral",
                "LT-0692 · 02/2027",
                "Revisar lote"
            ],
            [
                "Vitamina C",
                "LT-0385 · 10/2027",
                "Disponible"
            ],
            [
                "Alcohol en gel",
                "LT-0814 · 01/2027",
                "Revisar lote"
            ]
        ]
    },
    "libreria": {
        "metrics": [
            [
                "Catálogo",
                "4"
            ],
            [
                "Pack escolar",
                "S/ 35"
            ]
        ],
        "rows": [
            [
                "Pack escolar A",
                "Cuadernos y escritura",
                "S/ 35.00"
            ],
            [
                "Cuaderno A4",
                "Cuadriculado · 100 hojas",
                "S/ 7.50"
            ],
            [
                "Set de lápices",
                "12 unidades",
                "S/ 5.00"
            ],
            [
                "Colores escolares",
                "12 tonos",
                "S/ 12.90"
            ]
        ]
    },
    "bodega": {
        "metrics": [
            [
                "Saldo pendiente",
                "S/ 74"
            ],
            [
                "Cuentas",
                "3"
            ]
        ],
        "rows": [
            [
                "Cuenta 001",
                "Último abono S/ 15.00",
                "S/ 25.00"
            ],
            [
                "Cuenta 002",
                "Última compra S/ 19.00",
                "S/ 19.00"
            ],
            [
                "Cuenta 003",
                "Último abono S/ 10.00",
                "S/ 30.00"
            ]
        ]
    },
    "taller": {
        "metrics": [
            [
                "En taller",
                "2"
            ],
            [
                "Listos",
                "1"
            ]
        ],
        "rows": [
            [
                "OS-041",
                "Toyota · Revisión preventiva",
                "Diagnóstico"
            ],
            [
                "OS-042",
                "Kia · Cambio de frenos",
                "En reparación"
            ],
            [
                "OS-043",
                "Hyundai · Afinamiento",
                "Listo"
            ]
        ]
    },
    "restaurante": {
        "metrics": [
            [
                "Mesas",
                "8"
            ],
            [
                "Comandas",
                "3"
            ]
        ],
        "rows": [
            [
                "Mesa 02",
                "1/4 pollo · papas · chicha",
                "Preparando"
            ],
            [
                "Mesa 05",
                "1/2 pollo · ensalada",
                "Pendiente"
            ],
            [
                "Mesa 07",
                "Pollo entero · bebidas",
                "Listo"
            ]
        ]
    }
};

    function staticPanel(project) {
        const brand = project.brand;
        const op = project.operation;
        const lines = conceptRecords[project.id]?.rows || (op ? op.rows.map(([name, detail, value, status]) => [name, detail, op.statuses[status] || "Registrado"]) : (project.rows || []).map(([name, value]) => [name, "", value]));
        const stats = conceptRecords[project.id]?.metrics || project.metrics || [[op?.unit || "Registros", String(lines.length)], ["Estados", String(op?.statuses?.length || 3)]];
        const layouts = {ferreteria:"catalog",botica:"ledger",libreria:"cards",bodega:"ledger",taller:"kanban",restaurante:"kitchen"};
        const layout = layouts[project.id] || brand.layout || "board";
        return `<div class="static-panel" data-layout="${escape(layout)}" role="img" aria-label="Composición estática de ${escape(project.type)}">
            <div class="static-panel-header"><div><img src="${escape(project.logo)}" alt=""><b>${escape(brand.label)}</b></div><small>${escape(brand.sub)}</small></div>
            <div class="static-panel-body"><aside class="static-panel-side"><b>${escape(brand.nav?.[0] || "Resumen")}</b>${(brand.nav || []).slice(1).map(item=>`<span>${escape(item)}</span>`).join("")}<span>Registros</span><span>Informes</span></aside>
            <div class="static-panel-main"><h4>${escape(project.preview || op?.title || project.type)}</h4><div class="panel-stats">${stats.map(([label,value])=>`<div><small>${escape(label)}</small><b>${escape(value)}</b></div>`).join("")}</div>
            <div class="panel-list">${lines.map(([name,detail,value])=>`<div><span><b>${escape(name)}</b>${detail ? `<br><small>${escape(detail)}</small>` : ""}</span><strong>${escape(value)}</strong></div>`).join("")}</div></div></div></div>`;
    }

    function conceptPage(project) {
        const brand = project.brand;
        const facts = conceptFeatures[project.id] || [[brand.nav?.[0] || "Registro", "Organización de registros por código"], [brand.nav?.[1] || "Seguimiento", "Estado y consulta de cada movimiento"], ["Resumen", "Vista de importes y actividad"]];
        return `<div id="system-start"><div class="system-label"><span>Vista del proyecto</span><span>Concepto de diseño</span></div>
            <figure class="project-art"><div class="project-art-head"><img src="${escape(project.logo)}" alt=""><span>${escape(brand.sub)}</span></div><h3>${escape(brand.label)}<span style="color:var(--project-accent)">.</span></h3><img class="art-capture" src="${escape(project.cover)}" alt="Composición del proyecto ${escape(project.name)}" loading="eager"></figure>
            <div class="system-label"><span>Interfaz del sistema</span><span>Vista estática</span></div>${staticPanel(project)}
            <p class="project-image-caption">Registros ilustrativos para mostrar la organización de la interfaz, sin datos de clientes reales.</p>
            <section class="project-functions"><h3>Qué incluye<span class="accent">.</span></h3><div class="feature-grid">${facts.map(([name,detail])=>`<article><b>${escape(name)}</b><span>${escape(detail)}</span></article>`).join("")}</div></section></div>`;
    }

    function showProject(id, trigger) {
        const project = findProject(id);
        if (!project || projectDialog.open) return;
        opener = trigger;
        $("#project-detail").innerHTML = projectDetail(project);
        const content = $("#project-content");
        $("#mobile-project-name").textContent = project.name;
        const style = content.style;
        style.setProperty("--project-paper", project.brand.paper);
        style.setProperty("--project-ink", project.brand.ink);
        style.setProperty("--project-accent", project.brand.accent);
        content.innerHTML = project.kind === "case" ? window.casePage(project) : conceptPage(project);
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
            if (sceneDragged && button.closest("#hero-scene")) return;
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
    let currentView = "";
    let storyMotion;
    let sceneDragged = false;

    function updateTheme() {
        const gravity = document.body.classList.contains("gravity");
        $('meta[name="theme-color"]').content = document.body.dataset.view === "rubros" ? (gravity ? "#00d492" : "#ff2855") : (gravity ? "#050505" : "#fafafa");
    }

    function route() {
        const id = location.hash.slice(1);
        const next = id === "about-story" ? "sobre-mi" : routes.includes(id) ? id : "trabajos";
        const changed = next !== currentView;
        if (changed) {
            storyMotion?.revert();
            storyMotion = null;
            currentView = next;
            document.body.dataset.view = next;
            routes.forEach(name => { $("#" + name).hidden = name !== next; });
            links.forEach(link => {
                if (link.hash === "#" + (next === "coleccion" ? "trabajos" : next)) link.setAttribute("aria-current", "page");
                else link.removeAttribute("aria-current");
            });
            updateTheme();
            if (next === "coleccion") animateGallery();
            if (next === "sobre-mi") requestAnimationFrame(initStoryMotion);
            window.scrollTo({ top:0, behavior:"instant" });
            sound(390);
        }
        if (!changed && id !== "about-story") window.scrollTo({ top:0, behavior:"instant" });
        if (id === "about-story") requestAnimationFrame(() => $("#about-story").scrollIntoView({ behavior:reduced.matches ? "instant" : "smooth" }));
    }

    window.addEventListener("hashchange", route);
    route();

    const clock = $("#local-time");
    function updateClock() {
        try { clock.textContent = new Intl.DateTimeFormat("es-PE", { hour:"2-digit", minute:"2-digit", timeZone:"America/Lima", hour12:false }).format(new Date()); } catch {}
    }
    updateClock();
    setInterval(updateClock, 60000);

    const scene = $("#hero-scene");
    const mover = $(".portrait-mover");
    const sceneCards = $$(".scene-card");
    function moveScene(x, y) {
        if (reduced.matches) return;
        const strength = mobile.matches ? 1 : 1.6;
        mover.style.setProperty("--px", (x * 8 * strength) + "px");
        mover.style.setProperty("--py", (y * 7 * strength) + "px");
        sceneCards.forEach((card, index) => {
            const direction = index % 2 ? -1 : 1;
            const depth = 12 + index % 3 * 6;
            card.style.setProperty("--x", (x * depth * direction * strength) + "px");
            card.style.setProperty("--y", (y * depth * .55 * strength) + "px");
        });
    }

    let start = null;
    scene.addEventListener("pointerdown", event => {
        sceneDragged = false;
        start = { x:event.clientX, y:event.clientY, id:event.pointerId };
    });
    scene.addEventListener("pointermove", event => {
        const bounds = scene.getBoundingClientRect();
        if (event.pointerType === "mouse" && !start) {
            moveScene((event.clientX-bounds.left)/bounds.width*2-1, (event.clientY-bounds.top)/bounds.height*2-1);
        } else if (start?.id === event.pointerId) {
            const dx = event.clientX-start.x;
            const dy = event.clientY-start.y;
            if (Math.abs(dx)+Math.abs(dy)>15) {
                sceneDragged = true;
                moveScene(Math.max(-2,Math.min(2,dx/65)), Math.max(-1.4,Math.min(1.4,dy/90)));
            }
        }
    }, {passive:true});
    function finishDrag() {
        start = null;
        moveScene(0,0);
        setTimeout(() => { sceneDragged = false; }, 350);
    }
    scene.addEventListener("pointerup", finishDrag);
    scene.addEventListener("pointercancel", finishDrag);
    scene.addEventListener("pointerleave", finishDrag);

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

    function initStoryMotion() {
        if (currentView !== "sobre-mi" || reduced.matches || !window.gsap || !window.ScrollTrigger) return;
        gsap.registerPlugin(ScrollTrigger);
        storyMotion = gsap.context(() => {
            document.querySelectorAll(".editorial-statement, .about-notes, .about-code, .experience").forEach(element => {
                gsap.fromTo(element, { opacity:.35, y:22 }, {
                    opacity:1,
                    y:0,
                    duration:.65,
                    ease:"power2.out",
                    clearProps:"opacity,transform",
                    scrollTrigger:{trigger:element,start:"top 91%",once:true}
                });
            });
        }, "#sobre-mi");
        ScrollTrigger.refresh();
    }
})();
