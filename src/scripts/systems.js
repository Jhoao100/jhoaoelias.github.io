(() => {
    const money = value => new Intl.NumberFormat("es-PE", {
        style: "currency",
        currency: "PEN"
    }).format(value);

    const safe = value => String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);

    const normalize = value => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

    const product = (id, name, price, stock, unit, extra = {}) => ({
        id, name, price, stock, unit, ...extra
    });

    const seeds = {
        ferreteria: () => ({
            products: [
                product("cemento", "Cemento 42,5 kg", 32, 12, "bolsas"),
                product("tornillos", "Tornillos para madera", 14, 4, "cajas", { low: 5 }),
                product("cable", "Cable eléctrico calibre 14", 3.5, 28, "metros"),
                product("llave", "Llave ajustable 8 pulgadas", 26, 3, "unidades", { low: 5 })
            ],
            cart: {},
            totalSales: 0,
            receipts: 0,
            lastReceipt: null
        }),
        botica: () => ({
            products: [
                product("para", "Paracetamol 500 mg", 3.5, 32, "blísteres", { active: "Paracetamol", lot: "PS-024", days: 45 }),
                product("suero", "Suero de rehidratación oral", 4.2, 18, "sobres", { active: "Sales de rehidratación", lot: "SR-013", days: 12 }),
                product("vitc", "Vitamina C 500 mg", 8, 25, "cajas", { active: "Ácido ascórbico", lot: "VC-109", days: 90 }),
                product("alcohol", "Alcohol medicinal 70%", 6.5, 15, "frascos", { active: "Alcohol etílico", lot: "AL-304", days: 180 })
            ],
            cart: {},
            totalSales: 0,
            receipts: 0,
            lastReceipt: null
        }),
        libreria: () => ({
            products: [
                product("pack", "Pack escolar básico", 35, 20, "packs", { active: "3 cuadernos, 2 lápices, regla y borrador" }),
                product("cuaderno", "Cuaderno cuadriculado A4", 7.5, 60, "unidades"),
                product("lapices", "Pack de lápices x 4", 5, 35, "packs"),
                product("colores", "Colores escolares x 12", 12, 24, "cajas")
            ],
            cart: {},
            totalSales: 0,
            receipts: 0,
            lastReceipt: null
        }),
        bodega: () => ({
            customers: [
                { id: "rosa", name: "Rosa Martínez", balance: 25 },
                { id: "carlos", name: "Carlos García", balance: 19 },
                { id: "ana", name: "Ana Pérez", balance: 30 }
            ],
            products: [
                product("arroz", "Arroz 1 kg", 4.3, 14, "bolsas"),
                product("leche", "Leche evaporada", 4.1, 8, "latas"),
                product("pan", "Pan francés x 5", 2, 12, "packs")
            ],
            openingCash: 100,
            sales: 0,
            collected: 0,
            selected: "rosa"
        }),
        taller: () => ({
            orders: [
                { id: "101", vehicle: "Toyota Yaris", plate: "ABC-123", job: "Cambio de aceite", status: 1, labor: 65, parts: [{ name: "Aceite y filtro", cost: 95 }] },
                { id: "102", vehicle: "Kia Rio", plate: "DEF-456", job: "Revisión de frenos", status: 0, labor: 50, parts: [] },
                { id: "103", vehicle: "Hyundai i10", plate: "GHI-789", job: "Mantenimiento general", status: 2, labor: 120, parts: [{ name: "Filtro de aire", cost: 35 }] }
            ],
            selected: "101",
            next: 104
        }),
        restaurante: () => ({
            products: [
                product("cuarto", "1/4 de pollo a la brasa", 22, 30, "platos"),
                product("medio", "1/2 pollo a la brasa", 39, 20, "platos"),
                product("chicha", "Chicha morada 1 L", 8, 35, "jarras"),
                product("papas", "Papas fritas familiar", 12, 25, "porciones")
            ],
            cart: {},
            orders: [],
            table: 1,
            next: 1
        })
    };

    const stat = (label, value) => `<div class="system-stat"><span>${safe(label)}</span><strong>${safe(value)}</strong></div>`;
    const row = (name, details, action = "") => `<div class="system-row"><div><strong>${safe(name)}</strong><small>${safe(details)}</small></div>${action}</div>`;
    const btn = (text, action, id = "", disabled = false, secondary = false) => `<button type="button" class="${secondary ? "system-secondary" : "system-action"}" data-action="${safe(action)}" data-id="${safe(id)}"${disabled ? " disabled" : ""}>${safe(text)}</button>`;
    const chip = (text, type = "") => `<span class="system-chip ${type}">${safe(text)}</span>`;
    const empty = text => `<p class="system-empty">${safe(text)}</p>`;
    const panel = (title, content, wide = false) => `<section class="system-panel${wide ? " system-wide" : ""}"><h4>${safe(title)}</h4>${content}</section>`;

    window.createSystem = (project, mount) => {
        const kind = project.id;
        let state = seeds[kind]();
        let search = "";
        let message = "Elige una opción para comenzar. Registros de ejemplo para explorar el sistema.";
        const root = document.createElement("div");
        root.className = "system-shell";
        root.style.setProperty("--app-ink", project.ink);
        root.style.setProperty("--app-accent", project.accent);
        mount.replaceChildren(root);

        function cartItems() {
            return state.products.filter(item => state.cart[item.id] > 0).map(item => ({
                ...item,
                qty: state.cart[item.id]
            }));
        }

        function cartTotal() {
            return cartItems().reduce((total, item) => total + item.qty * item.price, 0);
        }

        function available(item) {
            return item.stock - (state.cart[item.id] || 0);
        }

        function productList() {
            const matches = state.products.filter(item => normalize([item.name, item.active, item.lot, item.unit].join(" ")).includes(normalize(search)));
            return matches.map(item => {
                let details = `${money(item.price)} · ${item.stock} ${item.unit}`;
                if (kind === "botica") details = `${item.lot} · vence en ${item.days} días · ${money(item.price)}`;
                if (kind === "libreria" && item.active) details = `${money(item.price)} · ${item.active}`;
                const warning = kind === "botica" && item.days <= 60 ? chip("Vence pronto", "warn") :
                    kind === "ferreteria" && item.stock <= (item.low || 5) ? chip("Stock bajo", "warn") : "";
                return `<div class="system-row"><div><strong>${safe(item.name)}</strong><small>${safe(details)}</small>${warning}</div>${btn("+", "add", item.id, available(item) <= 0)}</div>`;
            }).join("") || empty("No hay productos que coincidan.");
        }

        function cartContent(label) {
            const items = cartItems();
            const list = items.map(item => row(`${item.qty} × ${item.name}`, money(item.price * item.qty), btn("−", "remove", item.id, false, true))).join("");
            return `<div class="system-cart">${list || empty("Agrega productos desde la lista.")}</div><div class="system-summary"><span>Total</span><strong>${money(cartTotal())}</strong></div><button type="button" class="system-action full" data-action="checkout"${items.length ? "" : " disabled"}>${safe(label)}</button>`;
        }

        function receiptPanel() {
            if (!state.lastReceipt) return "";
            const receipt = state.lastReceipt;
            return panel(receipt.title, `<div class="system-list">${receipt.items.map(item => row(`${item.qty} × ${item.name}`, money(item.price * item.qty))).join("")}</div><div class="system-summary"><span>Total</span><strong>${money(receipt.total)}</strong></div><p class="system-empty">Documento referencial sin validez tributaria.</p>`, true);
        }

        function renderStore() {
            const isPharmacy = kind === "botica";
            const isBooks = kind === "libreria";
            const alertCount = state.products.filter(item => isPharmacy ? item.days <= 60 : item.stock <= (item.low || 5)).length;
            const stats = stat(isPharmacy ? "Lotes" : "Productos", state.products.length) +
                stat(isBooks ? "Pedidos" : isPharmacy ? "Vencen pronto" : "Stock bajo", isBooks ? state.receipts : alertCount) +
                stat(isBooks ? "Pedidos preparados" : "Caja de hoy", money(state.totalSales));
            const searchBox = `<label>${isPharmacy ? "Buscar nombre, lote o principio activo" : "Buscar productos"}<input type="search" data-search maxlength="60" value="${safe(search)}" placeholder="${isPharmacy ? "Ej. paracetamol" : "Ej. " + safe(state.products[0].name)}"></label><div class="system-list" data-product-list>${productList()}</div>`;
            const extra = isPharmacy ? panel("Cierre de caja", `<p>Ventas registradas: <b>${state.receipts}</b></p><div class="system-summary"><span>Total de ventas</span><strong>${money(state.totalSales)}</strong></div><button type="button" data-action="close-register" class="system-secondary full">Ver cierre diario</button>`, true) : "";
            return `<div class="system-stats">${stats}</div><div class="system-workspace">${panel(isPharmacy ? "Medicamentos y lotes" : "Catálogo", searchBox)}${panel(isBooks ? "Preparar pedido" : "Venta actual", cartContent(isBooks ? "Preparar pedido" : "Registrar venta"))}${receiptPanel()}${extra}</div>`;
        }

        function renderBodega() {
            const debt = state.customers.reduce((sum, customer) => sum + customer.balance, 0);
            const cash = state.openingCash + state.sales + state.collected;
            const customerOptions = state.customers.map(customer => `<option value="${customer.id}"${customer.id === state.selected ? " selected" : ""}>${safe(customer.name)} · ${money(customer.balance)}</option>`).join("");
            const customers = state.customers.map(customer => row(customer.name, `Pendiente: ${money(customer.balance)}`, btn("Recordar", "remind", customer.id, customer.balance <= 0, true))).join("");
            return `<div class="system-stats">${stat("Fiados pendientes", money(debt))}${stat("Cobros recibidos", money(state.collected))}${stat("Efectivo en caja", money(cash))}</div>
                <div class="system-workspace">
                    ${panel("Cuentas de clientes", `<div class="system-list">${customers}</div><form data-form="payment"><label>Cliente<select name="customer">${customerOptions}</select></label><label>Abono (S/)<input name="amount" type="number" min=".01" max="999" step=".01" placeholder="5.00" required></label><button type="submit" class="system-action full">Registrar abono</button></form>`)}
                    ${panel("Ventas al contado", `<div class="system-list">${state.products.map(item => row(item.name, `${money(item.price)} · quedan ${item.stock} ${item.unit}`, btn("Vender", "cash-sale", item.id, item.stock === 0))).join("")}</div><div class="system-summary"><span>Ventas</span><strong>${money(state.sales)}</strong></div>`)}
                    ${panel("Cuadre de caja", `<div class="system-list">${row("Efectivo inicial", money(state.openingCash))}${row("Ventas al contado", money(state.sales))}${row("Abonos de fiados", money(state.collected))}</div><div class="system-summary"><span>Efectivo esperado</span><strong>${money(cash)}</strong></div><form data-form="balance"><label>Efectivo contado (S/)<input name="counted" type="number" min="0" max="99999" step=".01" required placeholder="${cash.toFixed(2)}"></label><button class="system-action full" type="submit">Cuadrar caja</button></form>`, true)}
                </div>`;
        }

        function renderWorkshop() {
            const statusNames = ["Diagnóstico", "En reparación", "Listo"];
            const chosen = state.orders.find(order => order.id === state.selected);
            const orders = state.orders.map(order => `<div class="system-row"><div><strong>#${safe(order.id)} · ${safe(order.vehicle)}</strong><small>${safe(order.plate)} · ${safe(order.job)}</small>${chip(statusNames[order.status], order.status === 2 ? "" : "warn")}</div>${btn(order.id === state.selected ? "Abierta" : "Abrir", "select-order", order.id, false, true)}</div>`).join("");
            const partsTotal = chosen.parts.reduce((sum, part) => sum + part.cost, 0);
            const selected = `<p><b>${safe(chosen.vehicle)}</b> · ${safe(chosen.plate)}</p><p class="system-empty">${safe(chosen.job)}</p>
                ${chip(statusNames[chosen.status], chosen.status === 2 ? "" : "warn")}
                <button class="system-action full" data-action="advance-order"${chosen.status === 2 ? " disabled" : ""}>Avanzar estado</button>
                <div class="system-list">${row("Mano de obra", money(chosen.labor))}${chosen.parts.map(part => row(part.name, money(part.cost))).join("")}</div>
                <form data-form="part"><label>Repuesto<input name="part" required maxlength="45" placeholder="Ej. filtro"></label><label>Costo (S/)<input name="cost" type="number" min=".01" max="9999" step=".01" required></label><button type="submit" class="system-secondary full">Agregar repuesto</button></form>
                <div class="system-summary"><span>Importe final</span><strong>${money(chosen.labor + partsTotal)}</strong></div><button class="system-secondary full" data-action="customer-status">Ver ficha para cliente</button>`;
            const newOrder = `<form data-form="new-order"><label>Vehículo<input name="vehicle" required maxlength="40" placeholder="Marca y modelo"></label><label>Placa<input name="plate" required maxlength="12" placeholder="ABC-123"></label><label>Servicio<input name="job" required maxlength="60" placeholder="Ej. cambio de aceite"></label><label>Fecha de ingreso<input name="date" type="date" required></label><label>Mano de obra (S/)<input name="labor" type="number" min="0" max="9999" step=".01" required></label><button type="submit" class="system-action full">Registrar ingreso</button></form>`;
            return `<div class="system-stats">${stat("Órdenes activas", state.orders.filter(order => order.status < 2).length)}${stat("Listos", state.orders.filter(order => order.status === 2).length)}${stat("Órdenes totales", state.orders.length)}</div><div class="system-workspace">${panel("Órdenes de servicio", `<div class="system-list">${orders}</div>`)}${panel(`Detalle de orden #${chosen.id}`, selected)}${panel("Agendar nuevo ingreso", newOrder, true)}</div>`;
        }

        function renderRestaurant() {
            const options = Array.from({ length: 8 }, (_, index) => `<option value="${index + 1}"${state.table === index + 1 ? " selected" : ""}>Mesa ${index + 1}</option>`).join("");
            const orders = state.orders.map(order => `<div class="system-row"><div><strong>Comanda #${order.id} · Mesa ${order.table}</strong><small>${safe(order.items.map(item => `${item.qty} × ${item.name}`).join(", "))}</small>${chip(order.status === 0 ? "En cocina" : order.status === 1 ? "Listo" : "Entregado", order.status === 0 ? "warn" : "")}</div>${order.status < 2 ? btn(order.status === 0 ? "Marcar listo" : "Entregar", "advance-food", order.id) : money(order.total)}</div>`).join("");
            const sold = state.products.map(item => ({ name: item.name, count: state.orders.filter(order => order.status === 2).flatMap(order => order.items).filter(entry => entry.id === item.id).reduce((sum, entry) => sum + entry.qty, 0) })).sort((a, b) => b.count - a.count);
            return `<div class="system-stats">${stat("Mesas", "8")}${stat("En cocina", state.orders.filter(order => order.status === 0).length)}${stat("Entregado", money(state.orders.filter(order => order.status === 2).reduce((sum, order) => sum + order.total, 0)))}</div>
                <div class="system-workspace">
                    ${panel("Carta del día", `<label>Buscar plato<input data-search type="search" value="${safe(search)}" placeholder="Ej. pollo"></label><div class="system-list" data-product-list>${productList()}</div>`)}
                    ${panel("Comanda", `<label>Mesa<select data-table>${options}</select></label>${cartContent("Enviar a cocina")}`)}
                    ${panel("Cola de cocina", `<div class="system-list">${orders || empty("Todavía no hay comandas. Envía una desde el menú.")}</div>`, true)}
                    ${panel("Platos más vendidos", `<div class="system-list">${sold.map(item => row(item.name, `${item.count} entregados`)).join("")}</div>`, true)}
                </div>`;
        }

        const titles = {
            ferreteria: "Inventario y mostrador",
            botica: "Lotes, vencimientos y caja",
            libreria: "Catálogo y pedidos",
            bodega: "Ventas, fiados y caja",
            taller: "Agenda y servicios",
            restaurante: "Pedidos del salón"
        };

        function render() {
            const content = kind === "bodega" ? renderBodega() : kind === "taller" ? renderWorkshop() :
                kind === "restaurante" ? renderRestaurant() : renderStore();
            root.innerHTML = `<div class="system-top"><div class="system-brand"><span>${safe(project.initials)}</span>${safe(project.name)}</div><small>GESTIÓN</small></div>
                <div class="system-body"><div class="system-heading"><h3>${titles[kind]}</h3><button type="button" data-action="reset">Reiniciar datos</button></div>
                ${content}<p class="system-message" aria-live="polite">${safe(message)}</p></div>`;
        }

        function checkout() {
            const items = cartItems();
            if (!items.length || items.some(item => item.qty > item.stock || item.days === 0)) return;
            const total = cartTotal();
            for (const item of items) state.products.find(entry => entry.id === item.id).stock -= item.qty;
            state.cart = {};
            if (kind === "restaurante") {
                state.orders.push({ id: String(state.next++), table: state.table, items, total, status: 0 });
                message = `Comanda de la mesa ${state.table} enviada a la cola de cocina.`;
            } else {
                state.totalSales += total;
                state.receipts++;
                state.lastReceipt = { title: kind === "libreria" ? "Resumen de pedido de ejemplo" : `Boleta referencial #${String(state.receipts).padStart(3, "0")}`, items, total };
                message = kind === "libreria" ? "Pedido preparado. Puedes copiar el resumen desde el botón inferior." : `Venta registrada por ${money(total)}. El stock se actualizó.`;
            }
        }

        async function copyOrder() {
            if (!state.lastReceipt) return;
            const receipt = state.lastReceipt;
            const text = [project.name, ...receipt.items.map(item => `${item.qty} × ${item.name}: ${money(item.price * item.qty)}`), `Total: ${money(receipt.total)}`, "Pedido de ejemplo"].join("\n");
            try {
                await navigator.clipboard.writeText(text);
                message = "Resumen copiado. No se envió ningún mensaje.";
            } catch {
                message = text.replace(/\n/g, " · ");
            }
            refresh();
        }

        function refresh() {
            const active = document.activeElement;
            const action = root.contains(active) ? active.dataset.action : "";
            const id = root.contains(active) ? active.dataset.id : "";
            render();
            if (kind === "libreria" && state.lastReceipt) {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "system-action full";
                button.dataset.action = "copy-order";
                button.textContent = "Copiar resumen para WhatsApp";
                root.querySelector(".system-wide").append(button);
            }
            if (action) {
                const next = [...root.querySelectorAll("[data-action]")].find(element => element.dataset.action === action && element.dataset.id === id);
                if (next && !next.disabled) next.focus({ preventScroll: true });
            }
        }

        root.addEventListener("click", event => {
            const control = event.target.closest("[data-action]");
            if (!control || control.disabled) return;
            const { action, id } = control.dataset;
            if (action === "reset") {
                state = seeds[kind]();
                search = "";
                message = "Los datos iniciales se restablecieron.";
            } else if (action === "add") {
                const item = state.products.find(entry => entry.id === id);
                if (item && available(item) > 0) {
                    state.cart[id] = (state.cart[id] || 0) + 1;
                    message = `${item.name} agregado.`;
                }
            } else if (action === "remove") {
                state.cart[id] = Math.max(0, (state.cart[id] || 0) - 1);
                message = "Cantidad actualizada.";
            } else if (action === "checkout") {
                checkout();
            } else if (action === "copy-order") {
                copyOrder();
                return;
            } else if (action === "close-register") {
                message = `Cierre referencial: ${state.receipts} ${state.receipts === 1 ? "venta registrada" : "ventas registradas"}, total ${money(state.totalSales)}.`;
            } else if (action === "remind") {
                const customer = state.customers.find(entry => entry.id === id);
                message = `Recordatorio: Hola, ${customer.name}. Tienes un saldo pendiente de ${money(customer.balance)}. No se ha enviado ningún mensaje.`;
            } else if (action === "cash-sale") {
                const item = state.products.find(entry => entry.id === id);
                if (item.stock > 0) {
                    item.stock--;
                    state.sales += item.price;
                    message = `Venta registrada: ${item.name} por ${money(item.price)}.`;
                }
            } else if (action === "select-order") {
                state.selected = id;
                message = `Orden #${id} abierta.`;
            } else if (action === "advance-order") {
                const order = state.orders.find(entry => entry.id === state.selected);
                order.status = Math.min(2, order.status + 1);
                message = `Estado de ${order.vehicle} actualizado.`;
            } else if (action === "customer-status") {
                const order = state.orders.find(entry => entry.id === state.selected);
                const total = order.labor + order.parts.reduce((sum, part) => sum + part.cost, 0);
                message = `Ficha cliente: ${order.vehicle} (${order.plate}) · ${["Diagnóstico", "En reparación", "Listo"][order.status]} · Importe: ${money(total)}.`;
            } else if (action === "advance-food") {
                const order = state.orders.find(entry => entry.id === id);
                order.status = Math.min(2, order.status + 1);
                message = order.status === 1 ? `Pedido #${id} listo para servir.` : `Pedido #${id} entregado. Se actualizó el reporte.`;
            }
            refresh();
        });

        root.addEventListener("input", event => {
            if (event.target.matches("[data-search]")) {
                search = event.target.value;
                root.querySelector("[data-product-list]").innerHTML = productList();
            }
        });

        root.addEventListener("change", event => {
            if (event.target.matches("[data-table]")) state.table = Number(event.target.value);
            if (event.target.name === "customer") state.selected = event.target.value;
        });

        root.addEventListener("submit", event => {
            const form = event.target.closest("[data-form]");
            if (!form) return;
            event.preventDefault();
            const data = new FormData(form);
            const type = form.dataset.form;
            if (type === "payment") {
                const customer = state.customers.find(entry => entry.id === data.get("customer"));
                const amount = Number(data.get("amount"));
                if (!customer || !Number.isFinite(amount) || amount <= 0 || amount > customer.balance) {
                    message = "El abono debe ser mayor que cero y no superar el saldo pendiente.";
                } else {
                    customer.balance = Math.round((customer.balance - amount) * 100) / 100;
                    state.collected = Math.round((state.collected + amount) * 100) / 100;
                    message = `Abono de ${money(amount)} registrado para ${customer.name}.`;
                }
            } else if (type === "balance") {
                const counted = Number(data.get("counted"));
                const difference = Math.round((counted - state.openingCash - state.sales - state.collected) * 100) / 100;
                message = difference === 0 ? "Caja cuadrada. El efectivo coincide con los registros." :
                    `${difference > 0 ? "Sobrante" : "Faltante"}: ${money(Math.abs(difference))} respecto al efectivo esperado.`;
            } else if (type === "part") {
                const order = state.orders.find(entry => entry.id === state.selected);
                const name = String(data.get("part")).trim();
                const cost = Number(data.get("cost"));
                if (!name || !Number.isFinite(cost) || cost <= 0) {
                    message = "Completa el nombre y costo del repuesto.";
                } else {
                    order.parts.push({ name, cost });
                    message = "Repuesto añadido a la orden.";
                }
            } else if (type === "new-order") {
                const vehicle = String(data.get("vehicle")).trim();
                const plate = String(data.get("plate")).trim();
                const job = String(data.get("job")).trim();
                const labor = Number(data.get("labor"));
                const date = String(data.get("date"));
                if (!vehicle || !plate || !job || !date || !Number.isFinite(labor) || labor < 0) {
                    message = "Completa todos los campos de ingreso.";
                } else {
                    const id = String(state.next++);
                    state.orders.push({ id, vehicle, plate, job: `${job} · ${date}`, status: 0, labor, parts: [] });
                    state.selected = id;
                    message = `Ingreso registrado en la orden #${id}.`;
                }
            }
            refresh();
        });

        refresh();
    };
})();
