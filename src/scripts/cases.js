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

    const profiles = {
        peluditos: {title:"Agenda veterinaria", metric:"18", unit:"citas de hoy", detail:"11 atendidas", summaries:[["Consultas","S/ 540.00"],["Vacunas","6"],["Próximo turno","11:30"]], activities:[["09:30","Luna · Consulta","Atendida"],["10:15","Milo · Vacuna","Confirmada"],["11:30","Rocky · Control","En espera"],["12:15","Nala · Revisión","Reservada"]], tabs:["Inicio","Citas","Pacientes","Perfil"]},
        consultorio: {title:"Recepción clínica", metric:"14", unit:"citas programadas", detail:"8 atendidas", summaries:[["Caja","S/ 680.00"],["Salas","2 libres"],["Próximo turno","10:30"]], activities:[["09:00","M. Vargas · Limpieza","Atendida"],["09:30","R. Salazar · Control","Atendida"],["10:30","CLI-408 · Evaluación","En espera"],["11:00","CLI-912 · Consulta","Confirmada"]], tabs:["Inicio","Agenda","Pacientes","Perfil"]},
        barberia: {title:"Reservas del día", metric:"12", unit:"servicios reservados", detail:"7 completados", summaries:[["Ingresos","S/ 285.00"],["Sillones","3 activos"],["Próxima cita","13:00"]], activities:[["10:00","M. Rojas · Corte","Atendido"],["11:00","L. Díaz · Barba","Confirmado"],["13:00","R. Pérez · Degradado","Reservado"],["14:30","A. Vega · Corte","Pendiente"]], tabs:["Inicio","Agenda","Servicios","Perfil"]},
        reparto: {title:"Mis entregas", metric:"24", unit:"paradas de la ruta", detail:"16 entregadas", summaries:[["Cobros","S/ 192.00"],["En ruta","5 pedidos"],["Siguiente","14:30"]], activities:[["12:20","ORD-912 · Oquendo","Entregado"],["13:05","ORD-913 · SMP","En ruta"],["14:30","ORD-914 · Los Olivos","Asignado"],["15:15","ORD-915 · Callao","Pendiente"]], tabs:["Inicio","Rutas","Pedidos","Perfil"]},
        favmin: {title:"Nueva colección", categories:["Polos","Casacas","Accesorios"], products:[["Polo oversize",79,24,"shirt"],["Casaca denim",189,12,"jacket"]], activity:[["ORD-8492","Pagado · Yape","14:25"],["ORD-8493","Despachado","15:10"]], sales:[5,8,6,12,9,14,11], stockLabel:"Tallas M, L y XL"},
        tiendita: {title:"Para tu hogar", categories:["Hogar","Regalos","Ofertas"], products:[["Caja organizadora",25,34,"box"],["Bolso reutilizable",18,26,"bag"]], activity:[["ORD-5812","Pagado · Plin","10:40"],["ORD-5813","Recojo en tienda","17:00"]], sales:[8,5,9,11,7,14,10], stockLabel:"Disponible para recojo"},
        libreria: {title:"Campaña escolar", categories:["Cuadernos","Escritura","Útiles"], products:[["Cuaderno A4",7.5,72,"notebook"],["Colores x 12",12.9,48,"pencils"]], activity:[["ORD-4021","Pagado · Yape","09:25"],["ORD-4022","Empacado","11:30"]], sales:[12,8,16,11,19,15,20], stockLabel:"Entrega en tienda"},
        bodega: {title:"Compra diaria", categories:["Abarrotes","Bebidas","Despensa"], products:[["Arroz extra 1 kg",5.8,42,"rice"],["Aceite vegetal 1 L",9.9,28,"bottle"]], activity:[["ORD-7284","Pagado · Efectivo","09:15"],["ORD-7285","Por cobrar","11:10"]], sales:[12,9,16,11,15,22,18], stockLabel:"Stock de mostrador"},
        restaurante: {title:"Pide tu favorito", categories:["Brasa","Combos","Bebidas"], products:[["1/4 pollo a la brasa",22,18,"meal"],["Chicha morada",8,24,"drink"]], activity:[["ORD-1802","Pagado · Yape","13:20"],["ORD-1803","En preparación","13:35"]], sales:[5,10,18,13,21,17,24], stockLabel:"Disponibilidad del turno"},
        "favmin-admin": {title:"Ventas y pedidos", kpis:[["Ventas","S/ 4,850.00","+12%"],["Pedidos","64","+8%"],["En despacho","12","Hoy"],["Stock","284","Unidades"]], bars:[540,620,480,850,690,970,700], donuts:[["Entregados",72,"En tránsito"],["Pago digital",84,"Efectivo"]], monthly:[["Ticket promedio","S/ 75.78"],["Reembolsos","S/ 180.00"],["Unidades vendidas","86"]], chart:"Ventas (S/)"},
        logistica: {title:"Control de adquisiciones", kpis:[["Órdenes","38","+6"],["Compra","S/ 18,450","Diciembre"],["En trámite","12","Pendientes"],["Conforme","26","Órdenes"]], bars:[1650,2400,1850,3150,2200,4200,3000], donuts:[["Conformidad",68,"En trámite"],["Compras",76,"Servicios"]], monthly:[["Devengado","S/ 12,250"],["Contratos activos","8"],["Solicitudes","14"]], chart:"Monto por día (S/)"},
        botica: {title:"Inventario y caja", kpis:[["Ventas hoy","S/ 428.50","+9%"],["Referencias","386","Activas"],["Lotes próximos","3","Revisar"],["Stock","1,240","Unidades"]], bars:[380,420,510,460,590,620,428.5], donuts:[["Medicamentos",65,"Otros"],["Venta digital",58,"Efectivo"]], monthly:[["Reposición","S/ 1,280"],["Lotes revisados","24"],["Ticket medio","S/ 24.50"]], chart:"Caja diaria (S/)"},
        lavanderia: {title:"Pedidos y entregas", kpis:[["Ventas","S/ 1,248.00","+10%"],["Pedidos","42","Semana"],["En lavado","12","86.5 kg"],["Listos","9","Recojo"]], bars:[120,180,160,215,188,245,140], donuts:[["Entregados",71,"En proceso"],["Lavado regular",63,"Especial"]], monthly:[["Kilos procesados","368 kg"],["Ticket medio","S/ 29.71"],["Recojos hoy","9"]], chart:"Ingresos (S/)"},
        academia: {title:"Matrícula y asistencia", kpis:[["Matrículas","84","+12"],["Cuotas","S/ 8,400","Mes"],["Asistencia","89%","Promedio"],["Grupos","4","Activos"]], bars:[72,76,74,81,78,84,79], donuts:[["Asistencia",89,"Ausencias"],["Cuotas pagadas",78,"Pendientes"]], monthly:[["Pendiente","S/ 1,850"],["Alumnos nuevos","12"],["Clases","36"]], chart:"Asistencia por día"},
        labarca: {title:"sabor norteño.", description:"Pescados, mariscos y parrillas al carbón en Chiclayo.", menu:["Inicio","La carta","Experiencia","Reservas"], action:"Reservar mesa", facts:[["Carta","Ceviches · tiraditos"],["Ambiente","Salón y terraza"],["Horario","Lun–Jue · 10:00–23:00"],["Ubicación","M. M. Izaga 936"]], art:"restobar", image:"proyectos/labarca/assets/terraza-dia.jpg"},
        ivam: {title:"soluciones que construyen.", description:"Servicios generales, suministros y gestión de operaciones para empresas.", menu:["Inicio","Servicios","Proyectos","Contacto"], action:"Solicitar cotización", facts:[["Servicios","Instalación y mantenimiento"],["Suministros","Madera · MDF"],["Atención","Lun–Vie · 08:00–17:00"],["Canal","Consulta comercial"]], art:"corporate"},
        residencial: {title:"vivir mejor, juntos.", description:"Administración de espacios comunes, cuotas y atención a residentes.", menu:["Inicio","Conjunto","Gestión","Contacto"], action:"Consultar disponibilidad", facts:[["Conjunto","3 bloques"],["Unidades","72 departamentos"],["Cuota","S/ 150.00 mensual"],["Atención","Lun–Sáb · 09:00–18:00"]], art:"residential"},
        mantenimiento: {title:"tu espacio, en buenas manos.", description:"Mantenimiento de instalaciones y servicios técnicos con seguimiento de órdenes.", menu:["Inicio","Servicios","Cobertura","Contacto"], action:"Solicitar visita", facts:[["Servicios","Electricidad · gasfitería"],["Visita","Desde S/ 60.00"],["Agenda","08:30–17:00"],["Cobertura","Lima Norte · Callao"]], art:"maintenance"},
        ferreteria: {title:"Caja y almacén", categories:["Construcción","Electricidad","Herramientas"], items:[["MAT-042","Cemento tipo I","A-01","48 bolsas",31.5],["ELE-014","Cable THW 14","C-02","86 m",3.8],["FIJ-018","Tornillo madera","D-04","4 cajas",12.5],["MAT-018","Arena fina","A-03","21 sacos",6],["HER-008","Llave ajustable","E-01","3 und.",24],["ELE-025","Tomacorriente","C-05","32 und.",9.5]], qty:[3,12,2], order:"VT-1286", operator:"L. Ramos"},
        taller: {title:"Órdenes de taller", categories:["Repuestos","Fluidos","Mano de obra"], items:[["REP-042","Pastillas de freno","B-02","8 juegos",145],["LUB-014","Líquido DOT 4","A-03","12 botellas",35],["SRV-028","Mano de obra","Bahía 2","1 servicio",80],["REP-015","Filtro de aceite","B-01","18 und.",28],["LUB-012","Aceite 10W-40","A-01","22 L",45],["REP-048","Bujía NGK","B-04","32 und.",18]], qty:[1,1,1], order:"OS-2042", operator:"M. Rojas"},
        almacen: {title:"Control de despacho", categories:["Construcción","Mercancía","Embalaje"], items:[["ALM-042","Cemento tipo I","P1-04","148 bolsas",31.5],["ALM-018","Tablero MDF","P2-03","36 planchas",80],["ALM-029","Caja cartón","P3-01","240 und.",4.5],["ALM-031","Film stretch","P4-02","48 rollos",23],["ALM-039","Paleta madera","P2-08","25 und.",35],["ALM-046","Cinta embalaje","P3-04","96 und.",5.5]], qty:[14,8,21], order:"GD-0184", operator:"C. Vega"}
    };

    const icons = {
        home:'<path d="m3 11 9-8 9 8v10h-6v-7H9v7H3z"/>', calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
        people:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m1-6a5 5 0 0 1 5 5v1"/>',
        profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>', box:'<path d="m3 6 9-3 9 3v13l-9 3-9-3zM3 6l9 4 9-4m-9 4v12"/>',
        chart:'<path d="M3 21h18M6 17V9m6 8V4m6 13v-6"/>', truck:'<path d="M3 5h12v12H3zM15 10h4l3 4v3h-7z"/><circle cx="7" cy="19" r="2"/><circle cx="18" cy="19" r="2"/>',
        settings:'<circle cx="12" cy="12" r="4"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3m0-14-3 3m-8 8-3 3"/>', search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',
        plus:'<path d="M12 4v16M4 12h16"/>'
    };
    const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name] || icons.chart}</svg>`;
    const money = value => "S/ " + value.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
    const logo = project => `<img class="mock-logo" src="${safe(project.logo)}" alt="" width="34" height="34">`;
    const statusBar = () => '<div class="phone-status"><b>9:41</b><span class="dynamic-island" aria-hidden="true"></span><span>▴ ▰</span></div>';
    const mobileNav = tabs => `<div class="phone-nav">${tabs.map((tab,i)=>`<span${i===0?' class="selected"':''}>${icon(["home","calendar","people","profile"][i])}<small>${safe(tab)}</small></span>`).join("")}</div>`;
    const activityList = (entries) => `<div class="activity-list">${entries.map(([time,label,state])=>`<article><time>${safe(time)}</time><div><b>${safe(label)}</b><small>${safe(state)}</small></div><i aria-hidden="true"></i></article>`).join("")}</div>`;
    const pulse = () => '<svg class="pulse-chart" viewBox="0 0 240 85" role="img" aria-label="Actividad por franja horaria"><path d="M0 64 H240 M0 43 H240 M0 22 H240" stroke="currentColor" opacity=".16" stroke-width="1" stroke-dasharray="3 4"/><path d="M0 68C12 66 20 45 32 50S51 63 62 36 82 24 94 45 112 32 124 32 144 57 159 35 176 11 190 26 215 47 240 9" fill="none" stroke="var(--mock-accent)" stroke-width="3" stroke-linecap="round"/><circle class="pulse-dot" cx="190" cy="26" r="4" fill="var(--mock-accent)"/></svg>';
    function renderTrioMobile(project, d) {
        return `<div class="trio-stage"><div class="phone-track trio-track" role="group" aria-label="Tres vistas de la aplicación">
            <article class="phone side-phone">${statusBar()}<div class="phone-heading">${logo(project)}<b>${safe(project.brand.label)}</b></div><small class="phone-subtitle">Jueves · 17 dic</small><h4>Agenda</h4>${activityList(d.activities)}<div class="phone-spacer"></div>${mobileNav(d.tabs)}</article>
            <article class="phone center-phone">${statusBar()}<div class="phone-heading">${logo(project)}<b>${safe(project.brand.label)}</b><span class="phone-avatar">MV</span></div><small class="phone-subtitle">${safe(d.title)}</small><div class="phone-metric"><strong>${safe(d.metric)}</strong><span>${safe(d.unit)}</span></div><div class="pulse-caption"><span>Actividad reciente</span><b>${safe(d.detail)}</b></div>${pulse()}<small class="phone-subtitle">Siguiente actividad</small>${activityList(d.activities.slice(1,3))}<div class="phone-spacer"></div><span class="phone-fab" aria-label="Añadir">${icon("plus")}</span>${mobileNav(d.tabs)}</article>
            <article class="phone side-phone">${statusBar()}<div class="phone-heading">${logo(project)}<b>Resumen</b></div><h4>Tu jornada</h4><div class="phone-summary">${d.summaries.map(([name,value])=>`<article><small>${safe(name)}</small><strong>${safe(value)}</strong></article>`).join("")}</div><small class="phone-subtitle">Último movimiento</small>${activityList(d.activities.slice(0,1))}<div class="phone-spacer"></div>${mobileNav(d.tabs)}</article>
        </div></div>`;
    }

    const artShapes = {
        shirt:'<path d="M35 24 53 14l17 9 17-9 18 10 19 25-18 14-9-10v66H43V53L34 63 16 49z" fill="#242a24"/><path d="M53 14q17 25 34 0" fill="none" stroke="#d9ecd3" stroke-width="3"/>',
        jacket:'<path d="M32 19 54 10l16 14 16-14 22 9 18 46-20 8-9-24v76H43V49l-9 24-20-8z" fill="#4f6b86"/><path d="M70 23v102M46 63h18M76 63h18" stroke="#dce6ed" stroke-width="3"/>',
        box:'<path d="M24 44 69 20l49 24-49 25z" fill="#dec799"/><path d="M24 44v55l45 24V69z" fill="#a77e56"/><path d="M69 69l49-25v55l-49 24z" fill="#c49b6e"/><path d="M44 56v54" stroke="#e8daa8" stroke-width="8"/>',
        bag:'<path d="M35 39h71l10 82H24z" fill="#8e526a"/><path d="M51 40V28a19 19 0 0 1 38 0v12" fill="none" stroke="#8e526a" stroke-width="7"/>',
        notebook:'<rect x="39" y="15" width="70" height="112" rx="5" fill="#725ba7"/><path d="M47 15v112M55 34h45M55 43h40" stroke="#eae1ff" stroke-width="3"/><path d="M35 23h14m-14 18h14m-14 18h14m-14 18h14m-14 18h14" stroke="#333" stroke-width="3"/>',
        pencils:'<rect x="34" y="18" width="76" height="109" rx="5" fill="#f5c85c"/><path d="M44 99V39l5-13 5 13v60m10 0V39l5-13 5 13v60m10 0V39l5-13 5 13v60" stroke="#e95d61" stroke-width="7" fill="none"/><path d="M29 96h86v27H29z" fill="#755791"/>',
        rice:'<path d="M40 12h64l-6 26 14 64-8 24H40l-8-24 14-64z" fill="#e7c77f"/><rect x="43" y="53" width="58" height="43" rx="5" fill="#fbf3cc"/><path d="M54 70q18-18 34 0M54 81q18-18 34 0" fill="none" stroke="#aa7c39" stroke-width="3"/>',
        bottle:'<path d="M61 10h22v22l11 16v67q0 12-22 12t-22-12V48l11-16z" fill="#e0bd40"/><rect x="50" y="59" width="44" height="38" rx="3" fill="#f5edb9"/><rect x="59" y="7" width="26" height="11" rx="2" fill="#78613d"/>',
        meal:'<ellipse cx="72" cy="78" rx="59" ry="43" fill="#e9e0c9"/><path d="M44 79c-22-12-5-35 14-22s35-18 49-1 4 39-20 36z" fill="#ae5b25"/><path d="M42 97l7-23m8 29 8-28m23 29 12-23" stroke="#e4b34f" stroke-width="8" stroke-linecap="round"/><circle cx="98" cy="55" r="10" fill="#5b893e"/>',
        drink:'<path d="M39 24h65l-9 102H48z" fill="#98748c"/><path d="M45 46h54l-6 76H51z" fill="#6a335c"/><path d="M77 33 98 4" stroke="#e2c6d5" stroke-width="6"/><ellipse cx="71" cy="24" rx="33" ry="8" fill="#c9acc2"/>'
    };
    const productArt = kind => `<svg class="product-art" viewBox="0 0 144 140" role="img" aria-label="${safe(kind)}"><ellipse cx="72" cy="124" rx="51" ry="8" fill="#000" opacity=".09"/>${artShapes[kind]}</svg>`;
    function barChart(values, label, compact=false) {
        const maximum = Math.max(...values)*1.15;
        const dates = ["L","M","X","J","V","S","D"];
        const bars = values.map((value,i)=>{const height=Math.round(value/maximum*116);return `<rect x="${35+i*37}" y="${139-height}" width="22" height="${height}" rx="4" fill="${i===values.length-1?'var(--mock-accent)':'var(--chart-fill)'}"/><text x="${46+i*37}" y="154" text-anchor="middle">${dates[i]}</text>`;}).join("");
        return `<svg class="chart-bars${compact?' compact-bars':''}" viewBox="0 0 300 160" role="img" aria-label="${safe(label)}: ${values.join(', ')}"><g stroke="currentColor" opacity=".14" stroke-width="1"><path d="M25 23H294M25 61H294M25 100H294M25 139H294"/></g><g fill="currentColor" font-size="8"><text x="2" y="25">${Math.round(maximum)}</text><text x="2" y="101">${Math.round(maximum/3)}</text>${bars}</g></svg>`;
    }
    function renderDuoDarkMobile(project, d) {
        const [name,price,stock,art] = d.products[0];
        return `<div class="duo-stage"><div class="phone-track duo-track" role="group" aria-label="Catálogo y ficha comercial">
            <article class="phone commerce-phone">${statusBar()}<div class="phone-heading">${logo(project)}<b>${safe(project.brand.label)}</b></div><h4>${safe(d.title)}</h4><div class="mobile-search">${icon("search")}<span>Buscar producto</span></div><div class="mobile-pills">${d.categories.map((category,i)=>`<span${i===0?' class="selected"':''}>${safe(category)}</span>`).join("")}</div><div class="mobile-products">${d.products.map(([label,amount,units,kind])=>`<article><div class="product-picture">${productArt(kind)}</div><b>${safe(label)}</b><strong>${money(amount)}</strong><small>${units} disponibles</small></article>`).join("")}</div><h5>Última actividad</h5><div class="order-feed">${d.activity.map(([id,state,time])=>`<div><b>${safe(id)}</b><span>${safe(state)}</span><time>${safe(time)}</time></div>`).join("")}</div><div class="phone-spacer"></div>${mobileNav(["Tienda","Pedidos","Favoritos","Perfil"])}</article>
            <article class="phone commerce-detail">${statusBar()}<div class="phone-heading">${logo(project)}<b>Producto</b></div><div class="product-feature">${productArt(art)}</div><h4>${safe(name)}</h4><strong class="commerce-price">${money(price)}</strong><div class="stock-line"><span>${safe(d.stockLabel)}</span><b>${stock} und.</b></div><div class="stock-meter"><i style="width:${Math.min(stock,100)}%"></i></div><div class="sales-heading"><b>Ventas de la semana</b><small>11–17 dic</small></div>${barChart(d.sales,"Unidades vendidas",true)}<div class="phone-spacer"></div>${mobileNav(["Inicio","Ventas","Stock","Perfil"])}</article>
        </div></div>`;
    }

    function donut(label, percent, other) {
        return `<article class="donut-widget"><svg viewBox="0 0 100 100" role="img" aria-label="${safe(label)} ${percent} por ciento"><circle cx="50" cy="50" r="37" fill="none" stroke="#e6ebef" stroke-width="13"/><circle cx="50" cy="50" r="37" fill="none" stroke="var(--mock-accent)" stroke-width="13" stroke-linecap="round" pathLength="100" stroke-dasharray="${percent} 100" transform="rotate(-90 50 50)"/><text x="50" y="54" text-anchor="middle" fill="currentColor" font-size="20" font-weight="700">${percent}%</text></svg><div><b>${safe(label)}</b><span><i></i>${percent}% · ${safe(label)}</span><span><i></i>${100-percent}% · ${safe(other)}</span></div></article>`;
    }
    function renderSaasSidebarAnalytics(project, d) {
        return `<div class="saas-window"><aside class="saas-sidebar" aria-label="Módulos">${logo(project)}<div>${["Resumen","Pedidos","Entregas","Clientes","Ajustes"].map((name,i)=>`<span${i===0?' class="active"':''}>${icon(["chart","box","truck","people","settings"][i])}<small>${name}</small></span>`).join("")}</div><span class="saas-user">MV</span></aside><section class="saas-main"><div class="saas-heading"><div><small>${safe(project.brand.label)}</small><h4>${safe(d.title)}</h4></div><span>11–17 dic 2026</span></div><div class="kpi-row">${d.kpis.map(([label,value,change],i)=>`<article class="kpi kpi-${i}"><span class="kpi-icon">${icon(["chart","box","truck","people"][i])}</span><small>${safe(label)}</small><strong>${safe(value)}</strong><span class="kpi-context">${safe(change)}</span></article>`).join("")}</div><div class="saas-middle"><article class="saas-graph"><div><h5>${safe(d.chart)}</h5><span>Últimos 7 días</span></div>${barChart(d.bars,d.chart)}</article><div class="donut-column">${d.donuts.map(([label,percent,other])=>donut(label,percent,other)).join("")}</div></div><div class="monthly-row">${d.monthly.map(([label,value])=>`<article><small>${safe(label)}</small><strong>${safe(value)}</strong></article>`).join("")}</div></section></div>`;
    }

    const editorialArt = {
        residential:'<path d="M530 0H820V500H530z" fill="#a7b6a0"/><path d="M428 500V174l144-112 168 106v332" fill="#f1e6ca"/><path d="M572 62v438h168V168z" fill="#c2a878"/><path d="M445 205h100v57H445zm0 90h100v57H445zm0 90h100v57H445z" fill="#526c60"/><path d="M612 205h94v57h-94zm0 90h94v57h-94zm0 90h94v57h-94z" fill="#3e675b"/><path d="M380 500v-90h440v90z" fill="#76917b"/><circle cx="774" cy="347" r="42" fill="#496b53"/><circle cx="421" cy="408" r="26" fill="#b8c6a5"/>',
        corporate:'<path fill="#bdd6bb" d="M500 0h320v500H500z"/><path d="M400 500V160L690 42l130 80v378z" fill="#40745a"/><path d="M448 500V196l242-99 90 57v346z" fill="#d8e6d4"/><path d="M470 500V216l220-90v374z" fill="#719987"/><path d="M490 230l180-72m-180 115 180-72m-180 115 180-72m-180 115 180-72m-180 115 180-72" stroke="#f1f6ed" stroke-width="8"/><path d="M690 126l90 54v320h-90z" fill="#243e35"/><path d="M708 200h53m-53 43h53m-53 43h53m-53 43h53" stroke="#9cb9a7" stroke-width="8"/>',
        maintenance:'<path fill="#d5af82" d="M462 0h358v500H462z"/><path d="M430 430 650 30l171 96v304z" fill="#a77b50"/><path d="M445 425 651 72l149 83v270z" fill="#ede0ca"/><path d="M495 422 650 154l115 64v204z" fill="#6a5341"/><path d="M592 422V220l120 72v130" fill="#dab487"/><path d="M482 353 689 119m-158 285 230-250" stroke="#eee4d3" stroke-width="10"/><circle cx="744" cy="388" r="27" fill="#bda474"/><path d="M731 388h25m-12-12v24" stroke="#594936" stroke-width="5"/>'
    };
    function renderEditorialHero(project, d) {
        const media = d.image ? `<img class="editorial-image" src="${safe(d.image)}" alt="Terraza de La Barca Restobar" width="820" height="500">` : `<svg class="editorial-art" viewBox="0 0 820 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="820" height="500" fill="var(--mock-ink)"/>${editorialArt[d.art]}</svg>`;
        return `<div class="editorial-window"><div class="browser-strip" aria-hidden="true"><i></i><i></i><i></i><span>${safe(project.brand.label.toLowerCase())}</span></div><div class="editorial-hero ${safe(d.art)}">${media}<div class="editorial-shade"></div><div class="editorial-nav">${logo(project)}<b>${safe(project.brand.label)}</b><div>${d.menu.map(label=>`<span>${safe(label)}</span>`).join("")}</div></div><div class="editorial-message"><small>${safe(project.sector)}</small><h4>${safe(d.title)}</h4><p>${safe(d.description)}</p><span class="editorial-action">${safe(d.action)} <span aria-hidden="true">↗</span></span></div><div class="editorial-facts">${d.facts.map(([label,value])=>`<div><small>${safe(label)}</small><b>${safe(value)}</b></div>`).join("")}</div></div></div>`;
    }

    function barcode(order) {
        const digits = [...order].map(char=>char.charCodeAt(0));
        return `<svg class="ticket-barcode" viewBox="0 0 230 45" role="img" aria-label="Código de orden ${safe(order)}">${Array.from({length:54},(_,i)=>`<rect x="${7+i*4}" y="3" width="${digits[i%digits.length]%3+1}" height="${i%5===0?38:34}" fill="currentColor"/>`).join("")}</svg>`;
    }
    function renderIndustrialPOS(project, d) {
        const total=d.items.slice(0,3).reduce((sum,item,i)=>sum+item[4]*d.qty[i],0);
        const subtotal=Math.round(total/1.18*100)/100;
        return `<div class="pos-terminal"><section class="pos-catalog"><div class="pos-heading">${logo(project)}<div><small>${safe(project.brand.label)}</small><h4>${safe(d.title)}</h4></div><span class="pos-shift">Caja 01 · 14:35</span></div><div class="pos-search">${icon("search")}<span>Buscar SKU o producto</span><kbd>F2</kbd></div><div class="pos-categories">${d.categories.map((category,i)=>`<span${i===0?' class="selected"':''}>${safe(category)}</span>`).join("")}</div><div class="pos-products">${d.items.map(([sku,name,place,stock,price])=>`<article><small>${safe(sku)}</small><b>${safe(name)}</b><span>${safe(place)} · ${safe(stock)}</span><strong>${money(price)}</strong></article>`).join("")}</div></section><aside class="pos-ticket"><span class="ticket-label">ORDEN ${safe(d.order)}</span><h4>Detalle de operación</h4><small>${safe(d.operator)} · Mostrador</small><div class="ticket-items">${d.items.slice(0,3).map((item,i)=>`<div><span>${safe(item[1])}<small>${d.qty[i]} × ${money(item[4])}</small></span><b>${money(item[4]*d.qty[i])}</b></div>`).join("")}</div><div class="ticket-totals"><div><span>Subtotal</span><b>${money(subtotal)}</b></div><div><span>IGV (18%)</span><b>${money(total-subtotal)}</b></div><div class="ticket-total"><span>Total</span><strong>${money(total)}</strong></div></div>${barcode(d.order)}<span class="ticket-code">${safe(d.order)}</span><div class="pos-pay">Cobro en caja <span>↵</span></div></aside></div>`;
    }

    const renderers = {trio:renderTrioMobile,duo:renderDuoDarkMobile,saas:renderSaasSidebarAnalytics,editorial:renderEditorialHero,pos:renderIndustrialPOS};
    function render(project, preview=false) {
        const brand=project.brand;
        return `<div class="mockup mockup-${project.architecture}${preview?' mockup-preview':''}" data-architecture="${project.architecture}" data-project-view="${project.id}" style="--mock-ink:${brand.ink};--mock-accent:${brand.accent};--mock-paper:${brand.paper}">${renderers[project.architecture](project,profiles[project.id])}</div>`;
    }

    function caseVisual(project) {
        return `<div class="case-study" data-case="${project.id}">${render(project)}</div>`;
    }
    function casePage(project) {
        const data = project.case;
        return `<div class="case-page" id="system-start">
            <div class="system-label"><span>${safe(project.type)}</span><span>${safe(project.sector)}</span></div>
            ${caseVisual(project)}
            <p class="project-image-caption">Datos de referencia y registros anonimizados.</p>
            <section class="case-explainer"><h3>${safe(data.summary)}</h3><div class="case-modules">${data.modules.map(([,title,desc])=>`<article><b>${safe(title)}</b><p>${safe(desc)}</p></article>`).join("")}</div></section>
            ${project.id === "labarca" ? `<a class="primary-button" href="${safe(project.url)}" target="_blank" rel="noopener">Visitar La Barca <span>↗</span></a>` : ""}
        </div>`;
    }

    for (const project of window.PORTFOLIO.real) {
        const data = cases[project.id];
        Object.assign(project, {case:data,kind:"case",origin:"Trabajo realizado",intro:data.intro,problem:data.problem,build:data.build,area:project.id==="labarca"?"Chiclayo":"Trabajo realizado",url:project.id==="labarca"?project.url:null});
    }
    window.PROJECT_SHOWCASE = { render, renderers };
    window.caseVisual = caseVisual;
    window.casePage = casePage;
})();
