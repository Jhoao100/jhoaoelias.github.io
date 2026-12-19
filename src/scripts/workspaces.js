(() => {
    const safe = value => String(value ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
    const config = {
        favmin:{layout:"editorial",modules:[["Colección"," .lookbook-cover"],["Tallas e inventario",".lookbook-stock"],["Conversión",".lookbook-conversion"],["Nuevo artículo",".workspace-form"]],metrics:[["Unidades de colección","36"],["Precio inicial","S/ 79"],["Conversión","4.8%"]],form:["Alta de prenda",[["Nombre de prenda","text","Polo oversize"],["Talla","text","M"],["Precio (S/)","number","79"]],"Añadir al catálogo"]},
        "favmin-admin":{layout:"rail",modules:[["Resumen comercial",".commerce-conversion"],["Stock por talla",".commerce-matrix"],["Pedidos y envíos",".commerce-bottom"],["Registrar venta",".workspace-form"]],metrics:[["Ventas del canal","S/ 4,850"],["Pedidos","64"],["Por despachar","12"]],form:["Registrar pedido",[["Código de orden","text","ORD-8494"],["Canal","text","Tienda online"],["Importe (S/)","number","79"]],"Registrar pedido"]},
        labarca:{layout:"top",modules:[["Reservas del salón",".reservation-board"],["Carta y cocina",".restaurant-lower"],["Nueva reserva",".workspace-form"]],metrics:[["Mesas reservadas","3"],["Ticket promedio","S/ 52.00"],["Comandas activas","2"]],form:["Reservar mesa",[["Cliente","text","Nombre de reserva"],["Hora","time","19:00"],["Personas","number","4"]],"Registrar reserva"]},
        tiendita:{layout:"split",modules:[["Ofertas",".retail-feature"],["Catálogo y carrito",".retail-shop"],["Nuevo producto",".workspace-form"]],metrics:[["Artículos","24"],["Carrito actual","S/ 68"],["Recojos","2"]],form:["Agregar producto",[["Artículo","text","Caja organizadora"],["Stock","number","12"],["Precio (S/)","number","25"]],"Agregar producto"]},
        ivam:{layout:"rail",modules:[["Cronograma",".gantt-panel"],["Cotizaciones",".project-quotes"],["Margen por obra",".work-margin"],["Nueva cotización",".workspace-form"]],metrics:[["Obras activas","3"],["Cotizaciones","8"],["Facturación prevista","S/ 5,450"]],form:["Cotizar servicio",[["Cliente o empresa","text","Empresa"],["Trabajo solicitado","text","Instalación"],["Importe (S/)","number","1200"]],"Crear cotización"]},
        logistica:{layout:"top",modules:[["Flujo documental",".manifest-flow"],["Manifiestos",".manifest-register"],["Bahías",".warehouse-map"],["Nueva guía",".workspace-form"]],metrics:[["Órdenes","38"],["Conforme","26"],["Compras","S/ 18,450"]],form:["Registrar guía",[["Número de guía","text","GR-084"],["Proveedor","text","Proveedor"],["Bultos","number","14"]],"Guardar guía"]},
        ferreteria:{layout:"top",modules:[["Mostrador y SKU",".pos-catalog"],["Caja registradora",".pos-ticket"],["Nueva entrada",".workspace-form"]],metrics:[["Ventas del turno","S/ 1,284"],["Stock crítico","2 SKU"],["Ticket medio","S/ 68.50"]],form:["Registrar reposición",[["SKU","text","FIJ-018"],["Cantidad","number","12"],["Pasillo","text","D-04"]],"Actualizar reposición"]},
        botica:{layout:"clinical",modules:[["Alertas FEFO",".fefo-alert"],["Lotes y vencimientos",".fefo-table"],["Dispensación",".pharmacy-bottom"],["Recepción de lote",".workspace-form"]],metrics:[["Caja de hoy","S/ 428.50"],["Lotes próximos","3"],["Referencias","386"]],form:["Recepcionar medicamento",[["Producto","text","Paracetamol 500 mg"],["Lote","text","LT-0192"],["Vencimiento","date",""]],"Registrar lote"]},
        libreria:{layout:"editorial",modules:[["Campaña escolar",".school-campaign"],["Lista y catálogo",".schoolshop-columns"],["Reposición",".school-replenish"],["Nueva lista",".workspace-form"]],metrics:[["Lista armada","S/ 51.90"],["Cuadernos","72"],["Recojos de hoy","5"]],form:["Armar lista escolar",[["Estudiante","text","Iniciales"],["Grado","text","Primaria"],["Cuadernos","number","4"]],"Crear lista"]},
        taller:{layout:"split",modules:[["Ficha del vehículo",".garage-vehicle"],["Estado de reparación",".repair-progress"],["Repuestos",".garage-parts"],["Registrar orden",".workspace-form"]],metrics:[["Presupuesto","S/ 260"],["Bahía","02"],["Servicios activos","4"]],form:["Nueva orden de taller",[["Vehículo","text","Marca y modelo"],["Kilometraje","number","84200"],["Trabajo","text","Revisión de frenos"]],"Generar orden"]},
        bodega:{layout:"ledger",modules:[["Cuentas por cobrar",".ledger-cover"],["Libreta de clientes",".ledger-paper"],["Cuadre diario",".ledger-receipt"],["Registrar abono",".workspace-form"]],metrics:[["Por cobrar","S/ 286.40"],["Abonos","S/ 68.00"],["Caja","S/ 561.20"]],form:["Abono de cliente",[["Cuenta","text","CLI-024"],["Abono (S/)","number","20"],["Medio de pago","text","Efectivo"]],"Registrar abono"]},
        restaurante:{layout:"top",modules:[["Cocina",".kitchen-display"],["Mesas y carta",".kitchen-lower"],["Nueva comanda",".workspace-form"]],metrics:[["Mesas activas","4 de 8"],["Ticket promedio","S/ 58"],["Comandas","3"]],form:["Abrir comanda",[["Mesa","number","2"],["Plato","text","1/4 pollo"],["Porciones","number","2"]],"Enviar a cocina"]},
        almacen:{layout:"rail",modules:[["Ubicación por pasillo",".warehouse-map"],["Guías y ocupación",".warehouse-bottom"],["Nuevo despacho",".workspace-form"]],metrics:[["Pallets","186"],["Despachos","14"],["Ocupación","78%"]],form:["Registrar guía de despacho",[["Guía","text","GD-0185"],["Pasillo","text","B-03"],["Bultos","number","8"]],"Registrar despacho"]},
        lavanderia:{layout:"board",modules:[["Flujo de prendas",".laundry-board"],["Ticket de recojo",".laundry-ticket"],["Recepción",".workspace-form"]],metrics:[["Pedidos","12"],["Kilos","86.5 kg"],["Listos","2"]],form:["Recepcionar prendas",[["Identificador","text","EN-085"],["Peso (kg)","number","4"],["Recojo","time","18:00"]],"Emitir ticket"]},
        barberia:{layout:"clinical",modules:[["Agenda",".barber-calendar"],["Servicios y reservas",".barber-bottom"],["Nueva cita",".workspace-form"]],metrics:[["Reservas de hoy","12"],["Sillones","3"],["Ingresos","S/ 285"]],form:["Reservar sillón",[["Cliente","text","Iniciales"],["Hora","time","13:00"],["Servicio","text","Degradado"]],"Reservar turno"]},
        academia:{layout:"rail",modules:[["Asistencia",".attendance-sheet"],["Matrículas",".education-bottom"],["Nuevo alumno",".workspace-form"]],metrics:[["Matriculados","24"],["Presentes","21"],["Cuotas","S/ 8,400"]],form:["Registrar matrícula",[["Alumno","text","Nombre"],["Grupo","text","A-01"],["Cuota (S/)","number","100"]],"Registrar matrícula"]},
        consultorio:{layout:"clinical",modules:[["Odontograma",".odontogram"],["Plan de atención",".dental-treatments"],["Registrar cita",".workspace-form"]],metrics:[["Turnos","14"],["Siguiente","10:30"],["Presupuesto","S/ 270"]],form:["Abrir cita",[["Código de paciente","text","CLI-409"],["Procedimiento","text","Evaluación"],["Hora","time","11:00"]],"Registrar cita"]},
        mantenimiento:{layout:"split",modules:[["Visitas de campo",".field-timeline"],["Orden técnica",".field-order"],["Solicitar visita",".workspace-form"]],metrics:[["Órdenes abiertas","4"],["Visitas realizadas","1"],["Cotización","S/ 160"]],form:["Programar servicio",[["Trabajo","text","Revisión eléctrica"],["Zona","text","Callao"],["Hora","time","15:30"]],"Programar visita"]},
        reparto:{layout:"board",modules:[["Mapa de ruta",".delivery-map"],["Liquidación",".delivery-settlement"],["Agregar envío",".workspace-form"]],metrics:[["Paradas","4"],["Entregadas","2"],["Cobro previsto","S/ 52"]],form:["Registrar envío",[["Orden","text","ORD-916"],["Distrito","text","Los Olivos"],["Tarifa (S/)","number","13"]],"Añadir parada"]},
        peluditos:{layout:"vet",modules:[["Registrar Pacientes",".vet-register"],["Registrar Citas",".vet-appointment"],["Pacientes",".vet-patients"],["Exámenes",".vet-exams"],["Citas",".vet-appointments"],["Cerrar sesión","session"]]},
        "agente-ia":{layout:"agent",modules:[["Conversaciones",".agent-chat"],["6 capas",".agent-layers"],["Control comercial",".agent-control"]]},
        tapreview:{layout:"review",modules:[["Tarjeta NFC",".tap-card-panel"],["QR dinámico",".tap-qr-panel"],["Reseñas",".tap-stats"]]}
    };
    const metrics = items => `<div class="workspace-metrics">${items.map(([label,value])=>`<article><span>${safe(label)}</span><strong>${safe(value)}</strong></article>`).join("")}</div>`;
    function field([label,type,placeholder],i) {
        const opts=type==="number"?' min="0" step="any"':"";
        return `<label><span>${safe(label)}</span><input name="campo-${i}" type="${safe(type)}" ${opts} placeholder="${safe(placeholder)}" ${i===0?"required":""} autocomplete="off"></label>`;
    }
    function form(spec,extra="") {
        const [title,fields,action]=spec;
        return `<form class="workspace-form ${extra}" data-local-form><div class="workspace-form-head"><h5>${safe(title)}</h5><span>Registro de muestra</span></div><div class="workspace-fields">${fields.map(field).join("")}</div><div class="workspace-form-actions"><button type="submit">${safe(action)}</button><output aria-live="polite">Completa los campos para continuar.</output></div></form>`;
    }
    function nav(project,settings) {
        return `<nav class="workspace-nav" aria-label="Módulos de ${safe(project.name)}"><div class="workspace-brand"><img src="${safe(project.logo)}" alt="" width="32" height="32"><strong>${safe(project.brand.label)}</strong></div><div class="workspace-links">${settings.modules.map(([label,target],i)=>`<button type="button" data-module="${safe(target.trim())}" aria-pressed="${i===0?'true':'false'}">${safe(label)}</button>`).join("")}</div></nav>`;
    }
    const patientFields=[["Nombres y apellidos","text","Nombre del dueño"],["Teléfono","tel","999 000 000"],["Dirección (opcional)","text","Dirección"],["Nombre de la mascota","text","Nombre"],["Fecha de nacimiento","date",""],["Edad (años)","number","3"]];
    function vet() {
        return `<div class="vet-workspace special-layout"><section class="vet-register vet-pane" data-vet-pane><div class="vet-page-heading"><div><small>ADMISIÓN VETERINARIA</small><h4>Registrar nuevo paciente</h4></div><span>Ficha clínica</span></div><div class="vet-admission"><form class="vet-patient-form workspace-form" data-local-form><h5>Información del dueño</h5><div class="workspace-fields">${patientFields.slice(0,3).map(field).join("")}</div><h5>Información de la mascota</h5><div class="workspace-fields">${patientFields.slice(3).map((v,i)=>field(v,i+3)).join("")}<label><span>Especie</span><select name="especie"><option>Canina</option><option>Felina</option><option>Otra</option></select></label><label><span>¿Esterilizado?</span><select name="esterilizado"><option>Seleccionar</option><option>Sí</option><option>No</option></select></label></div><div class="workspace-form-actions"><button type="submit">Registrar paciente</button><output aria-live="polite">Registro local de demostración.</output></div></form><aside class="vet-today"><h5>Control del día</h5>${metrics([["Pacientes","18"],["Vacunas","6"],["Citas","11"]])}<h5>Vacunas programadas</h5><article><b>Luna · Séxtuple</b><span>09:30 · Hoy</span></article><article><b>Milo · Antirrábica</b><span>10:15 · Confirmada</span></article><h5>Próximas citas</h5><article><b>Rocky · Control</b><span>11:30 · Sala 1</span></article><article><b>Nala · Revisión</b><span>12:15 · Sala 2</span></article></aside></div></section>
        <section class="vet-appointment vet-pane" data-vet-pane hidden><h4>Registrar cita</h4>${form(["Nueva cita veterinaria",[["Código de paciente","text","PET-108"],["Fecha","date",""],["Hora","time",""],["Motivo","text","Control preventivo"]],"Agendar cita"])}</section>
        <section class="vet-patients vet-pane" data-vet-pane hidden><h4>Pacientes</h4><div class="vet-record-list"><article><b>PET-108 · Luna</b><span>Canina · 12.4 kg · 3 años</span></article><article><b>PET-122 · Milo</b><span>Felina · 4.8 kg · 2 años</span></article><article><b>PET-130 · Rocky</b><span>Canina · 18.2 kg · 4 años</span></article></div></section>
        <section class="vet-exams vet-pane" data-vet-pane hidden><h4>Exámenes</h4><div class="vet-record-list"><article><b>EX-041 · Hemograma</b><span>Luna · Pendiente de revisión</span></article><article><b>EX-042 · Control de peso</b><span>Milo · Registrado</span></article></div>${form(["Registrar examen",[["Paciente","text","PET-108"],["Examen solicitado","text","Hemograma"],["Fecha","date",""]],"Guardar examen"])}</section>
        <section class="vet-appointments vet-pane" data-vet-pane hidden><h4>Citas del día</h4><div class="vet-record-list"><article><b>09:30 · Luna</b><span>Vacunación · Atendida</span></article><article><b>10:15 · Milo</b><span>Vacuna · Confirmada</span></article><article><b>11:30 · Rocky</b><span>Control · En espera</span></article></div></section><section class="vet-session vet-pane" data-vet-pane hidden><h4>Sesión de muestra cerrada</h4><p>La vista no almacena datos personales ni utiliza una cuenta clínica.</p><button type="button" data-module=".vet-register">Volver al registro</button></section></div>`;
    }
    const layers=[["Comprensión natural","Interpretación libre de pedidos, sin menús numerados."],["Carta y stock","Consulta de productos, precios en soles y existencias."],["Visión de capturas","Extracción de productos desde imágenes de Instagram."],["Tarifas de delivery","Cálculo por zona, distancia y condición climática."],["Pase a humano","Derivación con contexto completo al equipo."],["CRM y Cloud API","Conector previsto para registrar conversaciones y pedidos."]];
    const exampleScenarios=[
        ["Pedido natural","Hola, quiero 2 cuartos de pollo con chicha, para recoger.","¡Claro! Dos 1/4 de pollo (S/ 44) y chicha (S/ 8). Total S/ 52. ¿A qué hora recoges?","Carta · stock de muestra"],
        ["Captura Instagram","¿Tienen lo de la foto de Instagram?","La referencia de imagen del ejemplo corresponde al combo de pollo. Precio S/ 39. ¿Lo prefieres para recoger o delivery?","Visión · imagen de ejemplo"],
        ["Delivery por zona","Quiero delivery a Bellavista, está lloviendo.","En este ejemplo Bellavista cuesta S/ 6 y el recargo por lluvia es S/ 2. Te confirmo el total antes de registrar el pedido.","Tarifa · configuración de muestra"],
        ["Pase a humano","Necesito cambiar mi pedido y hablar con alguien.","Entendido. Preparé el resumen de tu pedido y lo derivaré al equipo humano para confirmar el cambio.","Derivación local · sin envío"]
    ];
    function agent() {
        return `<div class="agent-workspace"><div class="agent-top"><div><small>SIMULADOR DE ATENCIÓN COMERCIAL</small><h4>WhatsApp en 6 piezas</h4><p>Restaurantes, pollerías y retail.</p></div>${metrics([["Pedidos de muestra","12"],["Capas","6 activas"],["Pases a equipo","3"]])}</div><div class="agent-grid"><section class="agent-chat"><div class="agent-chat-head"><span class="agent-avatar">WA</span><div><b>Comercio · conversación de ejemplo</b><small>Simulación local</small></div></div><div class="agent-bubbles"><p class="agent-message customer" data-agent-customer>${exampleScenarios[0][1]}</p><p class="agent-message reply" data-agent-reply>${exampleScenarios[0][2]}</p><small data-agent-tag>${exampleScenarios[0][3]}</small></div><div class="agent-compose"><label>Escenario<select data-agent-scenario>${exampleScenarios.map(([label],i)=>`<option value="${i}">${label}</option>`).join("")}</select></label><button type="button" data-agent-run>Ver respuesta</button></div></section><section class="agent-layers"><h5>Capas del agente</h5><div class="layer-list">${layers.map(([label,description],i)=>`<button type="button" data-layer="${i}" aria-pressed="${i===0?'true':'false'}"><span>${String(i+1).padStart(2,"0")}</span><div><b>${label}</b><small>Activa en la simulación</small></div><i aria-hidden="true"></i></button>`).join("")}</div><p data-layer-description aria-live="polite">${layers[0][1]}</p></section></div><section class="agent-control"><h5>Control comercial</h5><div class="agent-control-grid"><article><b>Carta y stock</b><span>1/4 pollo · S/ 22 · 18 disponibles</span><span>Chicha morada · S/ 8 · 24 disponibles</span></article><article><b>Delivery por zona</b><span>Bellavista · S/ 6</span><span>Lluvia · +S/ 2 configurados</span></article><article><b>CRM / Cloud API</b><span>Conector previsto</span><span>Sin cuenta ni credenciales conectadas</span></article></div></section></div>`;
    }
    function review() {
        return `<div class="tap-workspace"><div class="tap-intro"><div><small>REPUTACIÓN LOCAL · LIMA Y CALLAO</small><h4>Un toque. Una reseña.</h4><p>Invita al cliente a dejar su opinión genuina en Google Business.</p></div><span class="tap-label">Presentación interactiva</span></div><div class="tap-grid"><section class="tap-card-panel"><div class="nfc-card"><span class="nfc-brand">TapReview</span><svg viewBox="0 0 120 100" width="120" height="100" fill="none" aria-hidden="true"><path d="M52 17q40 33 0 66M37 30q26 20 0 40M22 43q10 7 0 14" stroke="#ffc857" stroke-width="9" stroke-linecap="round"/><rect x="76" y="12" width="29" height="73" rx="6" stroke="white" stroke-width="3"/><circle cx="90" cy="76" r="2" fill="white"/></svg><strong>Acerca tu teléfono</strong><span>Opiniones en Google · NFC + QR</span></div><div class="tap-device"><span>iPhone</span><span>Android</span><button type="button" data-nfc-preview>Simular toque NFC</button></div><p data-nfc-status aria-live="polite">Configura el enlace de destino en el panel QR.</p></section><section class="tap-qr-panel"><h5>QR dinámico</h5><label class="tap-url-label">Destino del código QR<input type="url" data-qr-url value="https://jhoaoelias.online/#contacto" placeholder="https://g.page/r/…/review"></label><button type="button" data-qr-generate>Actualizar código QR</button><div class="qr-display"><canvas data-qr-canvas width="160" height="160" aria-label="Código QR del destino"></canvas></div><p data-qr-status aria-live="polite">Destino de muestra. Sustituye por tu enlace de reseñas de Google.</p></section></div><section class="tap-stats"><div class="tap-stats-title"><h5>Ejemplo de evolución de reseñas</h5><span>Cifras de muestra · no son resultados reales</span></div>${metrics([["Reseñas nuevas","24"],["5 estrellas","18"],["Promedio","4.6 / 5"]])}<div class="tap-review-bars">${[["Ago",8],["Sep",12],["Oct",17],["Nov",21],["Dic",24]].map(([month,n])=>`<div><span>${month}</span><i style="width:${n/24*100}%"></i><b>${n}</b></div>`).join("")}</div><p>Cada cliente elige libremente su valoración. Se invita a todos por igual.</p></section></div>`;
    }
    function render(project,body) {
        const settings=config[project.id];
        if(!settings)return body;
        const hasContent=!["vet","agent","review"].includes(settings.layout);
        const hasMetrics=hasContent&&!body.includes('class="special-stats"')&&!["favmin-admin","bodega"].includes(project.id);
        return `<div class="workspace workspace-${settings.layout} workspace-${safe(project.id)}" data-workspace="${safe(project.id)}">${nav(project,settings)}<div class="workspace-body">${hasMetrics?`<div class="workspace-summary">${metrics(settings.metrics)}</div>`:""}${body}${hasContent?form(settings.form):""}</div></div>`;
    }
    function mount(root) {
        const workspace=root.querySelector("[data-workspace]");
        if(!workspace)return()=>{};
        const id=workspace.dataset.workspace;
        const navigate=target=>{
            if(id==="peluditos"){
                const selector=target==="session"?".vet-session":target;
                workspace.querySelectorAll("[data-vet-pane]").forEach(el=>el.hidden=!el.matches(selector));
            }else{
                const element=workspace.querySelector(target);
                element?.scrollIntoView({behavior:"instant",block:"nearest"});
            }
            workspace.querySelectorAll(".workspace-links [data-module]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.module===target)));
        };
        const qr=async()=>{
            const input=workspace.querySelector("[data-qr-url]");
            const status=workspace.querySelector("[data-qr-status]");
            if(!input||!status)return;
            let url;
            try{url=new URL(input.value);if(url.protocol!=="https:"&&url.protocol!=="http:")throw Error();}catch{status.textContent="Introduce una URL web válida.";return;}
            try{
                await window.PortfolioQR.toCanvas(workspace.querySelector("[data-qr-canvas]"),url.href,{width:160,margin:4,errorCorrectionLevel:"M"});
                status.textContent="QR actualizado. Escanea para abrir el destino configurado.";
            }catch{status.textContent="No se pudo generar el código QR. Comprueba la URL.";}
        };
        const asMoney=value=>"S/ "+value.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
        const cart=new Map();
        for(const item of workspace.querySelectorAll("[data-pos-ticket-item]")){
            cart.set(item.dataset.posTicketItem,{name:item.dataset.name,price:Number(item.dataset.price),quantity:Number(item.dataset.quantity)});
        }
        const updateCart=()=>{
            const list=workspace.querySelector("[data-pos-ticket]");
            if(!list)return;
            list.replaceChildren();
            let total=0;
            for(const item of cart.values()){
                total+=item.price*item.quantity;
                const row=document.createElement("div");
                const label=document.createElement("span");
                label.textContent=item.name;
                const detail=document.createElement("small");
                detail.textContent=`${item.quantity} × ${asMoney(item.price)}`;
                label.append(detail);
                const amount=document.createElement("b");
                amount.textContent=asMoney(item.price*item.quantity);
                row.append(label,amount);
                list.append(row);
            }
            const subtotal=Math.round(total/1.18*100)/100;
            workspace.querySelector("[data-pos-subtotal]").textContent=asMoney(subtotal);
            workspace.querySelector("[data-pos-igv]").textContent=asMoney(total-subtotal);
            workspace.querySelector("[data-pos-total]").textContent=asMoney(total);
        };
        const click=e=>{
            const button=e.target.closest("button");
            if(!button||!workspace.contains(button))return;
            if(button.dataset.module){navigate(button.dataset.module);return;}
            if(button.hasAttribute("data-pos-add")){
                const product=button.closest("[data-pos-product]");
                const key=product.dataset.posProduct;
                const item=cart.get(key)||{name:product.dataset.name,price:Number(product.dataset.price),quantity:0};
                item.quantity++;
                cart.set(key,item);
                updateCart();
            }
            if(button.hasAttribute("data-pos-checkout")){
                workspace.querySelector("[data-pos-status]").textContent="Cobro local de muestra registrado.";
            }
            if(button.hasAttribute("data-layer")){
                const index=Number(button.dataset.layer);
                workspace.querySelectorAll("[data-layer]").forEach(el=>el.setAttribute("aria-pressed",String(el===button)));
                workspace.querySelector("[data-layer-description]").textContent=layers[index][1];
            }
            if(button.hasAttribute("data-agent-run")){
                const scenario=exampleScenarios[Number(workspace.querySelector("[data-agent-scenario]").value)];
                workspace.querySelector("[data-agent-customer]").textContent=scenario[1];
                workspace.querySelector("[data-agent-reply]").textContent=scenario[2];
                workspace.querySelector("[data-agent-tag]").textContent=scenario[3];
            }
            if(button.hasAttribute("data-qr-generate"))qr();
            if(button.hasAttribute("data-nfc-preview")){
                workspace.querySelector("[data-nfc-status]").textContent="Toque de muestra: abriría el enlace configurado en la tarjeta NFC.";
            }
        };
        const submit=e=>{
            if(!e.target.matches("[data-local-form]"))return;
            e.preventDefault();
            if(!e.target.reportValidity())return;
            const output=e.target.querySelector("output");
            if(output)output.textContent="Registro de muestra guardado en esta vista.";
            const values=[...new FormData(e.target).values()].filter(Boolean);
            let record=e.target.querySelector("[data-local-record]");
            if(!record){
                record=document.createElement("p");
                record.dataset.localRecord="";
                record.className="local-record";
                e.target.append(record);
            }
            record.textContent=values.length?`Registro local: ${values.join(" · ")}`:"Registro local creado.";
            if(id==="peluditos"){
                const pane=e.target.closest("[data-vet-pane]");
                const list=workspace.querySelector(pane?.matches(".vet-register")?".vet-patients .vet-record-list":pane?.matches(".vet-appointment")?".vet-appointments .vet-record-list":".vet-exams .vet-record-list");
                if(list){
                    const entry=document.createElement("article");
                    const b=document.createElement("b");
                    b.textContent="Registro local de muestra";
                    const detail=document.createElement("span");
                    detail.textContent=values.join(" · ");
                    entry.append(b,detail);
                    list.append(entry);
                }
            }
        };
        const input=e=>{
            if(!e.target.matches("[data-sku-search]"))return;
            const query=e.target.value.trim().toLowerCase();
            workspace.querySelectorAll(".pos-products article").forEach(article=>article.hidden=!article.textContent.toLowerCase().includes(query));
        };
        workspace.addEventListener("click",click);
        workspace.addEventListener("submit",submit);
        workspace.addEventListener("input",input);
        const dialog=root.closest("dialog");
        const keydown=e=>{
            if(e.key==="F2"&&workspace.querySelector("[data-sku-search]")){
                e.preventDefault();
                workspace.querySelector("[data-sku-search]").focus();
            }
        };
        dialog?.addEventListener("keydown",keydown);
        if(id==="tapreview")qr();
        return()=>{workspace.removeEventListener("click",click);workspace.removeEventListener("submit",submit);workspace.removeEventListener("input",input);dialog?.removeEventListener("keydown",keydown);};
    }
    window.WORKSPACES={render,mount,vet,agent,review};
})();
