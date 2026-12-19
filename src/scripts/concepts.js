(() => {
    const safe = value => String(value ?? "").replace(/[&<>"']/g, character => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[character]);

    const briefs = {
        ferreteria: {
            place: "Oquendo, Callao", address: "Sector industrial · Mz. D, lote 12 (referencial)", scope: "Mostrador, almacén y caja", ref: "EM-26", headline: "Una venta no debería detener el almacén.",
            intro: "Un vendedor puede consultar cuánto material queda, cobrar por metro o por caja y dejar la venta registrada sin abandonar el mostrador.",
            need: "El mismo producto puede llegar en paquetes y salir por unidades. Las existencias deben cuadrar con lo vendido.",
            approach: "Una pantalla de cobro con el inventario y la boleta a la vista; las alertas de reposición se separan del turno de caja.",
            features: [["Venta fraccionada","El cable se cobra por metro, los tornillos por caja o unidad."],["Stock y almacén","Ubicación por anaquel y reserva de existencias."],["Ticket de mostrador","Detalle de la venta y forma de pago."],["Cierre de turno","Total por efectivo, transferencia y tarjeta."]]
        },
        botica: {
            place: "San Martín de Porres, Lima", address: "Entorno de Av. Perú · local 04 (referencial)", scope: "Recepción, lotes y caja", ref: "SR-26", headline: "Lo que vence primero se ve primero.",
            intro: "Gestión de recepción de mercadería por lote, revisión de fechas de vencimiento y consulta de existencias desde el mostrador.",
            need: "Una sola referencia puede tener varios lotes. Si se mezclan, el personal pierde visibilidad de las fechas.",
            approach: "Una bandeja de revisión ordenada por fecha, una ficha por lote y una caja separada del control de recepción.",
            features: [["Control por lote","Cada ingreso tiene código, cantidad y fecha."],["Revisión de vencimientos","Lista de atención según proximidad."],["Búsqueda de productos","Nombre comercial o principio activo."],["Resumen de caja","Movimientos del turno para conciliar."]]
        },
        libreria: {
            place: "SMP, Lima", address: "Zona de Fiori · puesto 18 (referencial)", scope: "Catálogo, listas escolares y pedidos", ref: "PC-26", headline: "Una lista escolar, un solo pedido.",
            intro: "Catálogo pensado para la campaña escolar y la atención por WhatsApp. Permite reunir artículos, armar paquetes y ordenar pedidos pendientes.",
            need: "Los clientes suelen llegar con una lista completa. Hay que calcular los precios, encontrar artículos y reservar los faltantes.",
            approach: "Una vista de catálogo con filtros por tipo y un resumen de la lista, separado del registro de reservas.",
            features: [["Paquetes escolares","Útiles agrupados por nivel y cantidad."],["Lista de compra","Cuaderno, lápices y accesorios con subtotales."],["Reserva de faltantes","Registro de artículos por completar."],["Pedido por WhatsApp","Resumen listo para compartir."]]
        },
        bodega: {
            place: "Callao", address: "Zona residencial de Oquendo · lote 07 (referencial)", scope: "Caja, fiados y cobros", ref: "DL-26", headline: "La libreta, pero sin cuentas perdidas.",
            intro: "Una libreta digital de ventas pendientes y abonos, diseñada para que la persona de caja pueda saber lo que debe cobrar y cómo va el turno.",
            need: "Cuando se anotan fiados en papel, los abonos y saldos pueden quedar en páginas distintas.",
            approach: "La cuenta de cada cliente se organiza como una libreta de movimientos; el efectivo del día se separa del crédito.",
            features: [["Saldos por cuenta","Cargos y abonos sin mezclar ventas al contado."],["Cobros del día","Importes pendientes y pagos registrados."],["Cierre de caja","Efectivo, Yape y otras formas de pago."],["Control básico de stock","Avisos de productos que se están acabando."]]
        },
        taller: {
            place: "Oquendo, Callao", address: "Zona de talleres · Mz. F, local 03 (referencial)", scope: "Recepción, órdenes y mano de obra", ref: "MS-26", headline: "Del ingreso a la entrega, sin perder una orden.",
            intro: "Un tablero de órdenes que reúne los trabajos pendientes, vehículos en revisión, repuestos y cobros pactados.",
            need: "El encargado necesita distinguir qué vehículo está esperando diagnóstico y cuál puede entregarse.",
            approach: "Un tablero por etapas, con la orden técnica y el detalle de costos visibles en un costado.",
            features: [["Ingreso de vehículos","Ficha identificada por orden, sin publicar placas reales."],["Orden de trabajo","Estado, responsable de bahía y revisión."],["Costos separados","Repuestos y mano de obra por concepto."],["Entrega","Resumen del servicio y entrega del vehículo."]]
        },
        restaurante: {
            place: "Lima Norte", address: "Entorno comercial de SMP · local 06 (referencial)", scope: "Salón, cocina y cierre", ref: "BS-26", headline: "El pedido llega a cocina, no se pierde en el papel.",
            intro: "Una vista de salón y comandas para pollería, pensada para una tablet en manos de los mozos y una pantalla en cocina.",
            need: "En horas de mayor atención, las comandas cambian de mesa y los pedidos pueden repetirse.",
            approach: "Un mapa simple de mesas, tickets ordenados por tiempo y un resumen de cuenta por mesa.",
            features: [["Plano de mesas","Estado de cada mesa en una sola vista."],["Comanda de cocina","Orden, platos, notas y tiempo de preparación."],["Cuenta por mesa","Importes y cantidades antes de cobro."],["Resumen del turno","Platos vendidos y formas de pago."]]
        },
        residencial: {
            place: "Oquendo, Callao", address: "Sector residencial · conjunto de 3 bloques (referencial)", scope: "Administración y cuotas", ref: "BO-26", headline: "Administrar tres bloques desde un mismo lugar.",
            intro: "Gestión de un conjunto residencial: cuotas, avisos a residentes y solicitudes de mantenimiento, agrupados por bloque y departamento.",
            need: "El administrador recibe consultas por distintos canales y necesita ubicar rápidamente el departamento y el estado de cada solicitud.",
            approach: "Plano esquemático del conjunto, resumen de cuotas y una bandeja de incidencias priorizadas.",
            features: [["Unidades y bloques","Identificación por bloque y departamento."],["Cuotas comunes","Estado por periodo y unidad."],["Incidencias","Solicitud, responsable y seguimiento."],["Avisos","Comunicaciones internas por bloque."]]
        },
        almacen: {
            place: "Oquendo, Callao", address: "Corredor industrial · nave B, acceso 02 (referencial)", scope: "Recepción, ubicaciones y despachos", ref: "CN-26", headline: "Saber qué entra, dónde queda y qué sale.",
            intro: "Control de materiales para un almacén de distribución, con ubicaciones por pasillo, reservas de despacho y una agenda de muelles.",
            need: "La recepción y el despacho tienen que coordinarse sin perder el seguimiento de cada bulto.",
            approach: "Mapa de posiciones y una programación por muelle, más una lista de guías y movimientos.",
            features: [["Ubicaciones","Pasillo, estante y posición."],["Movimientos","Recepciones y salidas con referencias."],["Programación","Horarios de carga y descarga por muelle."],["Despacho","Relación de bultos y revisión antes de salida."]]
        },
        lavanderia: {
            place: "San Martín de Porres, Lima", address: "Sector habitacional · local 02 (referencial)", scope: "Recepción, lavado y recojo", ref: "EN-26", headline: "Cada bolsa tiene nombre y etapa.",
            intro: "Control de pedidos de lavandería desde el pesaje hasta el recojo, con etiquetas para separar prendas y evitar confusiones.",
            need: "Un pedido puede estar en lavado mientras otro espera secado; el personal debe reconocerlos sin revisar bolsas.",
            approach: "Un tablero de producción con cuatro etapas y una etiqueta de recepción ligada a cada pedido.",
            features: [["Recepción","Peso, tipo de servicio y fecha de entrega."],["Lavado y secado","Etapas diferenciadas por pedido."],["Etiquetas","Código de bolsa y comprobante de recojo."],["Entrega","Saldo y aviso de pedido terminado."]]
        },
        barberia: {
            place: "Los Olivos, Lima", address: "Eje comercial · segundo nivel (referencial)", scope: "Reserva, agenda y servicios", ref: "C21-26", headline: "Sillones ocupados, horarios en orden.",
            intro: "Agenda de barbería para organizar reservas por profesional, tipo de corte y duración, sin depender de mensajes dispersos.",
            need: "Los turnos se solapan cuando no se tiene en cuenta el tiempo de cada servicio.",
            approach: "Calendario por sillón y hora, ficha de reserva y tarifario compacto.",
            features: [["Agenda por profesional","Horarios de cada sillón."],["Duración","Bloques de tiempo según el servicio."],["Tarifario","Corte, barba y paquetes."],["Confirmación de cita","Reserva y estado del turno."]]
        },
        consultorio: {
            place: "San Martín de Porres, Lima", address: "Zona comercial · consultorio 201 (referencial)", scope: "Agenda y recepción", ref: "SN-26", headline: "El turno correcto, en el momento correcto.",
            intro: "Una agenda administrativa para organizar citas y recepción, sin mostrar información médica ni historias clínicas.",
            need: "Recepción debe saber qué turno llegó, qué sala está disponible y cuál es la próxima cita.",
            approach: "Una agenda diaria acompañada por una cola de atención y el estado de salas.",
            features: [["Citas por horario","Reserva con identificador no personal."],["Recepción","Estado de llegada y espera."],["Salas","Disponibilidad para organizar turnos."],["Resumen diario","Citas programadas y atendidas."]]
        },
        academia: {
            place: "Los Olivos, Lima", address: "Zona educativa · aula y secretaría (referencial)", scope: "Matrícula y asistencia", ref: "AH-26", headline: "Menos listas sueltas en secretaría.",
            intro: "Control académico administrativo para inscripciones, asistencia por grupo y cuotas, mediante códigos de estudiantes.",
            need: "Los responsables de cada grupo necesitan listas actualizadas sin duplicar registros ni mezclar horarios.",
            approach: "Una matriz de asistencia tipo cuaderno, grupos por aula y un resumen de matrículas pendientes.",
            features: [["Grupos y horarios","Turno, aula y capacidad."],["Matrículas","Identificadores y estado de inscripción."],["Asistencia","Registro por fecha y grupo."],["Cuotas","Resumen administrativo por periodo."]]
        },
        mantenimiento: {
            place: "Callao y Lima Norte", address: "Servicios por zona · base operativa (referencial)", scope: "Solicitudes, visitas y presupuestos", ref: "CG-26", headline: "Una reparación con seguimiento de principio a fin.",
            intro: "Una orden de servicio que reúne la solicitud, la cita de visita, los trabajos realizados y el presupuesto detallado.",
            need: "Al coordinar con distintos técnicos, se debe conservar qué se acordó y qué falta terminar.",
            approach: "Una ficha de orden con una lista de revisión, agenda y presupuesto por partida.",
            features: [["Agenda de visitas","Fecha, zona y tipo de trabajo."],["Ficha técnica","Tareas, materiales y observaciones."],["Presupuesto","Mano de obra y materiales separados."],["Seguimiento","Estado de la solicitud y cierre."]]
        },
        reparto: {
            place: "Lima Norte y Callao", address: "Punto de salida en Oquendo · circuito urbano (referencial)", scope: "Rutas, entregas y liquidación", ref: "RN-26", headline: "Una ruta clara para cada entrega.",
            intro: "Herramienta para organizar repartos locales por sectores, asignar órdenes y controlar lo que falta entregar.",
            need: "Cuando cambian las prioridades, el coordinador necesita ver pedidos pendientes y puntos de entrega sin mezclar rutas.",
            approach: "Mapa de rutas por sectores, secuencia de paradas y una liquidación de envíos.",
            features: [["Rutas por zona","Agrupación de pedidos por distrito."],["Secuencia de paradas","Orden de atención por entrega."],["Estado de reparto","Asignado, en camino y entregado."],["Liquidación","Precio de envío y registro de cobros."]]
        }
    };

    function screen(project) {
        return `<div class="concept-screen" data-concept="${safe(project.id)}">${window.PROJECT_SHOWCASE.render(project)}</div>`;
    }
    function page(project) {
        const d = briefs[project.id];
        return `<section id="system-start" class="concept-case" data-concept-case="${safe(project.id)}">
            <div class="concept-topline"><span>${safe(d.scope)}</span><span>${safe(project.type)}</span></div>
            <div class="concept-heading"><img src="${safe(project.logo)}" alt="" width="48" height="48"><div><small>${safe(project.sector)}</small><h3>${safe(d.headline)}</h3></div></div>
            ${screen(project)}
            <p class="concept-caption">Datos de referencia y registros anonimizados.</p>
            <div class="concept-story"><h3>Funciones del sistema</h3><div>${d.features.map(([title,desc])=>`<article><h4>${safe(title)}</h4><p>${safe(desc)}</p></article>`).join("")}</div></div>
        </section>`;
    }

    const portfolio = window.PORTFOLIO;
    for (const project of portfolio.projects) {
        const d = briefs[project.id];
        if (!d) continue;
        Object.assign(project,{concept:d,area:d.place,intro:d.intro,problem:d.need,build:d.approach});
    }
    for (const project of portfolio.all) {
        project.cover = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 500"><rect width="820" height="500" fill="${project.tint}"/></svg>`)}`;
    }

    function renderCovers(root) {
        for (const card of root.querySelectorAll("[data-project]")) {
            const cover = card.querySelector(".cover");
            if (!cover || cover.dataset.architecture) continue;
            const project = portfolio.all.find(item=>item.id===card.dataset.project);
            if (!project) continue;
            cover.dataset.architecture = project.architecture;
            cover.innerHTML = `<svg class="project-preview-svg" viewBox="0 0 820 500" width="820" height="500" aria-hidden="true" focusable="false"><foreignObject width="820" height="500"><div xmlns="http://www.w3.org/1999/xhtml" class="preview-stage">${window.PROJECT_SHOWCASE.render(project,true)}</div></foreignObject></svg>`;
        }
    }
    for (const id of ["scene-work","collection-grid"]) {
        const root = document.getElementById(id);
        if (!root) continue;
        const observer = new MutationObserver(()=>renderCovers(root));
        observer.observe(root,{childList:true});
        renderCovers(root);
    }
    window.CONCEPTS={briefs,screen,page};
})();
