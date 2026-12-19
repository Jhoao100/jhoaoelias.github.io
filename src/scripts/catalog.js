window.PORTFOLIO = {
    projects: [
        {
            id: "ferreteria",
            name: "Ferretería El Maestro",
            short: "El Maestro",
            sector: "Ferretería",
            type: "Inventario y ventas",
            year: 2026,
            ink: "#183f54",
            accent: "#ffbd43",
            tint: "#dbe8ef",
            initials: "EM",
            preview: "Stock y mostrador",
            metrics: [["Productos", "4"], ["Por reponer", "2"]],
            rows: [["Cemento", "12"], ["Tornillos", "4"], ["Cable", "28 m"]],
            intro: "Un punto de venta para una ferretería. Registra compras, vende por unidad, caja o metro y consulta lo que queda en almacén desde el mostrador.",
            problem: "Cuando un mismo producto se vende de varias formas, contar el stock a mano es complicado. El vendedor puede cobrar de más, quedarse sin material o tardar en atender a un cliente.",
            build: "Buscador de productos, control de cantidades y unidades, avisos de reposición, carrito y boleta de ejemplo.",
            results: [["3 unidades", "Venta por unidad, caja y metro"], ["2 alertas", "Productos que requieren reposición"], ["1 boleta", "Generada al confirmar una venta"]],
            resultText: "Cada venta descuenta lo vendido del inventario y muestra la boleta. Los valores cambian al probar el sistema."
        },
        {
            id: "botica",
            name: "Botica Santa Rosa",
            short: "Santa Rosa",
            sector: "Farmacia / Botica",
            type: "Lotes y caja",
            year: 2026,
            ink: "#006651",
            accent: "#81e3b4",
            tint: "#d8efdf",
            initials: "SR",
            preview: "Lotes y vencimientos",
            metrics: [["Lotes", "4"], ["Próximos", "2"]],
            rows: [["Paracetamol", "45 d"], ["Suero oral", "12 d"], ["Vitamina C", "90 d"]],
            intro: "Una caja con inventario por lote. Busca una medicina por nombre o principio activo, identifica lo que está cerca de vencer y registra las ventas.",
            problem: "Si todos los lotes se anotan juntos, resulta difícil saber cuáles hay que retirar pronto o cuáles deben venderse primero. Cerrar la caja a mano también consume tiempo.",
            build: "Buscador, lotes con fecha de vencimiento relativa y semáforo de alertas, registro de ventas y cierre de caja.",
            results: [["60 días", "Ventana de aviso de vencimiento"], ["Cada lote", "Identificado por producto y fecha"], ["1 cierre", "Resumen de la caja de muestra"]],
            resultText: "Las alertas y el registro de caja son funcionales con datos de muestra. No contiene información de pacientes ni sustituye un sistema farmacéutico certificado."
        },
        {
            id: "libreria",
            name: "Librería Punto y Coma",
            short: "Punto y Coma",
            sector: "Librería",
            type: "Ventas y catálogo",
            year: 2026,
            ink: "#443b71",
            accent: "#f3bf53",
            tint: "#e8e2f3",
            initials: "P;",
            preview: "Campaña escolar",
            metrics: [["Catálogo", "4"], ["Pack", "S/ 35"]],
            rows: [["Pack escolar", "35"], ["Cuaderno", "7.5"], ["Lápices", "5"]],
            intro: "Un catálogo con punto de venta para atender listas de útiles, pedidos por WhatsApp y compras rápidas durante la campaña escolar.",
            problem: "En temporada escolar llegan varias listas al mismo tiempo. Armar precios por separado, buscar productos y recordar pedidos hace que la atención se vuelva lenta.",
            build: "Carrito, paquetes escolares, catálogo buscable y generador de resumen del pedido para compartir por WhatsApp.",
            results: [["1 pack", "Lista de útiles agrupada"], ["Total al instante", "Se actualiza al agregar artículos"], ["1 mensaje", "Resumen de pedido listo para copiar"]],
            resultText: "El flujo permite preparar un pedido y copiar su resumen. No envía mensajes ni procesa pagos automáticamente."
        },
        {
            id: "bodega",
            name: "Bodega Don Lucho",
            short: "Don Lucho",
            sector: "Bodega / Minimarket",
            type: "Fiados y stock",
            year: 2026,
            ink: "#7d361b",
            accent: "#ffc16c",
            tint: "#f6e2cf",
            initials: "DL",
            preview: "Caja y cuentas",
            metrics: [["Fiados", "S/ 74"], ["Clientes", "3"]],
            rows: [["Rosa M.", "25"], ["Carlos G.", "19"], ["Ana P.", "30"]],
            intro: "Un registro de ventas, productos y cuentas pendientes para una bodega de barrio. Desde una pantalla puedes consultar quién debe y cuánto dinero entró.",
            problem: "Los fiados anotados en papeles se pierden y el efectivo de la caja no siempre coincide con las ventas. La idea es mantener ambas cuentas separadas.",
            build: "Registro de cobros de fiados, venta al contado que descuenta stock, recordatorios de ejemplo y cuadre de caja.",
            results: [["2 min", "Meta de tiempo del cuadre"], ["Cada cliente", "Saldo actualizado después del cobro"], ["1 resumen", "Ventas, cobros y efectivo registrados"]],
            resultText: "Registra abonos y ventas de ejemplo, luego cierra la caja. Los dos minutos son una meta de diseño, no una medición de un cliente real."
        },
        {
            id: "taller",
            name: "Taller Motor Sur",
            short: "Motor Sur",
            sector: "Taller mecánico",
            type: "Agenda y órdenes",
            year: 2026,
            ink: "#29394e",
            accent: "#ff784e",
            tint: "#dce5ed",
            initials: "MS",
            preview: "Órdenes de servicio",
            metrics: [["Activas", "2"], ["Listas", "1"]],
            rows: [["Toyota", "En taller"], ["Kia", "Diagnóstico"], ["Hyundai", "Listo"]],
            intro: "Un panel para recibir vehículos, organizar la agenda, registrar los trabajos y repuestos, consultar el estado y preparar el cobro final.",
            problem: "Cuando un taller lleva muchas reparaciones a la vez, se mezclan órdenes, los clientes llaman para preguntar y resulta difícil recordar qué repuestos se usaron.",
            build: "Agenda de ingreso, órdenes con estados, registro del costo de repuestos y vista del importe por servicio.",
            results: [["3 estados", "Diagnóstico, reparación y listo"], ["Por orden", "Repuestos y mano de obra registrados"], ["1 ficha", "Estado e importe para el cliente"]],
            resultText: "Crea una orden, cambia el estado de un vehículo y añade un repuesto. La ficha muestra la evolución y el costo en tiempo real dentro del sistema."
        },
        {
            id: "restaurante",
            name: "Brasa y Sazón",
            short: "Brasa y Sazón",
            sector: "Pollería / Restaurante",
            type: "Pedidos y cocina",
            year: 2026,
            ink: "#7b252b",
            accent: "#ffbd62",
            tint: "#f4d9d4",
            initials: "BS",
            preview: "Salón y cocina",
            metrics: [["Mesas", "8"], ["Menú", "4"]],
            rows: [["1/4 pollo", "22"], ["Chicha", "8"], ["1/2 pollo", "39"]],
            intro: "Una carta digital con toma de pedidos para mozos. Selecciona la mesa, agrega platos y envíalos a la cola de cocina.",
            problem: "Con papel, los pedidos pueden llegar incompletos o repetidos. Cocina necesita saber qué preparar y el mozo necesita saber cuándo está listo.",
            build: "Menú para tablet, pedidos por mesa, cola con estados de preparación y recuento de platos vendidos.",
            results: [["8 mesas", "Identificadas en el punto de venta"], ["1 cola", "Pedidos enviados a cocina"], ["Por plato", "Recuento de lo pedido en el turno"]],
            resultText: "Explora el recorrido completo: elige la mesa, envía la comanda y márcala como lista. No se realizan pedidos reales."
        }
    ],
    real: [
        { name: "Favmin", type: "Tienda online", description: "Productos, pedidos, pagos y stock.", image: "assets/favmin-web.png", tint: "#eae3d9" },
        { name: "Favmin Admin", type: "Panel de gestión", description: "Control interno de la tienda y sus pedidos.", image: "assets/favmin-panel-censurado.jpg", tint: "#e2e8f0" },
        { name: "La Barca Restobar", type: "Página web", description: "Carta, galería, reservas y contacto.", image: "assets/labarca-web.png", tint: "#f3e4d8", url: "https://labarcachiclayo.com/" },
        { name: "Servicios Generales IVAM", type: "Web y sistema", description: "Página comercial y panel de gestión.", image: "assets/capturas/v3/ivam.webp", tint: "#dbece4" },
        { name: "La Tiendita de las Mil Cosas", type: "Tienda online", description: "Catálogo, ofertas, carrito y productos.", image: "assets/tiendita-modal.png", tint: "#f5e0e2" },
        { name: "Panel Logístico", type: "Sistema interno", description: "Órdenes, contratos y reportes.", image: "assets/panel-hmc.png", tint: "#e1e7ef" },
        { name: "Mis Peluditos", type: "Sistema privado", description: "Citas, pacientes e historial veterinario.", image: "assets/veterinaria.png", tint: "#dceae3" }
    ],
    experience: [
        { name: "Hospital Militar Central", role: "Asistente administrativo · Soporte TI y gestión de sistemas", date: "2025–2026", image: "assets/evidencias/hmc-2025-2026.webp" },
        { name: "Hospital Militar Central", role: "Técnico administrativo · Ofimática y soporte logístico", date: "2024", image: "assets/evidencias/hmc-2024.webp" },
        { name: "I.E. Nuestra Señora de Belén", role: "Soporte tecnológico y digitalización", date: "2026", image: "assets/evidencias/belen-2026.webp" },
        { name: "Cyber Club Card S.A.C.", role: "Atención digital y soporte", date: "2026", image: "assets/evidencias/cyber-club-card-2026.webp" },
        { name: "Microsoft Power BI", role: "Básico, intermedio y avanzado · 100 horas", date: "2026", image: "assets/evidencias/power-bi-2026.webp" },
        { name: "Carta de recomendación · HMC", role: "Constancia de recomendación", date: "2025–2026", image: "assets/evidencias/hmc-carta-recomendacion.webp" }
    ],
    industries: [
        [["Ferreterías", "ferreteria"], ["Tiendas de ropa", null], ["Boticas", "botica"], ["Librerías", "libreria"], ["Veterinarias", null], ["Empresas de servicios", null]],
        [["Bodegas", "bodega"], ["Restaurantes", "restaurante"], ["Talleres mecánicos", "taller"], ["Pollerías", "restaurante"], ["Instituciones", null], ["Comercios locales", null]]
    ]
};

