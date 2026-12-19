(() => {
    const definitions = {
        ferreteria: {
            label: "EL MAESTRO", sub: "MOSTRADOR / ALMACÉN", theme: "industrial", ink: "#292922", accent: "#ffc900", paper: "#eee9dd",
            nav: ["Inventario", "Venta"], detail: "Control de materiales", font: "mono", layout: "catalog"
        },
        botica: {
            label: "santa rosa", sub: "Gestión farmacéutica", theme: "clinical", ink: "#086459", accent: "#81e5bc", paper: "#eff9f5",
            nav: ["Lotes y alertas", "Caja", "Cierre diario"], detail: "Control por lote", layout: "clinical"
        },
        libreria: {
            label: "punto y coma", sub: "ÚTILES · PAPELERÍA", theme: "paper", ink: "#39244c", accent: "#ffb9d9", paper: "#fff2e8",
            nav: ["Catálogo", "Pedido"], detail: "Campaña escolar", layout: "tiles"
        },
        bodega: {
            label: "Don Lucho", sub: "LIBRETA DIGITAL", theme: "ledger", ink: "#774522", accent: "#dfc581", paper: "#f8eed9",
            nav: ["Libreta de fiados", "Mostrador", "Cuadre"], detail: "Caja y cuentas", layout: "ledger"
        },
        taller: {
            label: "MOTOR SUR", sub: "WORKSHOP / ÓRDENES", theme: "garage", ink: "#191e24", accent: "#ff7d35", paper: "#20272e",
            nav: ["Órdenes", "Ficha técnica", "Ingreso"], detail: "Taller operativo", layout: "garage"
        },
        restaurante: {
            label: "Brasa & Sazón", sub: "SALÓN / COCINA", theme: "kitchen", ink: "#632718", accent: "#f2bf4c", paper: "#f5e5ce",
            nav: ["Carta", "Comanda", "Cocina"], detail: "Servicio de salón", layout: "tiles"
        },
        residencial: {
            label: "brisas", sub: "ADMINISTRACIÓN RESIDENCIAL", theme: "estate", ink: "#30584b", accent: "#d4e9a3", paper: "#e8eee4",
            nav: ["Solicitudes", "Seguimiento"], detail: "Atención a residentes", layout: "board"
        },
        almacen: {
            label: "COSTA NORTE", sub: "CENTRO DE DISTRIBUCIÓN", theme: "warehouse", ink: "#193c5c", accent: "#f1bd39", paper: "#e7edf1",
            nav: ["Órdenes", "Despachos"], detail: "Recepción y despacho", layout: "table"
        },
        lavanderia: {
            label: "espuma norte", sub: "LAVADO & ENTREGA", theme: "laundry", ink: "#25658c", accent: "#8fe7ed", paper: "#e8f6f7",
            nav: ["Pedidos", "Recepción"], detail: "Flujo de lavado", layout: "board"
        },
        barberia: {
            label: "CORTE XXI", sub: "BARBER STUDIO", theme: "barber", ink: "#30332d", accent: "#c5aa6a", paper: "#e6e0d1",
            nav: ["Citas", "Nueva reserva"], detail: "Agenda de sillones", layout: "schedule"
        },
        consultorio: {
            label: "sonrisa norte", sub: "AGENDA / RECEPCIÓN", theme: "dental", ink: "#344f80", accent: "#c9d7ff", paper: "#eef0f9",
            nav: ["Turnos", "Registrar"], detail: "Agenda de atención", layout: "schedule"
        },
        academia: {
            label: "HORIZONTE", sub: "CONTROL ACADÉMICO", theme: "school", ink: "#352968", accent: "#f3d26b", paper: "#eee9f8",
            nav: ["Matrículas", "Registro"], detail: "Seguimiento académico", layout: "table"
        },
        mantenimiento: {
            label: "Casa & Gestión", sub: "ORDEN DE SERVICIO", theme: "service", ink: "#422b21", accent: "#f9b96f", paper: "#fff1de",
            nav: ["Servicios", "Seguimiento"], detail: "Mantenimiento de inmuebles", layout: "board"
        },
        reparto: {
            label: "RUTA NORTE", sub: "DESPACHO LOCAL", theme: "delivery", ink: "#1e384c", accent: "#b3ed7c", paper: "#e5efe5",
            nav: ["Rutas", "Nuevos envíos"], detail: "Control de entregas", layout: "route"
        },
        favmin: { label: "FAVMIN", sub: "URBAN WEAR", ink: "#171717", accent: "#d3fa4e", paper: "#e5e3dd" },
        "favmin-admin": { label: "FAVMIN / ADMIN", sub: "GESTIÓN COMERCIAL", ink: "#20251d", accent: "#d3fa4e", paper: "#e6ebdf" },
        labarca: { label: "LA BARCA", sub: "RESTOBAR", ink: "#473724", accent: "#d6b779", paper: "#eee6d7" },
        ivam: { label: "IVAM", sub: "SERVICIOS GENERALES", ink: "#184b35", accent: "#c7dda8", paper: "#f0eee3" },
        tiendita: { label: "MIL COSAS", sub: "TIENDA & CATÁLOGO", ink: "#853d55", accent: "#ffe199", paper: "#fff1e6" },
        logistica: { label: "LOGÍSTICA", sub: "CONTROL DE ÓRDENES", ink: "#174764", accent: "#a7d3e5", paper: "#e9f0f0" },
        peluditos: { label: "MIS PELUDITOS", sub: "AGENDA VETERINARIA", ink: "#214b76", accent: "#98c7ef", paper: "#eef5fc" }
    };

    const safe = value => String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);

    function mountIdentity(root, project) {
        const brand = definitions[project.id];
        root.dataset.brand = project.id;
        root.dataset.theme = brand.theme;
        root.dataset.layout = brand.layout;
        root.style.setProperty("--app-ink", brand.ink);
        root.style.setProperty("--app-accent", brand.accent);
        root.style.setProperty("--app-paper", brand.paper);
        root.addEventListener("click", event => {
            const target = event.target.closest("[data-system-section]");
            if (!target) return;
            const sections = root.querySelectorAll(".system-panel");
            const index = Number(target.dataset.systemSection);
            const panel = sections[index];
            if (!panel) return;
            panel.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
            panel.animate([{ opacity: .62 }, { opacity: 1 }], { duration: 380 });
        });
    }

    function brandHeader(project) {
        const brand = definitions[project.id];
        return `<div class="system-top brand-top">
            <div class="brand-lockup"><img class="brand-logo" src="assets/marcas/${project.id}.png" width="52" height="52" alt=""><div><strong>${safe(brand.label)}</strong><small>${safe(brand.sub)}</small></div></div>
            <div class="brand-context"><i></i>${safe(brand.detail)}</div>
        </div><nav class="brand-nav" aria-label="Secciones del sistema">${brand.nav.map((name, index) => `<button type="button" data-system-section="${index}">${safe(name)}</button>`).join("")}</nav>`;
    }

    for (const project of window.PORTFOLIO.all) {
        const brand = definitions[project.id];
        project.brand = brand;
        project.logo = `assets/marcas/${project.id}.png`;
        project.ink = brand.ink;
        project.accent = brand.accent;
        project.tint = brand.paper;
        project.cover = `assets/capturas/v3/${project.id}.webp`;
    }

    window.BRANDS = { definitions, mountIdentity, brandHeader };
})();
