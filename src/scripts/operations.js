(() => {
    const safe = value => String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);

    const currency = value => new Intl.NumberFormat("es-PE", {
        style: "currency",
        currency: "PEN"
    }).format(value);

    const normalize = value => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

    window.createOperations = (project, mount) => {
        const config = project.operation;
        let records = [];
        let query = "";
        let filter = "all";
        let counter = 0;
        let notice = "Selecciona un registro para avanzar su estado.";

        const root = document.createElement("div");
        root.className = "system-shell operations-shell";
        window.BRANDS.mountIdentity(root, project);
        mount.replaceChildren(root);

        function reset() {
            records = config.rows.map(([title, detail, amount, status], index) => ({
                id: String(index + 1),
                title,
                detail,
                amount,
                status
            }));
            counter = records.length + 1;
            query = "";
            filter = "all";
        }

        const statusCount = status => records.filter(record => record.status === status).length;
        const totalAmount = () => records.reduce((total, record) => total + record.amount, 0);
        const completedAmount = () => records.filter(record => record.status === 2).reduce((total, record) => total + record.amount, 0);

        function report() {
            return config.statuses.map((status, index) => {
                const amount = statusCount(index);
                const width = records.length ? Math.round(amount / records.length * 100) : 0;
                return `<div class="operation-progress"><div><span>${safe(status)}</span><b>${amount}</b></div><div class="operation-progress-track"><span style="width:${width}%"></span></div></div>`;
            }).join("");
        }

        function list() {
            const items = records.filter(record => (filter === "all" || Number(filter) === record.status) &&
                normalize(record.title + " " + record.detail).includes(normalize(query)));
            const item = record => `<div class="operation-row" data-status="${record.status}">
                <div><b>${safe(record.title)}</b><small>${safe(record.detail)}</small></div>
                <strong>${currency(record.amount)}</strong>
                <span class="system-chip ${record.status === 0 ? "warn" : record.status === 1 ? "neutral" : ""}">${safe(config.statuses[record.status])}</span>
                <button type="button" class="system-action" data-operation-action="advance" data-id="${record.id}"${record.status === 2 ? " disabled" : ""}>${record.status === 2 ? "Completado" : safe(config.statuses[record.status + 1]) + " →"}</button>
            </div>`;
            if (!items.length) return '<p class="system-empty">No se encontraron registros.</p>';
            if (project.brand.layout === "board") {
                return `<div class="workflow-board">${config.statuses.map((status, index) => {
                    const group = items.filter(record => record.status === index);
                    return `<section class="workflow-lane"><h5><i></i>${safe(status)}<b>${group.length}</b></h5>${group.map(item).join("") || '<p class="system-empty">Sin registros</p>'}</section>`;
                }).join("")}</div>`;
            }
            if (project.brand.layout === "schedule") {
                return `<div class="schedule-list">${items.map((record, index) => `<div class="schedule-slot"><span class="schedule-time">${safe(record.detail.match(/\b\d{2}:\d{2}\b/)?.[0] || (String(9 + index).padStart(2, "0") + ":00"))}</span>${item(record)}</div>`).join("")}</div>`;
            }
            if (project.brand.layout === "route") {
                return `<div class="route-list">${items.map((record, index) => `<div class="route-stop"><span>${String(index + 1).padStart(2, "0")}</span>${item(record)}</div>`).join("")}</div>`;
            }
            return items.map(item).join("");
        }

        function render() {
            root.innerHTML = `${window.BRANDS.brandHeader(project)}
                <div class="system-body">
                    <div class="system-heading"><h3>${safe(config.title)}</h3><button type="button" data-operation-action="reset" aria-label="Restablecer datos">↻ Restablecer</button></div>
                    <div class="system-stats">
                        <div class="system-stat"><span>${safe(config.unit)}</span><strong>${records.length}</strong></div>
                        <div class="system-stat"><span>${safe(config.statuses[2])}</span><strong>${statusCount(2)}</strong></div>
                        <div class="system-stat"><span>Importe registrado</span><strong>${currency(totalAmount())}</strong></div>
                    </div>
                    <div class="operations-grid">
                        <section class="system-panel operations-list">
                            <div class="operation-heading"><h4>${safe(config.unit)} del día</h4><span>${safe(project.area)}</span></div>
                            <div class="operation-filters">
                                <label>Buscar<input type="search" data-operation-search value="${safe(query)}" placeholder="Nombre o código"></label>
                                <label>Estado<select data-operation-filter><option value="all">Todos</option>${config.statuses.map((status, index) => `<option value="${index}"${String(index) === filter ? " selected" : ""}>${safe(status)}</option>`).join("")}</select></label>
                            </div>
                            <div class="operation-table" data-operation-list>${list()}</div>
                        </section>
                        <aside class="system-panel operations-summary">
                            <h4>Seguimiento</h4>
                            ${report()}
                            <div class="system-summary"><span>Importe finalizado</span><strong>${currency(completedAmount())}</strong></div>
                            <h4 class="operation-new-title">Registrar ${safe(config.record.toLowerCase())}</h4>
                            <form data-operation-form>
                                <label>Nombre<input name="title" required maxlength="50" placeholder="${safe(config.record)}"></label>
                                <label>${safe(config.detailLabel)}<input name="detail" maxlength="60" required placeholder="Código o referencia"></label>
                                <label>${safe(config.amountLabel)}<input type="number" name="amount" min="0" max="100000" step="0.01" required placeholder="0.00"></label>
                                <button class="system-action full" type="submit">Guardar registro</button>
                            </form>
                        </aside>
                    </div>
                    <p class="system-message" aria-live="polite">${safe(notice)}</p>
                </div>`;
        }

        root.addEventListener("input", event => {
            if (!event.target.matches("[data-operation-search]")) return;
            query = event.target.value;
            root.querySelector("[data-operation-list]").innerHTML = list();
        });

        root.addEventListener("change", event => {
            if (!event.target.matches("[data-operation-filter]")) return;
            filter = event.target.value;
            root.querySelector("[data-operation-list]").innerHTML = list();
        });

        root.addEventListener("click", event => {
            const control = event.target.closest("[data-operation-action]");
            if (!control || control.disabled) return;
            if (control.dataset.operationAction === "reset") {
                reset();
                notice = "Los datos de ejemplo se restablecieron.";
            } else {
                const record = records.find(item => item.id === control.dataset.id);
                if (!record || record.status === 2) return;
                record.status++;
                notice = `${record.title}: ${config.statuses[record.status]}.`;
            }
            render();
        });

        root.addEventListener("submit", event => {
            if (!event.target.matches("[data-operation-form]")) return;
            event.preventDefault();
            const form = new FormData(event.target);
            const title = String(form.get("title")).trim();
            const detail = String(form.get("detail")).trim();
            const amount = Number(form.get("amount"));
            if (!title || !detail || !Number.isFinite(amount) || amount < 0) {
                notice = "Completa correctamente los campos.";
            } else {
                records.unshift({ id: String(counter++), title, detail, amount, status: 0 });
                query = "";
                filter = "all";
                notice = `${config.record} registrada: ${title}.`;
            }
            render();
        });

        reset();
        render();
    };
})();
