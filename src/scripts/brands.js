(() => {
    const definitions = {
        ferreteria: {
            label: "EL MAESTRO", sub: "MOSTRADOR / ALMACÉN", theme: "industrial", ink: "#25251f", accent: "#ffbd3e", paper: "#f1eadb",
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
        almacen: {
            label: "COSTA NORTE", sub: "CENTRO DE DISTRIBUCIÓN", theme: "warehouse", ink: "#274b6b", accent: "#96bbdb", paper: "#e7edf4",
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
        labarca: { label: "LA BARCA", sub: "RESTOBAR", ink: "#713d2b", accent: "#d8916f", paper: "#f6e6dc" },
        ivam: { label: "IVAM", sub: "SERVICIOS GENERALES", ink: "#184b35", accent: "#c7dda8", paper: "#f0eee3" },
        tiendita: { label: "MIL COSAS", sub: "TIENDA & CATÁLOGO", ink: "#853d55", accent: "#ffe199", paper: "#fff1e6" },
        logistica: { label: "LOGÍSTICA", sub: "CONTROL DE ÓRDENES", ink: "#314b72", accent: "#88b8e5", paper: "#e8eef7" },
        peluditos: { label: "Mis Peluditos Veterinaria", sub: "GESTIÓN VETERINARIA", ink: "#62457b", accent: "#C4A1E0", paper: "#faf5fc" },
        "agente-ia": {label:"Agente IA · WhatsApp",sub:"ATENCIÓN Y PEDIDOS",ink:"#104b3a",accent:"#a5e7b6",paper:"#e3f2e6"},
        tapreview: {label:"TapReview",sub:"RESEÑAS · NFC · QR",ink:"#24355b",accent:"#ffc857",paper:"#eef1f9"}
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

    const presentations = {
        "agente-ia":["agent","Agente IA","Atención conversacional","Automatización","Seis capas"],
        tapreview:["review","TapReview","Reputación local","Captación de reseñas","NFC y QR"],
        favmin:["lookbook","Favmin","Colección","Identidad de marca","Compra y catálogo"],
        "favmin-admin":["commerce","Favmin Admin","Gestión comercial","Inventario","Conversión"],
        labarca:["restobar","La Barca","La experiencia","Salón y reservas","Carta"],
        tiendita:["retail","La Tiendita","Tienda digital","Catálogo","Pedido y entrega"],
        ivam:["projects","IVAM","Proyectos","Cotizaciones","Control de obra"],
        logistica:["manifest","Panel Logístico","Logística","Documentación","Recepción"],
        peluditos:["vet","Mis Peluditos","Salud animal","Historial clínico","Agenda"],
        ferreteria:["hardware","El Maestro","Mostrador","Inventario","Venta y caja"],
        botica:["pharmacy","Santa Rosa","Farmacia","Control FEFO","Dispensación"],
        libreria:["schoolshop","Punto y Coma","Campaña escolar","Lista escolar","Reposición"],
        taller:["garage","Motor Sur","Taller","Diagnóstico","Orden de servicio"],
        bodega:["ledger","Don Lucho","Comercio local","Fiados y cobros","Caja diaria"],
        restaurante:["kitchen","Brasa y Sazón","Cocina","Salón","Comandas"],
        almacen:["warehouse","Costa Norte","Distribución","Ubicaciones","Despacho"],
        lavanderia:["laundry","Espuma Norte","Lavandería","Recepción","Seguimiento"],
        barberia:["barber","Corte 21","Barbería","Sillones","Reservas"],
        academia:["education","Horizonte","Educación","Matrícula","Asistencia"],
        consultorio:["dental","Sonrisa Norte","Odontología","Ficha clínica","Agenda"],
        mantenimiento:["field","Casa & Gestión","Servicio de campo","Solicitudes","Planificación"],
        reparto:["delivery","Ruta Norte","Distribución local","Ruta","Entrega y cobros"]
    };
    const marks = {
        "agente-ia": "M6 8h38v28H20L9 43v-7H6zM13 17h24v4H13zM13 25h17v4H13z",
        tapreview: "M25 4l6 14 15 2-11 10 4 16-14-8-14 8 4-16L4 20l15-2z",
        favmin: "M9 9h29v8H18v8h16v8H18v10H9z",
        "favmin-admin": "M9 10h15v15H9zM28 10h13v9H28zM28 23h13v18H28zM9 29h15v12H9z",
        labarca: "M8 31h34l-7 9H15zM24 6 10 28h14zM28 9v19h12z",
        tiendita: "M11 17h28l3 25H8zM19 17v-5a6 6 0 0 1 12 0v5",
        ivam: "M7 39 22 11h7L14 39zM26 22l17 17H31l-10-10z",
        logistica: "M8 11h34v28H8zM15 17h20v4H15zM15 25h12v4H15zM15 33h17v3H15z",
        peluditos: "M25 21c-7 0-14 9-12 15 2 5 8 4 12 1 4 3 10 4 12-1 2-6-5-15-12-15zM13 9a5 7 0 1 0 0 14 5 7 0 1 0 0-14zM25 5a5 7 0 1 0 0 14 5 7 0 1 0 0-14zM37 9a5 7 0 1 0 0 14 5 7 0 1 0 0-14z",
        ferreteria: "M35 7 43 15l-9 9-7-7-19 22 4 4 20-20-6-6z",
        botica: "M20 8h10v12h12v10H30v12H20V30H8V20h12z",
        libreria: "M7 10q12-4 18 6 6-10 18-6v29q-12-3-18 5-6-8-18-5zM25 16v27",
        taller: "M8 28a17 17 0 0 1 34 0H8zM25 28l10-12M14 36h22v6H14z",
        bodega: "M8 20 13 9h24l5 11zM11 25h28v17H11zM19 28h12v14H19z",
        restaurante: "M25 5c0 12 12 14 12 25a12 12 0 0 1-24 0c0-8 7-12 12-19zM25 25c-7 8-6 14 0 14s7-6 0-14z",
        almacen: "M7 19 25 8l18 11v22H7zM14 25h22v16H14zM14 31h22M25 25v16",
        lavanderia: "M10 8h30v34H10zM15 13h20v5H15zM25 22a8 8 0 1 0 0 16 8 8 0 1 0 0-16z",
        barberia: "M11 10a7 7 0 1 0 0 14 7 7 0 0 0 6-4l24 22 4-4-24-23 9-9-4-4-9 9a7 7 0 0 0-6-1zM10 30a7 7 0 1 0 0 14 7 7 0 0 0 6-11l8-8",
        academia: "M5 18 25 7l20 11-20 11zM12 25v11l13 7 13-7V25l-13 7z",
        consultorio: "M25 11c12-10 22 0 15 14l-7 16c-2 4-5 1-5-5s-6-6-6 0-3 9-5 5L10 25C3 11 13 1 25 11z",
        mantenimiento: "M9 16 25 5l16 11v26H9zM19 30l6-10 6 10-6 8z",
        reparto: "M7 12h25v21H7zM32 20h8l5 7v6H32zM15 33a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM36 33a6 6 0 1 0 0 12 6 6 0 0 0 0-12z"
    };
    function mark(project) {
        const {ink, accent} = project.brand;
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50"><rect width="50" height="50" rx="12" fill="${ink}"/><path d="${marks[project.id]}" fill="${accent}" stroke="${accent}" stroke-width="1.3" stroke-linejoin="round" fill-rule="evenodd"/></svg>`;
        return `data:image/svg+xml,${encodeURIComponent(svg)}`;
    }

    const portfolio = window.PORTFOLIO;
    portfolio.all.sort((a,b) => Object.keys(presentations).indexOf(a.id) - Object.keys(presentations).indexOf(b.id));
    portfolio.featured = ["favmin", "ferreteria", "peluditos", "restaurante", "labarca", "almacen"];
    for (const project of portfolio.all) {
        const brand = definitions[project.id];
        project.brand = brand;
        project.logo = mark(project);
        [project.architecture,project.cardTitle,project.detailHeading,project.problemHeading,project.solutionHeading] = presentations[project.id];
        project.ink = brand.ink;
        project.accent = brand.accent;
        project.tint = brand.paper;
        project.cover = `assets/capturas/v3/${project.id}.webp`;
    }

    window.BRANDS = { definitions, mountIdentity, brandHeader };
})();
