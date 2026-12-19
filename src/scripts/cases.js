(() => {
    const safe = value => String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);

    const cases = {
        favmin: {
            intro: "Tienda de ropa urbana. El punto de partida era dar presencia a la marca y organizar la compra de prendas desde un catálogo web.",
            problem: "El comprador tenía que encontrar la colección, distinguir las prendas y llegar al pedido sin perderse entre páginas.",
            build: "Página de presentación, catálogo, navegación por colecciones y flujo de compra. La dirección visual usa contraste alto, fotografía urbana y titulares de gran tamaño.",
            summary: "Identidad de marca, colección y recorrido de compra.",
            modules: [["01", "Colecciones", "La ropa es protagonista; navegación directa por secciones."], ["02", "Catálogo", "Consulta de artículos desde el escaparate digital."], ["03", "Compra", "Recorrido del producto al pedido."]],
            archive: "assets/favmin-web.png",
            archiveLabel: "Captura conservada del sitio original."
        },
        "favmin-admin": {
            intro: "Panel de administración de Favmin para organizar las operaciones que ocurren detrás de la tienda.",
            problem: "Separar el control comercial de la vista de los compradores y concentrar los pedidos, el stock y el seguimiento interno.",
            build: "Área de gestión de productos, pedidos y control de existencias. Incluye seguimiento por canal, preparación, despacho y disponibilidad por variante.",
            summary: "Pedidos, existencias y control comercial.",
            modules: [["01", "Pedidos", "Seguimiento por etapa de preparación y entrega."], ["02", "Inventario", "Organización de variantes y cantidades."], ["03", "Gestión", "Vista central de la operación."]]
        },
        labarca: {
            intro: "Web para La Barca Restobar, en Chiclayo. Un espacio digital pensado para presentar la carta, la experiencia del restaurante y las opciones de reserva.",
            problem: "Un visitante buscaba entender rápidamente qué tipo de restaurante era, ver su oferta y encontrar cómo reservar o ponerse en contacto.",
            build: "Portada editorial, navegación por la carta y la experiencia, galería y acceso a las reservas y contacto.",
            summary: "Carta, experiencia y reservas en un mismo sitio.",
            modules: [["01", "Carta", "Categorías visibles desde el menú."], ["02", "Experiencia", "Una presentación del ambiente y propuesta gastronómica."], ["03", "Reservas", "Acceso directo a los canales del restaurante."]],
            archive: "assets/labarca-web.png",
            archiveLabel: "Fotografía de la terraza y servicios del restaurante."
        },
        ivam: {
            intro: "Página comercial y sistema administrativo para Servicios Generales IVAM, con atención a las tareas de ventas, personal y productos.",
            problem: "La gestión comercial y los registros diarios necesitaban estar organizados en un mismo entorno, además de una presencia web para las consultas.",
            build: "Sitio comercial y panel administrativo con módulos de clientes, ventas, productos, trabajadores, asistencia y consultas. Integra ventas, almacén y asistencia.",
            summary: "Administración de negocio y presencia comercial.",
            modules: [["01", "Ventas y productos", "Consulta de catálogo y operaciones."], ["02", "Personal", "Organización de trabajadores y asistencia."], ["03", "Consultas", "Registro administrativo de solicitudes comerciales."]]
        },
        tiendita: {
            intro: "La Tiendita de las Mil Cosas: tienda online de productos variados con categorías, ofertas y carrito.",
            problem: "Un catálogo de productos diferentes necesita una navegación ordenada para que las ofertas no se mezclen y el usuario encuentre lo que busca.",
            build: "Catálogo por categorías, presentación de ofertas y flujo de carrito. Se conserva una captura del escaparate y se presenta una composición de sus módulos.",
            summary: "Catálogo variado, promociones y carrito.",
            modules: [["01", "Categorías", "Acceso organizado a distintos tipos de productos."], ["02", "Ofertas", "Visibilidad para artículos promocionados."], ["03", "Carrito", "Selección y revisión de la compra."]],
            archive: "assets/tiendita-modal.png",
            archiveLabel: "Captura conservada del escaparate original."
        },
        logistica: {
            intro: "Panel de trabajo interno para organizar órdenes, contratos y reportes administrativos.",
            problem: "Consultar documentación de logística y distinguir los expedientes pendientes de aquellos que ya seguían su trámite.",
            build: "Interfaz de consulta de órdenes, seguimiento de registros y reportes. Organiza solicitudes, compras, conformidades y estados de trámite.",
            summary: "Consulta, documentación y seguimiento.",
            modules: [["01", "Órdenes", "Organización de registros por código."], ["02", "Contratos", "Separación de documentos y expedientes."], ["03", "Reportes", "Vista de seguimiento para gestión interna."]]
        },
        peluditos: {
            intro: "Sistema veterinario para organizar citas, fichas de pacientes e historial de atención.",
            problem: "La agenda y las consultas de historial debían quedar ordenadas sin mezclar las fichas ni los horarios de atención.",
            build: "Agenda, registro de pacientes y consulta del historial. Agrupa turnos, motivo de consulta e historial por paciente.",
            summary: "Agenda y seguimiento veterinario.",
            modules: [["01", "Agenda", "Horarios y turnos organizados para recepción."], ["02", "Pacientes", "Identificadores y fichas de consulta."], ["03", "Historial", "Seguimiento de atenciones."]]
        }
    };

    const block = (title, content, cls = "") => `<section class="case-panel ${cls}"><h4>${safe(title)}</h4>${content}</section>`;
    const labelRows = rows => `<div class="case-table">${rows.map(([a,b,c,d]) => `<div class="case-table-row"><b>${safe(a)}</b><span>${safe(b)}</span><span>${safe(c)}</span>${d ? `<strong>${safe(d)}</strong>` : ""}</div>`).join("")}</div>`;
    const flow = labels => `<div class="case-flow">${labels.map((label,index) => `<div><span>${String(index+1).padStart(2,"0")}</span><strong>${safe(label)}</strong></div>`).join("")}</div>`;
    const bars = (rows, currency = false) => `<div class="case-bars">${rows.map(([title,value,max=100]) => `<div><span>${safe(title)}</span><i><b style="width:${Math.min(100, value/max*100)}%"></b></i><strong>${currency ? "S/ " + value.toLocaleString("en-US", {minimumFractionDigits:2, maximumFractionDigits:2}) : value}</strong></div>`).join("")}</div>`;
    const image = (path,alt) => `<img class="case-archive" src="${safe(path)}" alt="${safe(alt)}">`;
    const appHeader = (title, items) => `<div class="case-app-header"><b>${safe(title)}</b><div>${items.map(item=>`<span>${safe(item)}</span>`).join("")}</div></div>`;

    const visuals = {
        favmin: p => `<div class="favmin-look">${image(p.case.archive,"Portada original de Favmin")}<div class="urban-side"><span>COLECCIÓN URBANA</span><strong>Moda de calle</strong><p>Polos oversize · casacas · accesorios</p></div></div>
            <div class="case-split">${block("Del escaparate al pedido", flow(["Colección", "Producto", "Carrito", "Pedido"]), "fav-flow")}
            ${block("Estructura de producto", `<div class="fashion-detail"><div class="fashion-shirt" aria-hidden="true"></div><div><b>Polo oversize algodón</b><span>Color</span><div class="swatches"><i></i><i></i><i></i></div><span>Tallas</span><div class="size-strip"><i>S</i><i>M</i><i>L</i><i>XL</i></div><small>S/ 79.00 · Disponible</small></div></div>`)}</div>`,
        "favmin-admin": () => `<div class="case-app admin-app">${appHeader("FAVMIN / ADMIN",["Resumen","Pedidos","Productos","Stock"])}
            <div class="admin-grid"><div class="admin-revenue"><div><small>Ventas del día</small><strong>S/ 1,284.00</strong><span>Pedidos pagados · tienda y WhatsApp</span></div>${bars([["Pagado",784,1284],["Despachado",340,1284],["Entregado",160,1284]],true)}</div>
            ${block("Movimientos de pedidos", labelRows([["Polo oversize","Yape · 14:25","Pagado","S/ 79.00"],["Casaca denim","Tarjeta · 13:12","Despachado","S/ 189.00"],["Gorra urbana","Plin · 12:40","Entregado","S/ 45.00"],["Jogger cargo","Yape · 11:18","Preparando","S/ 119.00"]]))}
            ${block("Stock por variante", bars([["Polo / M",18,25],["Polo / L",11,25],["Casaca / M",7,25],["Casaca / L",12,25]]))}
            </div></div><div class="case-split">${block("Pedido",flow(["Registro","Preparación","Entrega"]))}${block("Catálogo",labelRows([["Polo oversize","Negro","M","18 und."],["Polo oversize","Blanco","L","11 und."],["Casaca denim","Azul","M","7 und."]]))}</div>`,
        labarca: p => `<div class="barca-look">${image("proyectos/labarca/assets/terraza-dia.jpg","Terraza de La Barca Restobar")}<div class="barca-note"><span>CHICLAYO</span><b>Sabor norteño</b><span>Manuel María Izaga 936 · Chiclayo</span></div></div>
            <div class="barca-board"><div><small>LA CARTA</small><strong>Sabores del mar</strong><span>Ceviche clásico · arroz con mariscos</span><span>Parrillas al carbón · coctelería</span></div><div><small>EXPERIENCIA</small><strong>Salón y terraza</strong><span>Almuerzo · cena · celebraciones</span><span>Chiclayo, Lambayeque</span></div><div><small>RESERVAS</small><strong>Consulta de mesa</strong><span>Lun–Jue · 10:00–23:00</span><span>WhatsApp · 926 954 844</span></div></div>`,
        ivam: () => `<div class="case-app ivam-app"><aside><b>IVAM.</b><small>Administración</small><span class="active">Resumen</span><span>Clientes</span><span>Ventas</span><span>Productos</span><span>Trabajadores</span><span>Asistencia</span><span>Consultas web</span></aside>
            <main><div class="ivam-heading"><div><small>OPERACIONES</small><h3>Panel de gestión</h3></div><span>Ventas y personal · diciembre</span></div>
            <div class="ivam-revenue"><small>Facturación semanal</small><strong>S/ 4,850.00</strong>${bars([["Lun",840,1600],["Mar",1150,1600],["Mié",1580,1600],["Jue",1280,1600]],true)}</div>
            ${block("Últimas ventas",labelRows([["Madera pino","6 piezas","Pagado","S/ 240.00"],["Tablero MDF","2 planchas","Facturado","S/ 160.00"],["Instalación","Mano de obra","Por cobrar","S/ 280.00"]]))}
            <div class="case-split">${block("Movimiento de productos",bars([["Madera",14,20],["Tableros",9,20],["Accesorios",17,20]]))}${block("Consultas comerciales",labelRows([["Cotización","Muebles a medida","Abierta"],["Consulta","Mantenimiento","Revisada"]]))}</div></main></div>
            <div class="case-split">${block("Gestión interna",flow(["Clientes","Ventas","Productos","Personal"]))}${block("Asistencia",labelRows([["Luis M.","08:00","Entrada"],["Rosa P.","08:05","Entrada"],["Carlos V.","17:00","Salida"]]))}</div>`,
        tiendita: p => `<div class="case-app tiendita-app">${appHeader("✦  LAS MIL COSAS",["Hogar","Accesorios","Ofertas","Carrito"])}<div class="shop-banner"><div><small>CATÁLOGO DIGITAL</small><strong>Organiza tu hogar</strong><span>Hogar · accesorios · regalos</span></div><div class="shop-decor">✦</div></div>
            <div class="shop-categories"><div><i class="goods-icon home"></i><b>Hogar</b></div><div><i class="goods-icon bag"></i><b>Accesorios</b></div><div><i class="goods-icon gift"></i><b>Regalos</b></div><div><i class="goods-icon tag"></i><b>Ofertas</b></div></div>
            <div class="shop-catalog"><div class="shop-products">${[["Caja organizadora","S/ 25.00","box"],["Bolso reutilizable","S/ 18.00","bag"],["Set de regalo","S/ 35.00","gift"]].map(([name,price,icon])=>`<article><div><i class="goods-icon ${icon}"></i></div><b>${name}</b><small>${price}</small><span>Disponible</span></article>`).join("")}</div><section class="shop-cart"><h4>Mi carrito</h4><div><span>2 cajas organizadoras</span><b>S/ 50.00</b></div><div><span>Bolso reutilizable</span><b>S/ 18.00</b></div><div class="shop-total"><span>Total</span><strong>S/ 68.00</strong></div><small>Recojo en tienda · 17:00</small></section></div></div><div class="case-split">${block("Archivo del escaparate",image(p.case.archive,"Captura original de la Tiendita"))}${block("Carrito y promociones",flow(["Categoría","Artículo","Carrito","Total"]))}</div>`,
        logistica: () => `<div class="case-app logistics-app">${appHeader("CONTROL LOGÍSTICO",["Órdenes","Contratos","Reportes"])}<div class="log-header"><div><small>REGISTRO ADMINISTRATIVO</small><h3>Seguimiento documental</h3></div><span class="doc-tab">DICIEMBRE 2026</span></div>
            <div class="log-balance"><div><small>Órdenes registradas</small><strong>S/ 4,850.00</strong></div><div><small>Conformidad y devengado</small><strong>S/ 2,250.00</strong></div></div>
            ${block("Órdenes y comprobantes",labelRows([["Útiles de oficina","Compra directa","En trámite","S/ 850.00"],["Tóner HP 85A","Orden de compra","Registrado","S/ 1,750.00"],["Mantenimiento PC","Orden de servicio","Conformidad","S/ 1,200.00"],["Cableado Cat 6","Orden de compra","Devengado","S/ 1,050.00"]]))}
            <div class="case-split">${block("Expedientes por estado",bars([["Registrado",1,4],["En trámite",1,4],["Conformidad",2,4]]))}${block("Control documental",flow(["Registro","Revisión","Trámite","Archivo"]))}</div></div>`,
        peluditos: () => `<div class="case-app pets-app">${appHeader("Mis Peluditos",["Agenda","Pacientes","Historial"])}<div class="pets-heading"><div><small>AGENDA VETERINARIA</small><h3>Turnos de atención</h3></div><img src="assets/marcas/peluditos.png" alt=""></div><div class="pets-calendar"><div class="calendar-day"><span>LUN</span><b>14</b></div><div class="calendar-day"><span>MAR</span><b>15</b></div><div class="calendar-day selected"><span>MIÉ</span><b>16</b></div><div class="calendar-day"><span>JUE</span><b>17</b></div><div class="calendar-day"><span>VIE</span><b>18</b></div></div><div class="pet-timeline">${[["09:30","Luna · Canina","Vacuna anual","check"],["10:15","Milo · Felino","Consulta general","open"],["11:00","Rocky · Canino","Desparasitación","next"],["12:00","Nala · Felina","Control preventivo","next"]].map(([time,id,title,state])=>`<div><b>${time}</b><article class="${state}"><span>${id}</span><strong>${title}</strong></article></div>`).join("")}</div></div>
            <div class="case-split">${block("Ficha de consulta",`<div class="pet-profile"><img src="assets/marcas/peluditos.png" alt=""><div><strong>Luna · Mestiza</strong><small>Canina · 3 años · 12 kg</small><span>Control preventivo anual</span></div></div>`)}${block("Historial de atención",labelRows([["14 de noviembre","Desparasitación","Completada"],["17 de diciembre","Vacuna anual","Atendida"]]))}</div>`
    };

    function caseVisual(project) {
        const brand = project.brand;
        return `<div class="case-study" data-case="${project.id}" style="--case-ink:${brand.ink};--case-accent:${brand.accent};--case-paper:${brand.paper}">
            <header class="case-brand"><img src="${project.logo}" alt="" width="60" height="60"><div><strong>${safe(brand.label)}</strong><span>${safe(brand.sub)}</span></div><span class="case-role">${safe(project.type)}</span></header>
            <div class="case-body">${visuals[project.id](project)}</div>
        </div>`;
    }

    function casePage(project) {
        const data = project.case;
        return `<div class="case-page" id="system-start">
            <div class="system-label"><span>Operación y experiencia</span><span>${safe(project.sector)}</span></div>
            ${caseVisual(project)}
            <p class="project-image-caption"> ${data.archiveLabel ? safe(data.archiveLabel) + " " : ""}Datos operativos ilustrativos.</p>
            <section class="case-explainer"><h3>${safe(data.summary)}</h3><div class="case-modules">${data.modules.map(([number,title,desc])=>`<article><span>${number}</span><div><b>${safe(title)}</b><p>${safe(desc)}</p></div></article>`).join("")}</div></section>
            ${project.id === "labarca" ? `<a class="primary-button" href="${safe(project.url)}" target="_blank" rel="noopener">Visitar La Barca <span>↗</span></a>` : ""}
        </div>`;
    }

    for (const project of window.PORTFOLIO.real) {
        const data = cases[project.id];
        Object.assign(project, {
            case: data,
            kind: "case",
            origin: "Trabajo realizado",
            intro: data.intro,
            problem: data.problem,
            build: data.build,
            area: project.id === "labarca" ? "Chiclayo" : "Trabajo realizado",
            url: project.id === "labarca" ? project.url : null
        });
    }

    window.caseVisual = caseVisual;
    window.casePage = casePage;
})();
