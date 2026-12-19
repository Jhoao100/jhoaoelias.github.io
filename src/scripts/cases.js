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

    const hardwareData = {title:"Caja y almacén", categories:["Construcción","Electricidad","Herramientas"], items:[["MAT-042","Cemento tipo I","A-01","48 bolsas",31.5],["ELE-014","Cable THW 14","C-02","86 m",3.8],["FIJ-018","Tornillo madera","D-04","4 cajas",12.5],["MAT-018","Arena fina","A-03","21 sacos",6],["HER-008","Llave ajustable","E-01","3 und.",24],["ELE-025","Tomacorriente","C-05","32 und.",9.5]], qty:[3,12,2], order:"VT-1286", operator:"L. Ramos"};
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
    function barcode(order) {
        const digits = [...order].map(char=>char.charCodeAt(0));
        return `<svg class="ticket-barcode" viewBox="0 0 230 45" role="img" aria-label="Código de orden ${safe(order)}">${Array.from({length:54},(_,i)=>`<rect x="${7+i*4}" y="3" width="${digits[i%digits.length]%3+1}" height="${i%5===0?38:34}" fill="currentColor"/>`).join("")}</svg>`;
    }
    function renderHardwarePOS(project, d) {
        const total=d.items.slice(0,3).reduce((sum,item,i)=>sum+item[4]*d.qty[i],0);
        const subtotal=Math.round(total/1.18*100)/100;
        return `<div class="pos-terminal"><section class="pos-catalog"><div class="pos-heading">${logo(project)}<div><small>${safe(project.brand.label)}</small><h4>${safe(d.title)}</h4></div><span class="pos-shift">Caja 01 · 14:35</span></div><div class="pos-search">${icon("search")}<input type="search" data-sku-search aria-label="Buscar SKU o producto" placeholder="Buscar SKU o producto"><kbd>F2</kbd></div><div class="pos-categories">${d.categories.map((category,i)=>`<span${i===0?' class="selected"':''}>${safe(category)}</span>`).join("")}</div><div class="pos-products">${d.items.map(([sku,name,place,stock,price])=>`<article data-pos-product="${safe(sku)}" data-name="${safe(name)}" data-price="${price}"><small>${safe(sku)}</small><b>${safe(name)}</b><span>${safe(place)} · ${safe(stock)}</span><strong>${money(price)}</strong><button type="button" data-pos-add>Agregar</button></article>`).join("")}</div></section><aside class="pos-ticket"><span class="ticket-label">ORDEN ${safe(d.order)}</span><h4>Detalle de operación</h4><small>${safe(d.operator)} · Mostrador</small><div class="ticket-items" data-pos-ticket>${d.items.slice(0,3).map((item,i)=>`<div data-pos-ticket-item="${safe(item[0])}" data-name="${safe(item[1])}" data-price="${item[4]}" data-quantity="${d.qty[i]}"><span>${safe(item[1])}<small>${d.qty[i]} × ${money(item[4])}</small></span><b>${money(item[4]*d.qty[i])}</b></div>`).join("")}</div><div class="ticket-totals"><div><span>Subtotal</span><b data-pos-subtotal>${money(subtotal)}</b></div><div><span>IGV (18%)</span><b data-pos-igv>${money(total-subtotal)}</b></div><div class="ticket-total"><span>Total</span><strong data-pos-total>${money(total)}</strong></div></div>${barcode(d.order)}<span class="ticket-code">${safe(d.order)}</span><button type="button" class="pos-pay" data-pos-checkout>Cobro en caja <span>↵</span></button><p data-pos-status aria-live="polite">Caja de demostración</p></aside></div>`;
    }

    const head = (project,title,sub="") => `<header class="special-head">${logo(project)}<div><small>${safe(project.brand.label)}</small><h4>${safe(title)}</h4></div>${sub?`<span>${safe(sub)}</span>`:""}</header>`;
    const pill = (text,tone="neutral") => `<span class="status-pill ${tone}">${safe(text)}</span>`;
    const stats = entries => `<div class="special-stats">${entries.map(([label,value])=>`<article><small>${safe(label)}</small><strong>${safe(value)}</strong></article>`).join("")}</div>`;
    const rows = entries => `<div class="special-rows">${entries.map(([title,detail,value])=>`<article><div><b>${safe(title)}</b><small>${safe(detail)}</small></div><strong>${safe(value)}</strong></article>`).join("")}</div>`;
    const panel = (title,content) => `<section class="special-panel"><h5>${safe(title)}</h5>${content}</section>`;
    const chart = (values,label) => {
        const max=Math.max(...values), min=Math.min(...values), range=Math.max(max-min,1);
        const points=values.map((v,i)=>`${20+i*260/(values.length-1)},${115-(v-min)/range*85}`).join(" ");
        return `<svg class="special-chart" viewBox="0 0 300 140" role="img" aria-label="${safe(label)}: ${values.join(", ")}"><path d="M15 30H285M15 72H285M15 115H285" stroke="currentColor" opacity=".14" stroke-dasharray="4 4"/><polyline points="${points}" fill="none" stroke="var(--mock-ink)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${values.map((v,i)=>`<circle cx="${20+i*260/(values.length-1)}" cy="${115-(v-min)/range*85}" r="4" fill="var(--mock-accent)" stroke="var(--mock-ink)"/>`).join("")}</svg>`;
    };
    const meters = entries => `<div class="special-meters">${entries.map(([label,value])=>`<div><span>${safe(label)}</span><b>${value}%</b><span class="meter-track"><i style="width:${value}%"></i></span></div>`).join("")}</div>`;
    const rackGrid = (aisles,prefix="") => `<div class="rack-grid">${aisles.map((aisle,i)=>`<div class="rack-row"><b>${prefix}${aisle}</b>${Array.from({length:6},(_,j)=>{const occupied=(i*3+j)%5!==0;const reserved=(i+j)%7===0;const id=`${aisle}-${j+1}`;return `<button type="button" class="rack-slot ${occupied?"occupied":"available"} ${reserved?"reserved":""}" data-select="${safe(id)}" data-rack="${reserved?"reserved":occupied?"occupied":"available"}" data-message="${safe(id)} · ${reserved?"Reservado":occupied?"Ocupado":"Libre"}" aria-pressed="false" aria-label="Ubicación ${safe(id)}">${j+1}</button>`;}).join("")}</div>`).join("")}</div>`;
    function renderWarehouse(p) {
        return `<div class="special-layout warehouse-layout">${head(p,"Mapa de racks","Nave B · 17 dic")}${stats([["Ocupación","78%"],["Pallets","186"],["Despachos","14"]])}<section class="warehouse-map select-scope"><div class="special-section-title"><h5>Bahías y pasillos</h5>${pill("Vista de operación","good")}</div>${rackGrid(["A","B","C","D"])}<div class="map-legend"><i class="occupied"></i> Ocupado <i class="available"></i> Libre <i class="reserved"></i> Reservado</div><div class="rack-controls"><p class="selection-output" data-selection-output aria-live="polite">Selecciona una ubicación</p><button type="button" data-toggle-rack>Actualizar estado</button><span data-rack-occupancy aria-live="polite"></span></div></section><div class="warehouse-bottom">${panel("Ocupación por pasillo",meters([["A",83],["B",75],["C",92],["D",61]]))}<section class="manifest-sheet"><small>GUÍA GD-0184</small><h5>Manifiesto de carga</h5>${rows([["Cemento tipo I","14 bolsas · A-04","Cotejado"],["Tablero MDF","8 planchas · B-03","Cotejado"],["Caja cartón","21 und. · C-01","Pendiente"]])}<b>Total: 43 bultos · 12:30</b></section></div></div>`;
    }
    function renderManifest(p) {
        return `<div class="special-layout manifest-layout">${head(p,"Control documental","Diciembre")}${stats([["Órdenes","38"],["Conformadas","26"],["Compras","S/ 18,450"]])}<div class="manifest-flow"><article><b>Recepción</b><strong>08</strong><small>Órdenes por validar</small></article><article><b>Revisión</b><strong>04</strong><small>Expedientes activos</small></article><article><b>Conformidad</b><strong>26</strong><small>Documentos cotejados</small></article></div><section class="manifest-register"><h5>Manifiesto y recepción</h5>${rows([["OC-084 · Tóner HP","Compra · M. Rojas","S/ 1,750"],["OS-038 · Mantenimiento","Servicio · C. Vega","S/ 1,200"],["OC-092 · Cableado","Recepción · 14:20","S/ 1,050"]])}</section><section class="warehouse-map select-scope"><h5>Bahías de recepción</h5>${rackGrid(["R1","R2"])}<div class="rack-controls"><p class="selection-output" data-selection-output aria-live="polite">Selecciona una bahía</p><button type="button" data-toggle-rack>Actualizar estado</button><span data-rack-occupancy aria-live="polite"></span></div></section><div class="manifest-chart">${panel("Distribución por estado",meters([["Conformidad",68],["En revisión",32]]))}${panel("Compras semanales",barChart([1650,2400,1850,3150,2200,4200,3000],"Compras"))}</div></div>`;
    }
    const tables = (count,states) => `<div class="table-map">${Array.from({length:count},(_,i)=>{const state=states[i%states.length];return `<button type="button" class="table-button ${state==="Libre"?"available":state==="Reservada"?"reserved":"occupied"}" data-select="Mesa ${i+1}" data-message="Mesa ${i+1} · ${safe(state)}" aria-pressed="false"><b>${String(i+1).padStart(2,"0")}</b><small>${safe(state)}</small></button>`;}).join("")}</div>`;
    const menuRows = entries => `<div class="menu-list">${entries.map(([name,detail,price])=>`<article><div><b>${safe(name)}</b><small>${safe(detail)}</small></div><strong>${money(price)}</strong></article>`).join("")}</div>`;
    const ticket = (table,elapsed,items,state) => `<article class="kitchen-order"><div><b>${safe(table)}</b><time data-elapsed="${elapsed}">${String(Math.floor(elapsed/60)).padStart(2,"0")}:${String(elapsed%60).padStart(2,"0")}</time></div>${pill(state,state==="Listo"?"good":"warn")}<ul>${items.map(item=>`<li>${safe(item)}</li>`).join("")}</ul></article>`;
    function renderRestobar(p) {
        return `<div class="special-layout restobar-layout"><div class="restobar-banner"><img src="proyectos/labarca/assets/terraza-dia.jpg" alt="Terraza del restaurante" width="820" height="340"><div>${logo(p)}<h4>La Barca</h4><p>Salón · terraza · reservas</p></div></div><div class="reservation-board"><section class="select-scope restaurant-floor"><h5>Terraza · salón</h5>${tables(10,["Libre","Reservada","Ocupada","Libre"])}<p class="selection-output" data-selection-output aria-live="polite">Selecciona una mesa</p></section><section class="reservation-list"><h5>Próximas reservas</h5>${rows([["R. Salazar","18:30 · 4 personas","Mesa 02"],["M. Vargas","19:00 · 6 personas","Mesa 06"],["C. Vega","20:15 · 2 personas","Mesa 09"]])}</section></div><div class="restaurant-lower">${panel("Carta norteña",menuRows([["Ceviche clásico","Pescado fresco",38],["Arroz con mariscos","Especialidad",42],["Parrilla marina","Para compartir",62]]))}${panel("Comandas en cocina",`<div class="kitchen-orders">${ticket("Mesa 03",420,["Ceviche × 2","Chicha × 1"],"Preparando")}${ticket("Mesa 07",180,["Arroz con mariscos"],"Listo")}</div>`)}</div></div>`;
    }
    function renderKitchen(p) {
        return `<div class="special-layout kitchen-layout">${head(p,"Cocina y salón","Turno 13:42")}${stats([["Mesas activas","4/8"],["Comandas","3"],["Cuenta abierta","S/ 58.00"]])}<section class="kitchen-display"><h5>Cola de preparación</h5><div class="kitchen-orders">${ticket("Mesa 02",660,["1/4 pollo × 2","Papas × 1","Chicha × 2"],"Preparando")}${ticket("Mesa 05",180,["1/2 pollo × 1","Ensalada × 1"],"Pendiente")}${ticket("Mesa 07",1200,["Pollo entero × 1","Papas × 2"],"Listo")}</div></section><div class="kitchen-lower"><section class="select-scope kitchen-floor"><h5>Plano de mesas</h5>${tables(8,["Libre","Ocupada","Libre","Reservada"])}<p class="selection-output" data-selection-output aria-live="polite">Selecciona una mesa</p></section>${panel("Carta digital",menuRows([["1/4 pollo","Papas y ensalada",22],["1/2 pollo","Para compartir",39],["Chicha morada","Jarra",8]]))}</div></div>`;
    }
    function renderVet(p) { return window.WORKSPACES.vet(p); }
    function renderLookbook(p) {
        return `<div class="special-layout lookbook-layout"><section class="lookbook-cover"><div><small>FAVMIN · COLECCIÓN 2026</small><h4>estilo<br>de calle.</h4><p>Oversize · algodón · denim</p><strong>Desde S/ 79.00</strong></div><div class="lookbook-art">${productArt("shirt")}${productArt("jacket")}</div></section><div class="lookbook-stock"><section><h5>Tallas disponibles</h5><div class="size-row"><span>S</span><span>M</span><span>L</span><span>XL</span></div>${rows([["Polo oversize","Negro · algodón","24 und."],["Casaca denim","Azul · unisex","12 und."]])}</section><section><h5>Inventario por sucursal</h5>${meters([["Lima Centro",74],["Callao",58],["Online",88]])}</section></div><div class="lookbook-conversion"><div><small>Conversión de ventas</small><strong>4.8%</strong></div>${chart([2.9,3.8,3.2,4.1,4.8],"Conversión porcentual")}</div></div>`;
    }
    function renderCommerce(p) {
        return `<div class="special-layout commerce-layout">${head(p,"Inventario comercial","Semana 11–17 dic")}<section class="commerce-conversion"><div><small>Ingresos por canal</small><strong>S/ 4,850.00</strong><p>64 pedidos · ticket S/ 75.78</p></div>${chart([540,620,480,850,690,970,700],"Facturación")}</section><section class="commerce-matrix"><h5>Stock por sucursal y talla</h5><div class="matrix-grid"><b>Prenda</b><b>M</b><b>L</b><b>XL</b>${[["Polo negro",18,11,9],["Casaca azul",7,12,5],["Jogger cargo",16,8,4]].map(row=>row.map((v,i)=>`<span class="${i?"matrix-cell":"matrix-label"}">${v}</span>`).join("")).join("")}</div></section><div class="commerce-bottom">${panel("Conversión de compra",meters([["Visitas → producto",62],["Producto → carrito",38],["Carrito → pedido",74]]))}${panel("Despachos",rows([["ORD-8492","Yape · 14:25","Pagado"],["ORD-8493","Tarjeta · 15:10","En ruta"]]))}</div></div>`;
    }
    function renderRetail(p) {
        return `<div class="special-layout retail-layout">${head(p,"Todo para tu hogar","Catálogo digital")}<div class="retail-feature"><div><small>Ofertas de diciembre</small><h4>Organiza tu espacio.</h4><p>Accesorios, hogar y regalos.</p></div>${productArt("box")}</div><div class="retail-shop"><section><h5>Productos destacados</h5><div class="retail-products">${[["Caja organizadora","box",25],["Bolso reutilizable","bag",18],["Set de regalo","box",35]].map(([name,kind,price])=>`<article>${productArt(kind)}<b>${name}</b><strong>${money(price)}</strong></article>`).join("")}</div></section><aside class="retail-cart"><h5>Carrito</h5>${rows([["2 cajas","Recojo · 17:00","S/ 50.00"],["Bolso","Disponible","S/ 18.00"]])}<strong>Total S/ 68.00</strong>${pill("Pagado · Yape","good")}</aside></div></div>`;
    }
    function renderLaundry(p) {
        const lanes=[["Recepción",[["EN-083","Ropa de cama","6.5 kg","09:30"],["EN-084","Camisas","4 kg","10:30"]]],["Lavado",[["EN-078","Toallas","8 kg","11:30"],["EN-080","Edredón","5.5 kg","12:30"]]],["Planchado",[["EN-075","Uniformes","7.2 kg","13:30"]]],["Listo",[["EN-071","Camisas","3.5 kg","17:00"],["EN-074","Ropa mixta","6 kg","18:00"]]]];
        return `<div class="special-layout laundry-layout">${head(p,"Flujo de prendas","Recepción · turno de mañana")}${stats([["Pedidos","12"],["Peso","86.5 kg"],["Entregas","16:00–19:00"]])}<div class="laundry-board">${lanes.map(([name,cards],i)=>`<section class="laundry-lane lane-${i}"><h5>${name}<span>${cards.length}</span></h5>${cards.map(([id,type,weight,time])=>`<article><small>${id}</small><b>${type}</b><span>${weight}</span><time>${time}</time></article>`).join("")}</section>`).join("")}</div><div class="laundry-ticket"><div><small>ETIQUETA DE RECOJO</small><h5>EN-084 · Camisas</h5><span>Bolsa 12 · 4 kg · M. Vargas</span></div>${barcode("EN-084")}<strong>18:00</strong></div></div>`;
    }
    function vehicleDiagram() {
        return '<svg class="vehicle-diagram" viewBox="0 0 300 220" role="img" aria-label="Vehículo con puntos de revisión"><rect x="95" y="24" width="110" height="172" rx="40" fill="#d6e0e4" stroke="#334c59" stroke-width="3"/><rect x="111" y="57" width="78" height="40" rx="12" fill="#7793a0"/><rect x="111" y="128" width="78" height="36" rx="12" fill="#7793a0"/><g fill="#263943"><rect x="80" y="48" width="22" height="38" rx="7"/><rect x="198" y="48" width="22" height="38" rx="7"/><rect x="80" y="140" width="22" height="38" rx="7"/><rect x="198" y="140" width="22" height="38" rx="7"/></g><g fill="#ff7d35" stroke="#fff" stroke-width="3"><circle cx="99" cy="66" r="10"/><circle cx="201" cy="66" r="10"/><circle cx="150" cy="112" r="10"/></g><g font-family="sans-serif" font-size="11" fill="#e4eef3"><text x="15" y="42">Frenos</text><path d="M45 45 89 65" stroke="#e4eef3"/><text x="220" y="107">Revisión</text><path d="M218 110 162 112" stroke="#e4eef3"/></g></svg>';
    }
    function renderGarage(p) {
        return `<div class="special-layout garage-layout">${head(p,"Orden de servicio","OS-2042 · Bahía 02")}<div class="garage-vehicle"><div><small>VEHÍCULO</small><h4>Kia Rio</h4><p>Motor 1.4 · 84,200 km</p>${pill("En reparación","warn")}<p>Responsable: M. Rojas</p></div>${vehicleDiagram()}</div><div class="repair-progress"><span class="done">Recepción</span><span class="done">Diagnóstico</span><span class="current">Reparación</span><span>Entrega</span></div><section class="garage-parts"><h5>Repuestos asignados</h5>${rows([["REP-042 · Pastillas","Juego delantero","S/ 145.00"],["LUB-014 · Líquido DOT 4","1 botella","S/ 35.00"],["SRV-028 · Mano de obra","Bahía 02","S/ 80.00"]])}<div class="garage-total"><span>Presupuesto</span><strong>S/ 260.00</strong></div></section></div>`;
    }
    function renderPharmacy(p) {
        return `<div class="special-layout pharmacy-layout">${head(p,"Lotes y dispensación","17 dic 2026")}<section class="fefo-alert"><div><small>VENCIMIENTOS PRÓXIMOS</small><strong>3 lotes</strong></div><div><b>Prioridad FEFO</b><p>Dispensar primero por fecha de caducidad.</p></div></section><section class="fefo-table"><h5>Control de lotes</h5>${[["Suero oral","LT-0692","05/01/27","18 und.","Prioridad"],["Alcohol gel","LT-0814","12/01/27","12 und.","Revisar"],["Paracetamol","LT-0187","21/02/27","42 und.","Revisar"],["Vitamina C","LT-0385","18/10/27","36 und.","Disponible"]].map(([name,lot,date,stock,state],i)=>`<article><div><b>${name}</b><small>${lot}</small></div><span>${date}</span><span>${stock}</span>${pill(state,i<3?"warn":"good")}</article>`).join("")}</section><div class="pharmacy-bottom">${panel("Dispensación rápida",rows([["Paracetamol 500 mg","2 blísteres","S/ 8.00"],["Suero oral","1 unidad","S/ 5.50"]]))}${panel("Caja del día",`<strong class="big-number">S/ 428.50</strong>${chart([380,420,353,460,390,500,428.5],"Ventas por jornada")}`)}</div></div>`;
    }
    function renderSchoolshop(p) {
        return `<div class="special-layout schoolshop-layout"><section class="school-campaign"><div><small>PUNTO Y COMA · 2026</small><h4>Lista escolar</h4><p>Primaria · útiles y cuadernos.</p></div>${productArt("notebook")}${productArt("pencils")}</section><div class="schoolshop-columns"><section><h5>Catálogo de campaña</h5>${menuRows([["Cuaderno A4","72 disponibles",7.5],["Colores x 12","48 disponibles",12.9],["Lápices x 12","56 disponibles",5],["Regla 30 cm","60 disponibles",2]])}</section><section class="school-basket"><h5>Lista armada</h5>${rows([["4 cuadernos","4 × S/ 7.50","S/ 30.00"],["Colores x 12","1 caja","S/ 12.90"],["Lápices y reglas","3 unidades","S/ 9.00"]])}<strong> S/ 51.90</strong></section></div><div class="school-replenish"><h5>Reposición rápida</h5>${meters([["Cuadernos",72],["Colores",48],["Lápices",56]])}</div></div>`;
    }
    const gantt = jobs => `<div class="gantt"><div class="gantt-dates"><span>Cuadrilla</span>${["LUN","MAR","MIÉ","JUE","VIE","SÁB"].map(day=>`<b>${day}</b>`).join("")}</div>${jobs.map(([name,start,duration,status])=>`<div class="gantt-row"><b>${safe(name)}</b><div class="gantt-track"><span style="grid-column:${start}/span ${duration}">${safe(status)}</span></div></div>`).join("")}</div>`;
    function renderProjects(p) {
        return `<div class="special-layout projects-layout">${head(p,"Control de obras","Servicios generales")}${stats([["Cotizaciones","8"],["Obras activas","3"],["Margen","24%"]])}<section class="gantt-panel"><h5>Cronograma de cuadrillas</h5>${gantt([["Eléctrica",1,3,"En obra"],["Instalación",2,4,"Aprobada"],["Mantenimiento",4,3,"Planificada"]])}</section><section class="project-quotes"><h5>Cotizaciones aprobadas</h5>${rows([["COT-208 · Instalación","16 dic","S/ 2,400"],["COT-210 · Madera MDF","17 dic","S/ 1,850"],["COT-212 · Mantenimiento","18 dic","S/ 1,200"]])}</section><div class="work-margin">${panel("Margen por obra",meters([["Instalación",26],["Suministros",18],["Mantenimiento",29]]))}<div class="work-total"><small>Facturación prevista</small><strong>S/ 5,450</strong><p>3 cotizaciones aprobadas</p></div></div></div>`;
    }
    function renderLedger(p) {
        return `<div class="special-layout ledger-layout">${head(p,"Libreta de fiados","Caja 03")}<div class="ledger-cover"><div><small>SALDO POR COBRAR</small><strong>S/ 286.40</strong></div><div><small>Abonos del día</small><strong>S/ 68.00</strong></div></div><section class="ledger-paper"><h5>Cuentas de clientes</h5>${rows([["M. Vargas","Compra 14 dic","S/ 42.50"],["R. Ramos","Compra 15 dic","S/ 18.00"],["C. Silva","Compra 16 dic","S/ 63.90"],["L. Torres","Compra 17 dic","S/ 62.00"]])}</section><div class="ledger-receipt"><h5>Cuadre del turno</h5>${rows([["Efectivo","23 movimientos","S/ 318.40"],["Billetera digital","14 movimientos","S/ 174.80"],["Abonos","4 movimientos","S/ 68.00"]])}<strong>S/ 561.20</strong></div></div>`;
    }
    function renderBarber(p) {
        const times=["10:00","11:00","12:00","13:00","14:00"];
        return `<div class="special-layout barber-layout">${head(p,"Agenda de sillones","Jueves 17 dic")}<section class="barber-calendar"><div class="appointment-grid"><b>Hora</b><b>Sillón 1</b><b>Sillón 2</b><b>Sillón 3</b>${times.map((time,i)=>`<b>${time}</b>${[0,1,2].map(j=>`<span class="${(i+j)%3===0?"appointment-booked":""}">${(i+j)%3===0?["Corte","Barba","Degradado"][(i+j)%3]:"Libre"}</span>`).join("")}`).join("")}</div></section><div class="barber-bottom">${panel("Servicios",menuRows([["Corte clásico","35 min",25],["Degradado","45 min",30],["Corte + barba","60 min",40]]))}<section class="barber-next"><small>PRÓXIMA RESERVA</small><h4>13:00</h4><b>R. Pérez · Sillón 02</b><span>Degradado · S/ 30.00</span></section></div></div>`;
    }
    function renderDental(p) {
        const teeth=Array.from({length:16},(_,i)=>`<span class="${[3,11].includes(i)?"tooth-focus":""}">${i<8?18-i:21+i-8}</span>`).join("");
        return `<div class="special-layout dental-layout">${head(p,"Ficha odontológica","CLI-408 · M. Vargas")}<section class="odontogram"><h5>Odontograma</h5><div class="tooth-grid">${teeth}</div><p>${pill("Control pendiente","warn")} Piezas 15 y 24</p></section><div class="dental-treatments"><section><h5>Plan de atención</h5>${rows([["Evaluación","Consulta inicial","S/ 60.00"],["Limpieza dental","Programada","S/ 90.00"],["Restauración","Sala 02 · 10:30","S/ 120.00"]])}</section><aside><h5>Recepción</h5><strong class="big-number">14</strong><span>citas programadas</span>${rows([["09:30","Atendida","Sala 01"],["10:30","En espera","Sala 02"]])}</aside></div></div>`;
    }
    function renderEducation(p) {
        return `<div class="special-layout education-layout">${head(p,"Cuaderno académico","Grupo A · Matemática")}${stats([["Matriculados","24"],["Presentes","21"],["Cuotas","S/ 8,400"]])}<section class="attendance-sheet"><h5>Asistencia semanal</h5><div class="attendance-grid"><b>Alumno</b><b>L</b><b>M</b><b>X</b><b>J</b><b>V</b>${["Ana R.","Luis M.","Diego P.","María T.","Lucía V.","José S."].map((name,i)=>`<b>${name}</b>${Array.from({length:5},(_,j)=>`<span class="${(i+j)%7===0?"absent":"present"}">${(i+j)%7===0?"F":"P"}</span>`).join("")}`).join("")}</div></section><div class="education-bottom">${panel("Asistencia diaria",barChart([72,76,74,81,78,84,79],"Asistencia"))}${panel("Matrículas pendientes",rows([["A-01 · Matemática","24/30","6 vacantes"],["A-02 · Comunicación","21/30","9 vacantes"]]))}</div></div>`;
    }
    function renderField(p) {
        return `<div class="special-layout field-layout">${head(p,"Agenda de campo","17 dic · Callao")}<section class="field-timeline"><h5>Visitas técnicas</h5>${[["08:30","Revisión eléctrica","Zona A","Realizada"],["10:00","Cambio de grifería","Zona B","En curso"],["13:30","Pintura interior","Zona C","Programada"],["16:00","Cerradura","Zona A","Programada"]].map(([time,title,zone,state])=>`<article><time>${time}</time><div><b>${title}</b><span>${zone}</span></div>${pill(state,state==="Realizada"?"good":"warn")}</article>`).join("")}</section><section class="field-order"><small>ORDEN DE SERVICIO · OT-202</small><h5>Cambio de grifería</h5><div class="field-checklist"><span>✓ Revisión de punto de agua</span><span>✓ Retiro de pieza existente</span><span>○ Instalación y comprobación</span></div>${rows([["Grifería","1 unidad","S/ 85.00"],["Material auxiliar","1 unidad","S/ 15.00"],["Mano de obra","1 servicio","S/ 60.00"]])}<strong>Total S/ 160.00</strong></section></div>`;
    }
    function routeMap() {
        return '<svg class="route-diagram" viewBox="0 0 360 250" role="img" aria-label="Ruta entre Oquendo, San Martín de Porres, Los Olivos y Callao"><rect width="360" height="250" rx="12" fill="#e3eee9"/><g stroke="#fff" stroke-width="10"><path d="M0 165 360 40M12 22 330 250M70 0 180 250M0 80 360 180M20 240 350 70"/></g><path d="M45 190 128 125 219 95 307 45" fill="none" stroke="#295c4a" stroke-width="6" stroke-linecap="round" stroke-dasharray="9 6"/><g fill="#295c4a" stroke="#fff" stroke-width="4"><circle cx="45" cy="190" r="15"/><circle cx="128" cy="125" r="15"/><circle cx="219" cy="95" r="15"/><circle cx="307" cy="45" r="15"/></g><g fill="#fff" font-size="12" text-anchor="middle" font-weight="bold"><text x="45" y="194">1</text><text x="128" y="129">2</text><text x="219" y="99">3</text><text x="307" y="49">4</text></g></svg>';
    }
    function renderDelivery(p) {
        return `<div class="special-layout delivery-layout">${head(p,"Ruta del día","Lima Norte · Callao")}${stats([["Paradas","4"],["Entregas","2"],["Liquidación","S/ 52.00"]])}<section class="delivery-map">${routeMap()}<div><h5>Secuencia de reparto</h5>${rows([["01 · Oquendo","Repuestos · 12:20","Entregado"],["02 · SMP","Papelería · 13:05","Entregado"],["03 · Los Olivos","Accesorios · 14:30","En ruta"],["04 · Callao","Pedido hogar · 15:15","Asignado"]])}</div></section><section class="delivery-settlement"><small>LIQUIDACIÓN PREVISTA</small><strong>S/ 52.00</strong><span>4 envíos · conductor C. Vega</span></section></div>`;
    }

    const renderers = {agent:()=>window.WORKSPACES.agent(),review:()=>window.WORKSPACES.review(),lookbook:renderLookbook,commerce:renderCommerce,restobar:renderRestobar,retail:renderRetail,projects:renderProjects,manifest:renderManifest,vet:renderVet,hardware:p=>renderHardwarePOS(p,hardwareData),pharmacy:renderPharmacy,schoolshop:renderSchoolshop,garage:renderGarage,ledger:renderLedger,kitchen:renderKitchen,warehouse:renderWarehouse,laundry:renderLaundry,barber:renderBarber,education:renderEducation,dental:renderDental,field:renderField,delivery:renderDelivery};
    function render(project) {
        const brand=project.brand;
        return `<div class="mockup mockup-${project.architecture}" data-architecture="${project.architecture}" data-project-view="${project.id}" style="--mock-ink:${brand.ink};--mock-accent:${brand.accent};--mock-paper:${brand.paper}">${window.WORKSPACES.render(project,renderers[project.architecture](project))}</div>`;
    }
    const mounted = new WeakMap();
    function mount(root,dialog) {
        mounted.get(root)?.();
        const cleanupWorkspace=window.WORKSPACES.mount(root);
        const occupancy=scope=>{
            const slots=[...scope.querySelectorAll("[data-rack]")];
            const result=scope.querySelector("[data-rack-occupancy]");
            if(result && slots.length) result.textContent=`${Math.round(slots.filter(slot=>slot.dataset.rack!=="available").length/slots.length*100)}% ocupado o reservado`;
        };
        for(const scope of root.querySelectorAll(".warehouse-map")) occupancy(scope);
        const handle=event=>{
            const button=event.target.closest("[data-select],[data-toggle-rack]");
            if(!button || !root.contains(button)) return;
            const scope=button.closest(".select-scope");
            if(!scope) return;
            const output=scope.querySelector("[data-selection-output]");
            if(button.hasAttribute("data-toggle-rack")){
                const selected=scope.querySelector('[data-rack][aria-pressed="true"]');
                if(!selected) return;
                const states=["available","occupied","reserved"];
                const next=states[(states.indexOf(selected.dataset.rack)+1)%states.length];
                selected.classList.remove(...states);
                selected.classList.add(next);
                selected.dataset.rack=next;
                selected.dataset.message=`${selected.dataset.select} · ${{available:"Libre",occupied:"Ocupado",reserved:"Reservado"}[next]}`;
                output.textContent=selected.dataset.message;
                occupancy(scope);
                return;
            }
            for(const item of scope.querySelectorAll("[data-select]")) item.setAttribute("aria-pressed",String(item===button));
            output.textContent=button.dataset.message;
        };
        root.addEventListener("click",handle);
        const timers=[...root.querySelectorAll("[data-elapsed]")];
        const started=Date.now();
        const timer=timers.length?setInterval(()=>{
            const delta=Math.floor((Date.now()-started)/1000);
            timers.forEach(el=>{const seconds=Number(el.dataset.elapsed)+delta;el.textContent=`${String(Math.floor(seconds/60)).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`;});
        },1000):null;
        const cleanup=()=>{
            root.removeEventListener("click",handle);
            cleanupWorkspace();
            dialog.removeEventListener("close",onClose);
            if(timer!==null) clearInterval(timer);
            mounted.delete(root);
        };
        const onClose=()=>{if(!dialog.open) cleanup();};
        mounted.set(root,cleanup);
        dialog.addEventListener("close",onClose);
    }
    const rect = (x,y,w,h,fill="white",rx=12) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
    const txt = (x,y,value,size=24,fill="var(--ink)",weight=600) => `<text x="${x}" y="${y}" fill="${fill}" font-family="Arial,sans-serif" font-size="${size}" font-weight="${weight}">${safe(value)}</text>`;
    const miniBars = (x,y,values,w=310,h=190) => values.map((value,i)=>{const height=h*value/100;return rect(x+i*w/values.length,y+h-height,w/values.length-13,height,i===values.length-1?"var(--accent)":"var(--ink)",5);}).join("");
    const miniList = (x,y,labels,w=320) => labels.map((label,i)=>rect(x,y+i*62,w,51,"white",8)+txt(x+14,y+i*62+33,label,20)).join("");
    const miniProducts = (x,y,kinds) => kinds.map((kind,i)=>rect(x+i*172,y,155,185,"#fff",10)+`<g transform="translate(${x+i*172+6} ${y+17})">${artShapes[kind]}</g>`).join("");
    const miniRacks = (x,y,rows=4,columns=6) => Array.from({length:rows},(_,i)=>Array.from({length:columns},(_,j)=>rect(x+j*58,y+i*53,48,40,(i+j)%5===0?"#e3eae5":(i+j)%7===0?"var(--accent)":"var(--ink)",4)).join("")).join("");
    const miniTables = (x,y,count=8) => Array.from({length:count},(_,i)=>{const col=i%4,row=Math.floor(i/4);return rect(x+col*73,y+row*73,59,59,i%3===0?"#edf1e9":"var(--accent)",11)+txt(x+col*73+19,y+row*73+36,String(i+1),21);}).join("");
    const previews = {
        agent:()=>rect(40,135,740,310,"#e5f2e6")+rect(58,155,340,268,"#fff")+rect(75,180,305,43,"#d0efc8")+txt(88,209,"Pedido por WhatsApp",20)+rect(75,238,305,61,"#e8ece8")+txt(88,274,"2 cuartos de pollo",22)+rect(75,314,305,83,"#d0efc8")+txt(88,352,"Total S/ 52",25)+txt(435,184,"6 capas",32)+["Comprensión","Carta y stock","Visión","Tarifas","Pase humano","CRM"].map((label,i)=>rect(436,201+i*33,312,28,i%2?"#fff":"#c3e4cb",5)+txt(449,222+i*33,label,18)).join(""),
        review:()=>rect(40,135,740,310,"#e9eef8")+rect(60,165,332,234,"#24355b",20)+txt(86,208,"TapReview",33,"white")+txt(86,258,"NFC + QR",26,"#ffc857")+`<path d="M108 286q38 40 0 80m-15-66q24 24 0 48m-16-36q10 12 0 24" fill="none" stroke="#ffc857" stroke-width="8" stroke-linecap="round"/>`+rect(420,155,342,255,"white")+txt(446,196,"Reseñas Google",27)+miniBars(450,224,[32,48,68,84,100],260,150),

        lookbook:()=>rect(40,135,740,310,"#20251e")+txt(67,190,"COLECCIÓN",24,"#d6eac9")+txt(67,252,"Streetwear",46,"white")+txt(69,299,"Desde S/ 79",24,"#d6eac9")+miniProducts(421,172,["shirt","jacket"]),
        commerce:()=>rect(40,135,740,310,"white")+txt(68,181,"S/ 4,850",42)+miniBars(67,220,[37,51,43,61,54,91,72],320,180)+rect(430,205,320,200,"var(--paper)")+txt(450,242,"Stock por talla",26)+miniRacks(447,267,2,5),
        restobar:()=>rect(40,135,740,310,"#713d2b")+txt(62,179,"Reservas por salón",30,"white")+miniTables(65,207,8)+rect(397,202,350,195,"#fff8e9")+txt(417,243,"Carta norteña",28)+txt(417,294,"Ceviche · S/ 38",22)+txt(417,342,"Parrilla · S/ 62",22),
        retail:()=>rect(40,135,740,310,"#fff3e6")+miniProducts(66,170,["box","bag"])+rect(430,166,320,244,"white")+txt(450,213,"Mi carrito",28)+txt(450,273,"2 cajas",24)+txt(450,331,"S/ 68.00",38),
        projects:()=>rect(40,135,740,310,"white")+txt(60,180,"Cronograma",28)+[["Eléctrica",0,3],["Instalación",1,4],["Mantenimiento",3,3]].map(([n,start,len],i)=>txt(60,236+i*65,n,19)+rect(235,210+i*65,505,36,"#edf1ed",6)+rect(235+start*84,210+i*65,len*82,36,"var(--ink)",6)).join(""),
        manifest:()=>rect(40,135,740,310,"white")+txt(60,180,"Manifiesto de carga",28)+["Recepción","Revisión","Conforme"].map((n,i)=>rect(60+i*225,209,210,83,i===2?"var(--accent)":"var(--paper)",8)+txt(75+i*225,246,n,23)+txt(75+i*225,279,[8,4,26][i],24)).join("")+miniList(60,312,["OC-084 · Tóner HP","OS-038 · Servicio"],680),
        vet:()=>rect(40,135,740,310,"#faf5fc")+rect(40,135,740,48,"#C4A1E0",8)+txt(60,165,"Registrar pacientes",23,"#55376f")+rect(58,198,420,227,"white")+txt(76,229,"Información del dueño",22)+rect(76,244,384,30,"#f1e7f7",5)+rect(76,284,185,30,"#f1e7f7",5)+rect(275,284,185,30,"#f1e7f7",5)+txt(76,343,"Información de la mascota",20)+rect(76,358,384,33,"#f1e7f7",5)+rect(496,198,264,227,"white")+txt(513,229,"Vacunas y citas",23)+miniList(513,247,["Vacuna · 09:30","Control · 11:30"],229),
        hardware:()=>rect(40,135,740,310,"#272c2a")+txt(62,181,"Productos y stock",26,"#ffbd3e")+miniList(63,209,["Cemento tipo I","Cable THW 14","Tornillos"],377)+rect(460,151,299,274,"#222925")+txt(480,190,"TICKET VT-1286",20,"#fff")+txt(480,241,"Total",24,"#fff")+txt(480,302,"S/ 165.10",37,"#ffd65e")+Array.from({length:28},(_,i)=>rect(480+i*8,342,3+(i%3),51,"#fff",0)).join(""),
        pharmacy:()=>rect(40,135,740,310,"white")+rect(60,156,700,64,"#f2d7a5")+txt(80,197,"FEFO · 3 lotes próximos",30)+["Suero oral","Alcohol gel","Paracetamol","Vitamina C"].map((n,i)=>rect(62,236+i*43,696,36,"#e8f0e9",5)+txt(74,260+i*43,n,20)+txt(518,260+i*43,["05 ene","12 ene","21 feb","18 oct"][i],20)).join(""),
        schoolshop:()=>rect(40,135,740,310,"#fff6db")+txt(60,185,"Campaña escolar",30)+miniProducts(62,208,["notebook","pencils"])+rect(426,189,330,226,"white")+txt(446,232,"Lista armada",27)+txt(446,292,"4 cuadernos + útiles",20)+txt(446,365,"S/ 51.90",38),
        garage:()=>rect(40,135,740,310,"#26333e")+txt(65,179,"OS-2042 · Kia Rio",28,"white")+rect(116,205,104,195,"#c6d9de",44)+rect(131,245,74,42,"#668897",13)+rect(131,318,74,42,"#668897",9)+rect(100,235,23,38,"#111",5)+rect(215,235,23,38,"#111",5)+rect(100,326,23,38,"#111",5)+rect(215,326,23,38,"#111",5)+rect(355,203,390,198,"white")+txt(375,243,"Repuestos asignados",26)+txt(375,292,"Pastillas · Líquido DOT 4",21)+txt(375,356,"S/ 260.00",38),
        ledger:()=>rect(40,135,740,310,"#e8dfc5")+rect(57,153,340,270,"#fffaf0")+txt(79,195,"Por cobrar",28)+txt(79,246,"S/ 286.40",37)+miniList(72,264,["M. Vargas · S/ 42.50","R. Ramos · S/ 18.00"],310)+rect(421,153,340,270,"white")+txt(441,195,"Cuadre de caja",28)+txt(441,261,"Efectivo · S/ 318.40",21)+txt(441,317,"Digital · S/ 174.80",21)+txt(441,383,"S/ 561.20",35),
        kitchen:()=>rect(40,135,740,310,"#312822")+txt(62,181,"Comandas en cocina",30,"white")+["Mesa 02","Mesa 05","Mesa 07"].map((n,i)=>rect(61+i*232,211,215,183,i===2?"#d0e4bd":"#fff4da")+txt(76+i*232,248,n,24)+txt(76+i*232,290,["11:00","03:00","20:00"][i],33)+txt(76+i*232,346,["Preparando","Pendiente","Listo"][i],20)).join(""),
        warehouse:()=>rect(40,135,740,310,"#e7edf4")+txt(60,180,"Mapa de bahías",29)+miniRacks(65,212,4,6)+rect(470,195,283,218,"white")+txt(490,236,"GD-0184",30)+txt(490,283,"43 bultos",34)+txt(490,336,"Ocupación 78%",21),
        laundry:()=>rect(40,135,740,310,"#d9edf0")+["Recepción","Lavado","Planchado","Listo"].map((n,i)=>rect(55+i*180,160,170,254,"#f8fcfc")+txt(65+i*180,194,n,20)+rect(68+i*180,218,143,72,i===3?"#cfe8cb":"#d4e4eb",5)+txt(80+i*180,249,"EN-"+(83-i*3),19)+rect(68+i*180,305,143,67,"white",5)+txt(80+i*180,340,i===3?"Recojo":"Servicio",18)).join(""),
        barber:()=>rect(40,135,740,310,"#eae2d2")+txt(62,179,"Agenda de sillones",29)+[0,1,2,3].map((row)=>[0,1,2].map(col=>rect(65+col*225,202+row*51,214,42,(row+col)%3===0?"var(--ink)":"#fffaf0",4)+txt(78+col*225,230+row*51,(row+col)%3===0?"Reservado":"Libre",19,(row+col)%3===0?"white":"var(--ink)")).join("")).join(""),
        education:()=>rect(40,135,740,310,"white")+txt(60,177,"Asistencia semanal",29)+Array.from({length:5},(_,i)=>txt(64,227+i*40,["Ana R.","Luis M.","Diego P.","María T.","Lucía V."][i],20)+Array.from({length:5},(_,j)=>rect(225+j*85,203+i*40,70,31,(i+j)%6===0?"#f0caba":"#bfdfc4",4)+txt(252+j*85,226+i*40,(i+j)%6===0?"F":"P",19)).join("")).join(""),
        dental:()=>rect(40,135,740,310,"white")+txt(62,181,"Odontograma",29)+Array.from({length:14},(_,i)=>rect(68+(i%7)*64,210+Math.floor(i/7)*78,48,56,[3,10].includes(i)?"#eab884":"#dce6f1",15)).join("")+rect(520,200,230,199,"var(--paper)")+txt(538,246,"Cita 10:30",27)+txt(538,303,"14 turnos",29)+txt(538,352,"Sala 02",21),
        field:()=>rect(40,135,740,310,"#f5eadf")+txt(61,179,"Visitas técnicas",28)+miniList(62,204,["08:30 · Electricidad","10:00 · Grifería","13:30 · Pintura"],365)+rect(450,192,306,226,"white")+txt(470,233,"OT-202",28)+txt(470,276,"Cambio de grifería",21)+txt(470,352,"S/ 160.00",34),
        delivery:()=>rect(40,135,740,310,"#dcebe2")+rect(62,156,390,267,"#edf4ed")+`<path d="M65 350 450 180M95 156 410 423M180 156 235 423M65 270 450 330" stroke="white" stroke-width="14"/><path d="M95 360 190 280 285 245 402 185" fill="none" stroke="var(--ink)" stroke-width="7" stroke-dasharray="12 8"/>`+[ [95,360],[190,280],[285,245],[402,185] ].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="17" fill="var(--ink)"/>`+txt(x-7,y+7,i+1,20,"white")).join("")+rect(472,156,284,267,"white")+txt(492,201,"Ruta local",30)+txt(492,255,"4 destinos",29)+txt(492,311,"2 entregados",23)+txt(492,380,"S/ 52.00",34)
    };
    function preview(project, floating=false) {
        const brand=project.brand;
        const title=project.cardTitle;
        const headingColor=project.architecture==="garage"?"#fff":brand.ink;
        const heading=floating?`<text x="410" y="75" text-anchor="middle" fill="${headingColor}" font-family="Arial,sans-serif" font-size="44" font-weight="700" ${title.length>12?'textLength="300" lengthAdjust="spacingAndGlyphs"':''}>${safe(title)}</text>`:txt(43,64,title,48,headingColor,700);
        const artwork=previews[project.architecture]();
        const graphic=floating?artwork.replace(/<text\b([^>]*)>(.*?)<\/text>/gs,(_,attrs,content)=>{
            const x=Number(attrs.match(/x="([\d.]+)"/)?.[1]||0);
            const y=Number(attrs.match(/y="([\d.]+)"/)?.[1]||0);
            const size=Number(attrs.match(/font-size="([\d.]+)"/)?.[1]||20);
            const color=attrs.match(/fill="([^"]+)"/)?.[1]||brand.ink;
            const width=Math.min(175,Math.max(10,content.length*size*.44));
            return `<rect x="${x}" y="${y-size*.45}" width="${width}" height="${Math.max(4,size*.19)}" rx="2" fill="${color}" opacity=".62"/>`;
        }):artwork;
        const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 500" width="820" height="500" role="img" aria-label="${safe(project.name)}" style="--ink:${brand.ink};--accent:${brand.accent};--paper:${brand.paper}"><rect width="820" height="500" fill="${brand.paper}"/>${heading}${graphic}</svg>`;
        return `data:image/svg+xml,${encodeURIComponent(svg)}`;
    }

    function caseVisual(project) { return `<div class="case-study" data-case="${project.id}">${render(project)}</div>`; }
    function casePage(project) {
        return `<div class="case-page" id="system-start">${caseVisual(project)}${project.id==="labarca"?`<a class="primary-button" href="${safe(project.url)}" target="_blank" rel="noopener">Visitar La Barca <span>↗</span></a>`:""}</div>`;
    }
    for (const project of window.PORTFOLIO.real) {
        const data=cases[project.id];
        Object.assign(project,{case:data,kind:"case",origin:"Trabajo realizado",intro:data.intro,problem:data.problem,build:data.build,area:project.id==="labarca"?"Chiclayo":"Trabajo realizado",url:project.id==="labarca"?project.url:null});
    }
    window.PROJECT_SHOWCASE={render,renderers,preview,mount};
    window.caseVisual=caseVisual;
    window.casePage=casePage;
})();