(() => {
    const data = window.PORTFOLIO;
    const locations = [
        "Oquendo, Callao",
        "San Martín de Porres",
        "San Martín de Porres",
        "Callao",
        "Oquendo, Callao",
        "Lima Norte"
    ];

    data.projects.forEach((project, index) => {
        project.area = locations[index];
        project.origin = "Desarrollo propio";
        project.category = "Sistemas";
        project.cover = `assets/capturas/${project.id}.jpg`;
        project.kind = "specialized";
        project.results = project.results.map(([value, label]) => [value, label.replace(/de muestra/gi, "de ejemplo")]);
    });

    const operationalProjects = [
        {
            id: "residencial",
            name: "Residencial Brisas de Oquendo",
            sector: "Administración residencial",
            area: "Oquendo, Callao",
            type: "Cuotas y mantenimiento",
            initials: "BO",
            ink: "#183c48",
            accent: "#62d8b4",
            tint: "#d3eae6",
            intro: "Un panel para organizar cuotas, incidencias de áreas comunes y solicitudes de mantenimiento de una residencial.",
            problem: "Los avisos llegan por distintos grupos de WhatsApp y no es fácil verificar qué trabajo se atendió, qué queda pendiente y cuánto costó.",
            build: "Registro por bloque y departamento, estados de atención, búsqueda y seguimiento de cobros referenciales.",
            operation: {
                title: "Administración de la residencial",
                unit: "Solicitudes",
                record: "Solicitud",
                detailLabel: "Bloque o área",
                amountLabel: "Importe (S/)",
                statuses: ["Pendiente", "En atención", "Resuelto"],
                rows: [
                    ["Mantenimiento de portón", "Acceso principal · OT-021", 180, 1],
                    ["Cuota de mantenimiento", "Bloque B · Departamento 204", 95, 0],
                    ["Cambio de luminaria", "Escalera del bloque A", 48, 2],
                    ["Revisión de bomba", "Cuarto de máquinas", 140, 0],
                    ["Limpieza de tanque", "Programación de áreas comunes", 120, 1]
                ]
            }
        },
        {
            id: "almacen",
            name: "Almacén Costa Norte",
            sector: "Almacén y distribución",
            area: "Oquendo, Callao",
            type: "Recepción y despachos",
            initials: "CN",
            ink: "#263e64",
            accent: "#7cc3ff",
            tint: "#dce5fa",
            intro: "Un sistema de control de recepción y salida de mercancía para un almacén con pedidos de distintas empresas.",
            problem: "Sin un registro común, las guías, cantidades y despachos se anotan por separado y aparecen diferencias cuando se prepara un pedido.",
            build: "Órdenes de recepción y despacho, estados operativos, búsqueda por guía o zona y resumen de las operaciones.",
            operation: {
                title: "Control de almacén",
                unit: "Órdenes",
                record: "Orden",
                detailLabel: "Guía o ubicación",
                amountLabel: "Valor referido (S/)",
                statuses: ["Por recibir", "En preparación", "Despachado"],
                rows: [
                    ["Recepción de embalajes", "GR-0841 · Zona A2", 460, 1],
                    ["Despacho de insumos", "GR-0842 · Puerta 03", 835, 0],
                    ["Mercadería consolidada", "GR-0843 · Zona B1", 1250, 2],
                    ["Cajas de herramientas", "GR-0844 · Zona D2", 675, 0],
                    ["Material de oficina", "GR-0845 · Puerta 01", 320, 1]
                ]
            }
        },
        {
            id: "lavanderia",
            name: "Lavandería Espuma Norte",
            sector: "Lavandería",
            area: "San Martín de Porres",
            type: "Pedidos y entregas",
            initials: "EN",
            ink: "#146b79",
            accent: "#95eef2",
            tint: "#d0f0f2",
            intro: "Una herramienta para recibir prendas por peso o servicio, registrar el importe y consultar cuáles están listas para recoger.",
            problem: "Los tickets en papel pueden perderse, confundirse con otras bolsas o dejar sin una fecha clara de entrega.",
            build: "Órdenes identificadas por código, filtros, seguimiento del lavado y control del importe por servicio.",
            operation: {
                title: "Pedidos de lavandería",
                unit: "Pedidos",
                record: "Pedido",
                detailLabel: "Código, peso o servicio",
                amountLabel: "Importe (S/)",
                statuses: ["Recibido", "En lavado", "Listo"],
                rows: [
                    ["Lavado de ropa", "L-101 · 5 kg", 28, 1],
                    ["Sábanas y fundas", "L-102 · 3 piezas", 35, 0],
                    ["Lavado y planchado", "L-103 · 7 prendas", 45, 2],
                    ["Edredón matrimonial", "L-104 · 1 pieza", 32, 1],
                    ["Uniformes", "L-105 · 4 prendas", 24, 0]
                ]
            }
        },
        {
            id: "barberia",
            name: "Estudio Corte 21",
            sector: "Barbería y estética",
            area: "San Martín de Porres",
            type: "Agenda y servicios",
            initials: "C21",
            ink: "#463628",
            accent: "#e7b976",
            tint: "#f0dfc8",
            intro: "Una agenda para ordenar las reservas, servicios, sillas disponibles y pagos de una barbería.",
            problem: "Coordinar turnos por mensaje puede ocasionar citas cruzadas y tiempos muertos cuando las reservas se anotan en varios lugares.",
            build: "Agenda por horario y silla, estados de cada cita, buscador y cálculo del total de servicios.",
            operation: {
                title: "Agenda de servicios",
                unit: "Citas",
                record: "Cita",
                detailLabel: "Horario y estación",
                amountLabel: "Precio (S/)",
                statuses: ["Reservado", "En atención", "Finalizado"],
                rows: [
                    ["Corte clásico", "09:30 · Silla 1", 25, 2],
                    ["Corte y barba", "10:15 · Silla 2", 40, 1],
                    ["Perfilado", "11:00 · Silla 1", 18, 0],
                    ["Corte con degradado", "12:00 · Silla 3", 30, 0],
                    ["Corte infantil", "15:15 · Silla 2", 22, 0]
                ]
            }
        },
        {
            id: "consultorio",
            name: "Agenda Sonrisa Norte",
            sector: "Consultorio",
            area: "Los Olivos",
            type: "Citas y recepción",
            initials: "SN",
            ink: "#176a6a",
            accent: "#21d1b6",
            tint: "#d5f4ee",
            intro: "Una agenda administrativa para organizar horarios, turnos de recepción y citas del día sin exponer información clínica.",
            problem: "Cuando se actualizan citas por teléfono y mensajes, es difícil saber si el horario sigue disponible o si alguien ya fue atendido.",
            build: "Citas identificadas por código interno, búsqueda, estados y carga de nuevos turnos. Sin información médica.",
            operation: {
                title: "Agenda de recepción",
                unit: "Turnos",
                record: "Turno",
                detailLabel: "Código y horario",
                amountLabel: "Tarifa referencial (S/)",
                statuses: ["Programado", "En recepción", "Atendido"],
                rows: [
                    ["Turno de consulta", "C-001 · 09:00", 60, 2],
                    ["Control programado", "C-002 · 10:00", 45, 1],
                    ["Cita de recepción", "C-003 · 11:30", 60, 0],
                    ["Consulta de evaluación", "C-004 · 15:00", 60, 0],
                    ["Control", "C-005 · 16:30", 45, 0]
                ]
            }
        },
        {
            id: "academia",
            name: "Academia Horizonte",
            sector: "Centro educativo",
            area: "San Martín de Porres",
            type: "Matrículas y asistencia",
            initials: "AH",
            ink: "#463264",
            accent: "#e5b6ff",
            tint: "#e8e0fa",
            intro: "Un registro administrativo para organizar grupos, matrículas y asistencia sin publicar nombres de estudiantes.",
            problem: "Las listas en papel y los pagos anotados de manera independiente complican el seguimiento de cada grupo.",
            build: "Registro por código, estados de matrícula, filtros y seguimiento referencial de cuotas.",
            operation: {
                title: "Control académico",
                unit: "Matrículas",
                record: "Matrícula",
                detailLabel: "Código de alumno y grupo",
                amountLabel: "Cuota referencial (S/)",
                statuses: ["Por confirmar", "Matriculado", "Al día"],
                rows: [
                    ["Matemática", "EST-014 · Grupo A", 120, 2],
                    ["Comunicación", "EST-015 · Grupo B", 100, 1],
                    ["Reforzamiento", "EST-016 · Grupo A", 90, 0],
                    ["Inglés básico", "EST-017 · Grupo C", 110, 1],
                    ["Preparación", "EST-018 · Grupo D", 150, 0]
                ]
            }
        },
        {
            id: "mantenimiento",
            name: "Casa & Gestión",
            sector: "Servicios generales",
            area: "Callao",
            type: "Órdenes de mantenimiento",
            initials: "CG",
            ink: "#515a35",
            accent: "#c4e57c",
            tint: "#e5ebca",
            intro: "Un panel para recibir solicitudes de reparación, registrar materiales y seguir el avance de trabajos en viviendas y locales.",
            problem: "Una orden puede pasar por varias personas, y sin registro del avance ni presupuesto se pierde información entre llamadas.",
            build: "Solicitudes, fichas por zona, estados, presupuestos de referencia y registro de nuevos servicios.",
            operation: {
                title: "Órdenes de mantenimiento",
                unit: "Servicios",
                record: "Servicio",
                detailLabel: "Área o código interno",
                amountLabel: "Presupuesto (S/)",
                statuses: ["Solicitado", "En ejecución", "Concluido"],
                rows: [
                    ["Revisión eléctrica", "OT-201 · Zona A", 150, 1],
                    ["Cambio de grifería", "OT-202 · Zona B", 125, 0],
                    ["Pintura de muro", "OT-203 · Área común", 280, 2],
                    ["Reparación de cerradura", "OT-204 · Acceso interno", 80, 0],
                    ["Limpieza de canaleta", "OT-205 · Exterior", 160, 1]
                ]
            }
        },
        {
            id: "reparto",
            name: "Ruta Norte Repartos",
            sector: "Distribución local",
            area: "Lima Norte y Callao",
            type: "Despachos y entregas",
            initials: "RN",
            ink: "#154b7a",
            accent: "#fac85c",
            tint: "#dce7f0",
            intro: "Un sistema de seguimiento para organizar repartos por zona, comprobar su estado y registrar el importe de envío.",
            problem: "Sin un tablero de despachos, las entregas terminadas, pendientes y en camino se mezclan en conversaciones y listas.",
            build: "Órdenes por código y distrito, estados de reparto, búsqueda y reporte de importes referenciales.",
            operation: {
                title: "Rutas de distribución",
                unit: "Entregas",
                record: "Entrega",
                detailLabel: "Zona y código",
                amountLabel: "Precio de envío (S/)",
                statuses: ["Por asignar", "En camino", "Entregado"],
                rows: [
                    ["Paquete R-310", "Oquendo · Callao", 12, 1],
                    ["Paquete R-311", "San Martín de Porres", 10, 0],
                    ["Paquete R-312", "Los Olivos", 15, 2],
                    ["Paquete R-313", "Callao centro", 14, 1],
                    ["Paquete R-314", "Av. Perú · SMP", 10, 0]
                ]
            }
        }
    ];

    for (const project of operationalProjects) {
        data.projects.push({
            ...project,
            year: 2026,
            category: "Sistemas",
            origin: "Desarrollo propio",
            kind: "operations",
            cover: `assets/capturas/${project.id}.jpg`,
            results: [["3 estados", "Seguimiento de principio a fin"], ["Búsqueda", "Por nombre, código y ubicación"], ["Registro directo", "Nuevas órdenes desde el panel"]],
            resultText: "La información y los estados se actualizan al utilizar el panel. Los registros de ejemplo permiten conocer su funcionamiento sin publicar datos de personas ni empresas."
        });
    }

    const realConfigs = [
        { id: "favmin", area: "Sitio publicado", sector: "Comercio electrónico", category: "Webs y tiendas" },
        {
            id: "favmin-admin", area: "Interfaz privada", sector: "Administración de tienda", category: "Sistemas",
            kind: "operations", initials: "FA", ink: "#293a65", accent: "#96c1fa", tint: "#dce4f5",
            operation: {
                title: "Gestión comercial",
                unit: "Pedidos",
                record: "Pedido",
                detailLabel: "Código y canal",
                amountLabel: "Total referencial (S/)",
                statuses: ["Pendiente", "Preparando", "Entregado"],
                rows: [["Pedido F-401", "Tienda online · 2 artículos", 75, 1], ["Pedido F-402", "Venta directa · 1 artículo", 40, 0], ["Pedido F-403", "Tienda online · 3 artículos", 129, 2], ["Pedido F-404", "Catálogo · 4 artículos", 160, 0]]
            }
        },
        { id: "labarca", area: "Chiclayo", sector: "Restaurante", category: "Webs y tiendas" },
        { id: "ivam", area: "Sitio publicado", sector: "Servicios y gestión", category: "Webs y tiendas" },
        { id: "tiendita", area: "Sitio publicado", sector: "Comercio electrónico", category: "Webs y tiendas" },
        {
            id: "logistica", area: "Interfaz institucional", sector: "Logística", category: "Sistemas",
            kind: "operations", initials: "LG", ink: "#223e4f", accent: "#9bd2e9", tint: "#d5e5ed",
            operation: {
                title: "Gestión de órdenes",
                unit: "Órdenes",
                record: "Orden",
                detailLabel: "Código y área",
                amountLabel: "Monto referencial (S/)",
                statuses: ["Registrado", "En trámite", "Concluido"],
                rows: [["Orden de suministro", "OC-001 · Área A", 385, 1], ["Solicitud de materiales", "OC-002 · Área B", 640, 0], ["Servicio interno", "OS-003 · Área C", 290, 2], ["Entrega de bienes", "OC-004 · Área D", 520, 1]]
            }
        },
        {
            id: "peluditos", area: "Interfaz privada", sector: "Veterinaria", category: "Sistemas",
            kind: "operations", initials: "MP", ink: "#225e52", accent: "#9fe0bc", tint: "#d9eee4",
            operation: {
                title: "Agenda veterinaria",
                unit: "Citas",
                record: "Cita",
                detailLabel: "Código y horario",
                amountLabel: "Importe referencial (S/)",
                statuses: ["Programado", "En atención", "Finalizado"],
                rows: [["Cita de revisión", "PET-001 · 09:30", 45, 2], ["Control programado", "PET-002 · 10:15", 40, 1], ["Cita de evaluación", "PET-003 · 11:00", 50, 0], ["Control de seguimiento", "PET-004 · 12:00", 35, 0]]
            }
        }
    ];

    data.real = data.real.map((project, index) => {
        const config = realConfigs[index];
        const reconstructed = config.kind === "operations";
        return {
            ...project,
            ...config,
            year: null,
            origin: reconstructed ? "Interfaz reconstruida" : "Trabajo realizado",
            kind: config.kind || "website",
            cover: reconstructed ? `assets/capturas/${config.id}.jpg` : project.image,
            intro: reconstructed ? project.description.replace(/\. Información censurada\.|\. Vista institucional limitada\./gi, ".") : project.description,
            problem: reconstructed ? "Organizar información y procesos sin exponer registros privados." : "Facilitar el acceso a productos, servicios y datos de contacto desde cualquier pantalla.",
            build: reconstructed ? "Se ha recreado una interfaz funcional utilizando registros de ejemplo sin información del sistema original." : project.description,
            resultText: reconstructed ? "La interfaz que se presenta aquí se ha reconstruido con registros de ejemplo para proteger la información privada." : "Puedes visitar el sitio público desde el enlace del proyecto.",
            results: reconstructed ? [["Acceso por código", "Información de ejemplo"], ["Estados", "Seguimiento de registros"], ["Sin datos privados", "Interfaz reconstruida"]] : [],
            tint: config.tint || project.tint
        };
    });

    data.all = [
        ...data.real,
        ...data.projects
    ];
    const services = {
        favmin: ["Moda urbana", "E-commerce y catálogo"],
        "favmin-admin": ["Comercio de moda", "ERP comercial y stock"],
        labarca: ["Gastronomía y turismo", "Carta digital y reservas"],
        ivam: ["Servicios generales", "ERP y gestión de servicios"],
        tiendita: ["Retail multimarca", "Tienda online y carrito"],
        logistica: ["Logística institucional", "Compras y control documental"],
        peluditos: ["Salud animal", "Gestión clínica veterinaria"],
        ferreteria: ["Ferretería y construcción", "POS y control de existencias"],
        botica: ["Farmacia y salud", "Caja y control de lotes"],
        libreria: ["Papelería y educación", "Catálogo y venta escolar"],
        bodega: ["Comercio de barrio", "POS y cuentas por cobrar"],
        taller: ["Servicio automotriz", "Órdenes y presupuestos"],
        restaurante: ["Restaurantes y pollerías", "POS de salón y cocina"],
        residencial: ["Administración inmobiliaria", "Gestión de cuotas y residentes"],
        almacen: ["Distribución y almacenes", "WMS y despacho de mercancía"],
        lavanderia: ["Lavandería y tintorería", "Recepción y trazabilidad"],
        barberia: ["Estética masculina", "Agenda y reservas"],
        consultorio: ["Odontología", "Agenda clínica y recepción"],
        academia: ["Educación y formación", "Matrícula y asistencia"],
        mantenimiento: ["Servicios técnicos", "Gestión de órdenes de campo"],
        reparto: ["Distribución de última milla", "Rutas y liquidación de entregas"]
    };
    for (const project of data.all) {
        [project.sector, project.type] = services[project.id];
    }

    data.featured = ["favmin", "ferreteria", "residencial", "labarca", "restaurante", "almacen"];
    data.filters = ["Todos", "Sistemas", "Webs y tiendas", "Trabajos realizados", "Desarrollos propios"];
    data.code = [
        { name: "Registro de ventas e inventario", image: "assets/capturas/v3/code-sales.webp" },
        { name: "Diseño adaptable", image: "assets/capturas/v3/code-layout.webp" },
        { name: "Seguimiento de órdenes de servicio", image: "assets/capturas/v3/code-orders.webp" }
    ];
    data.industries = [
        [
            ["Ferreterías", "ferreteria"],
            ["Residenciales", "residencial"],
            ["Almacenes", "almacen"],
            ["Boticas", "botica"],
            ["Librerías", "libreria"],
            ["Consultorios", "consultorio"],
            ["Barberías", "barberia"],
            ["Veterinarias", "peluditos"]
        ],
        [
            ["Bodegas", "bodega"],
            ["Restaurantes", "restaurante"],
            ["Talleres mecánicos", "taller"],
            ["Lavanderías", "lavanderia"],
            ["Centros educativos", "academia"],
            ["Servicios generales", "mantenimiento"],
            ["Repartos locales", "reparto"],
            ["Tiendas online", "favmin"]
        ]
    ];
})();

