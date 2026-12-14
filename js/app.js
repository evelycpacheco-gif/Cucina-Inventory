/* ==========================================================================
   CUCINA INVENTORY — lógica de la aplicación
   ========================================================================== */

/* ---------- ICONOS SVG INLINE (sin dependencias externas) ----------
   Los strokes usan currentColor cuando el icono hereda el color de texto
   del contenedor (ícono-tile, botones, etc). Cuando un icono necesita un
   color fijo (por ejemplo, el chef sobre el fondo verde de la sidebar, o
   los iconos grandes de éxito/eliminar), se referencia con var(--...) a
   la misma paleta de css/styles.css en vez de un hex suelto, para que si
   la paleta cambia, estos iconos cambien con ella. */
   const SVG = {
    chef: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--primary-foreground)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"/><line x1="6" y1="17" x2="18" y2="17"/></svg>`,
    home: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    package: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
    plus: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
    alert: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    logout: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
    menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>`,
    close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    bell: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`,
    boxes: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"/><path d="m7 16.5-4.74-2.85"/><path d="m7 16.5 5-3"/><path d="M7 16.5v5.17"/><path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"/><path d="m17 16.5 5-3"/><path d="m17 16.5-4.74-2.85"/><path d="M17 16.5v5.17"/><path d="M7.97 4.42A2 2 0 0 1 9 4.15h6a2 2 0 0 1 1.03.27l3 1.73a2 2 0 0 1 1 1.73v.35l-5 3-5-3"/><path d="M12 8v5.5"/><path d="m17 3.66-5 3-5-3"/></svg>`,
    trend: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>`,
    check: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
    checkBig: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
    search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--muted-foreground)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    back: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    refresh: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M8 16H3v5"/></svg>`,
    trash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
    trashBig: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--destructive)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
    down: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="8 12 12 16 16 12"/><line x1="12" y1="8" x2="12" y2="16"/></svg>`,
    up: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="16 12 12 8 8 12"/><line x1="12" y1="16" x2="12" y2="8"/></svg>`,
    box: `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="M3.3 7 12 12l8.7-5"/><path d="M12 22V12"/></svg>`,
};
function mountIcons() {
    const map = {
        "icon-logo": SVG.chef,
        "icon-close": SVG.close,
        "icon-home": SVG.home,
        "icon-package": SVG.package,
        "icon-plus": SVG.plus,
        "icon-alert": SVG.alert,
        "icon-logout": SVG.logout,
        "icon-menu": SVG.menu,
        "icon-bell": SVG.bell,
        "icon-boxes": SVG.package,
        "icon-trend": SVG.trend,
        "icon-check": SVG.check,
        "icon-search": SVG.search,
        "icon-back": SVG.back,
        "icon-check-big": SVG.checkBig,
        "icon-x1": SVG.close,
        "icon-down": SVG.down,
        "icon-up": SVG.up,
        "icon-trash-big": SVG.trashBig,
    };
    Object.entries(map).forEach(([id, svg]) => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = svg;
    });
}

/* ---------- DATOS MOCK ---------- */
let inventory = [
    {
        id: 1,
        nombre: "Harina 00",
        categoria: "Pastas y granos",
        cantidad: 42,
        unidad: "kg",
        stockMinimo: 15,
        proveedor: "Molino Toscana",
        actualizado: "2026-09-18",
    },
    {
        id: 2,
        nombre: "Tomate San Marzano",
        categoria: "Verduras",
        cantidad: 8,
        unidad: "kg",
        stockMinimo: 12,
        proveedor: "Huerta Campania",
        actualizado: "2026-09-19",
    },
    {
        id: 3,
        nombre: "Mozzarella di Bufala",
        categoria: "Quesos",
        cantidad: 3,
        unidad: "kg",
        stockMinimo: 6,
        proveedor: "Latticini Napoli",
        actualizado: "2026-09-20",
    },
    {
        id: 4,
        nombre: "Aceite de oliva extra virgen",
        categoria: "Aceites y vinagres",
        cantidad: 25,
        unidad: "l",
        stockMinimo: 10,
        proveedor: "Frantoio Puglia",
        actualizado: "2026-09-15",
    },
    {
        id: 5,
        nombre: "Panceta",
        categoria: "Embutidos",
        cantidad: 5,
        unidad: "kg",
        stockMinimo: 5,
        proveedor: "Salumeria Emilia",
        actualizado: "2026-09-17",
    },
    {
        id: 6,
        nombre: "Albahaca fresca",
        categoria: "Verduras",
        cantidad: 1.2,
        unidad: "kg",
        stockMinimo: 2,
        proveedor: "Huerta Campania",
        actualizado: "2026-09-20",
    },
    {
        id: 7,
        nombre: "Parmigiano Reggiano",
        categoria: "Quesos",
        cantidad: 9,
        unidad: "kg",
        stockMinimo: 4,
        proveedor: "Latticini Napoli",
        actualizado: "2026-09-14",
    },
    {
        id: 8,
        nombre: "Vino tinto Chianti",
        categoria: "Bebidas",
        cantidad: 18,
        unidad: "unidades",
        stockMinimo: 12,
        proveedor: "Cantina Firenze",
        actualizado: "2026-09-12",
    },
    {
        id: 9,
        nombre: "Arroz Carnaroli",
        categoria: "Pastas y granos",
        cantidad: 20,
        unidad: "kg",
        stockMinimo: 8,
        proveedor: "Molino Toscana",
        actualizado: "2026-09-16",
    },
    {
        id: 10,
        nombre: "Garbanzos secos",
        categoria: "Legumbres",
        cantidad: 4,
        unidad: "kg",
        stockMinimo: 5,
        proveedor: "Distribuidora Sur",
        actualizado: "2026-09-11",
    },
    {
        id: 11,
        nombre: "Orégano seco",
        categoria: "Especias y condimentos",
        cantidad: 0.6,
        unidad: "kg",
        stockMinimo: 1,
        proveedor: "Especias del Mediterráneo",
        actualizado: "2026-09-19",
    },
    {
        id: 12,
        nombre: "Pan ciabatta",
        categoria: "Panadería",
        cantidad: 14,
        unidad: "unidades",
        stockMinimo: 10,
        proveedor: "Panadería Roma",
        actualizado: "2026-09-20",
    },
    {
        id: 13,
        nombre: "Camarones frescos",
        categoria: "Pescados y mariscos",
        cantidad: 2,
        unidad: "kg",
        stockMinimo: 4,
        proveedor: "Pescadería Adriática",
        actualizado: "2026-09-20",
    },
    {
        id: 14,
        nombre: "Carne molida de res",
        categoria: "Carnes",
        cantidad: 11,
        unidad: "kg",
        stockMinimo: 6,
        proveedor: "Carnicería Piamonte",
        actualizado: "2026-09-18",
    },
    {
        id: 15,
        nombre: "Leche entera",
        categoria: "Lácteos",
        cantidad: 30,
        unidad: "l",
        stockMinimo: 15,
        proveedor: "Latticini Napoli",
        actualizado: "2026-09-19",
    },
    {
        id: 16,
        nombre: "Vinagre balsámico",
        categoria: "Aceites y vinagres",
        cantidad: 6,
        unidad: "l",
        stockMinimo: 3,
        proveedor: "Frantoio Puglia",
        actualizado: "2026-09-10",
    },
];
let nextId = 17;
const CATEGORIES = [
    "Lácteos",
    "Carnes",
    "Pescados y mariscos",
    "Verduras",
    "Pastas y granos",
    "Legumbres",
    "Especias y condimentos",
    "Aceites y vinagres",
    "Panadería",
    "Bebidas",
    "Quesos",
    "Embutidos",
];

/* ---------- ESTADO GLOBAL ---------- */
let currentRole = "encargado";
let currentDetailId = null;
let updateModalItemId = null;
let updateModalMovement = null;
let deleteModalItemId = null;

/* ---------- solo 2 estados: disponible / bajo ---------- */
function getStatus(item) {
    return item.cantidad <= item.stockMinimo ? "bajo" : "ok";
}
const STATUS_META = {
    ok: { label: "Disponible", cls: "status-disponible" },
    bajo: { label: "Bajo stock", cls: "status-bajo" },
};
function fmtQty(item) {
    return `${item.cantidad % 1 === 0 ? item.cantidad : item.cantidad.toFixed(1)}${item.unidad === "unidades" ? " " + item.unidad : item.unidad}`;
}
function fmtDate(d) {
    const diff = Math.round(
        (new Date() - new Date(d + "T00:00:00")) / 86400000,
    );
    if (diff <= 0) return "Hoy";
    if (diff === 1) return "Hace 1 día";
    return `Hace ${diff} días`;
}
function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    t.classList.add("flex");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
        t.classList.add("hidden");
        t.classList.remove("flex");
    }, 2600);
}

/* ---------- NAVEGACIÓN ---------- */
const TITLES = {
    dashboard: "Inicio",
    inventario: "Inventario",
    detalle: "Detalle del insumo",
    registrar: "Registrar insumo",
    alertas: "Alertas de stock",
};

function navigate(view) {
    document
        .querySelectorAll("[data-view]")
        .forEach((el) => el.classList.remove("view-active"));
    document
        .querySelector(`[data-view="${view}"]`)
        .classList.add("view-active");
    document
        .querySelectorAll(".nav-link[data-nav]")
        .forEach((el) => {
            const isCurrent = el.dataset.nav === view;
            el.classList.toggle("active", isCurrent);
            el.setAttribute("aria-current", isCurrent ? "page" : "false");
        });
    document.getElementById("topbar-title").textContent = TITLES[view];
    document.getElementById("notif-panel").classList.add("hidden");
    closeSidebar();
    if (view === "dashboard") renderDashboard();
    if (view === "inventario") renderInventoryGrid();
    if (view === "alertas") renderAlerts();
    document.getElementById("content").scrollTo(0, 0);
}
document
    .querySelectorAll("[data-nav]")
    .forEach((btn) =>
        btn.addEventListener("click", () => navigate(btn.dataset.nav)),
    );

/* ---------- SIDEBAR MOBILE ---------- */
function openSidebar() {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebar-backdrop").classList.add("open");
}
function closeSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-backdrop").classList.remove("open");
}
document.getElementById("hamburger-btn").addEventListener("click", openSidebar);
document
    .getElementById("sidebar-close")
    .addEventListener("click", closeSidebar);
document
    .getElementById("sidebar-backdrop")
    .addEventListener("click", closeSidebar);
document
    .getElementById("logout-btn")
    .addEventListener("click", () => {
        loginScreen.classList.remove("hidden");
    });

/* ---------- ROLES ---------- */
function setRole(role) {
    currentRole = role;
    const isEncargado = role === "encargado";
    const eBtn = document.getElementById("role-encargado-btn");
    const cBtn = document.getElementById("role-cocinero-btn");
    eBtn.classList.toggle("bg-primary", isEncargado);
    eBtn.classList.toggle("text-primary-foreground", isEncargado);
    eBtn.classList.toggle("bg-transparent", !isEncargado);
    cBtn.classList.toggle("bg-primary", !isEncargado);
    cBtn.classList.toggle("text-primary-foreground", !isEncargado);
    cBtn.classList.toggle("bg-transparent", isEncargado);

    document.getElementById("user-name").textContent = isEncargado
        ? "Evelyc Pacheco"
        : "Marco Esposito";
    document.getElementById("user-role").textContent = isEncargado
        ? "Jefa de inventario"
        : "Cocinero";
    document.getElementById("greet-name").textContent = isEncargado
        ? "Evelyc"
        : "Marco";

    document.getElementById("user-avatar").src =
        `https://api.dicebear.com/7.x/avataaars/svg?seed=${isEncargado ? "Evelyc" : "Marco"}&backgroundColor=c8e6c9`;

    document
        .querySelectorAll('[data-role-gate="encargado"]')
        .forEach((el) => el.classList.toggle("hidden", !isEncargado));

    if (
        !isEncargado &&
        document
            .querySelector('[data-view="registrar"]')
            .classList.contains("view-active")
    )
        navigate("inventario");

    renderDashboard();
    renderInventoryGrid();
    renderAlerts();
    if (currentDetailId) renderDetail(currentDetailId);
}
document
    .getElementById("role-encargado-btn")
    .addEventListener("click", () => setRole("encargado"));
document
    .getElementById("role-cocinero-btn")
    .addEventListener("click", () => setRole("cocinero"));

/* ---------- LOGIN ---------- */
const USERS = {
    evelyc: { pass: "1234", role: "encargado" },
    marco: { pass: "1234", role: "cocinero" },
};
const loginScreen = document.getElementById("login-screen");

document.getElementById("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const user = document
        .getElementById("login-user")
        .value.trim()
        .toLowerCase();
    const pass = document.getElementById("login-pass").value;
    const err = document.getElementById("login-error");
    const found = USERS[user];

    if (!found || found.pass !== pass) {
        err.textContent =
            "Usuario o contraseña incorrectos. Inténtalo de nuevo.";
        err.classList.remove("hidden");
        return;
    }

    err.classList.add("hidden");
    e.target.reset();
    loginScreen.classList.add("hidden");
    setRole(found.role);
    navigate("dashboard");
});

/* ---------- NOTIFICACIONES ---------- */
document.getElementById("notif-btn").addEventListener("click", () => {
    document.getElementById("notif-panel").classList.toggle("hidden");
});
function renderNotifications() {
    const low = inventory.filter((i) => getStatus(i) === "bajo");
    const dot = document.getElementById("notif-dot");
    dot.textContent = low.length;
    dot.classList.toggle("hidden", low.length === 0);
    dot.classList.toggle("flex", low.length > 0);
    const badge = document.getElementById("alert-badge");
    badge.textContent = low.length;
    badge.classList.toggle("hidden", low.length === 0);

    const list = document.getElementById("notif-list");
    if (!low.length) {
        list.innerHTML = `<p class="px-4 py-6 text-center text-sm text-muted-foreground">No hay alertas por ahora.</p>`;
        return;
    }
    list.innerHTML = low
        .map(
            (i) => `
      <div class="px-4 py-3 flex gap-3 border-t border-border">
        <div class="icon-tile w-8 h-8 bg-destructive-bg text-destructive shrink-0">${SVG.alert}</div>
        <div class="text-sm min-w-0 flex-1">
          <p class="m-0 font-semibold">${i.nombre}</p>
          <p class="m-0 text-xs text-muted-foreground">${fmtQty(i)} disponible · mínimo ${i.stockMinimo}${i.unidad === "unidades" ? " " + i.unidad : i.unidad}</p>
        </div>
      </div>`,
        )
        .join("");
}

/* ---------- DASHBOARD ---------- */
function renderDashboard() {
    document.getElementById("metric-total").textContent = inventory.length;
    document.getElementById("metric-low").textContent = inventory.filter(
        (i) => getStatus(i) === "bajo",
    ).length;
    document.getElementById("metric-ok").textContent = inventory.filter(
        (i) => getStatus(i) === "ok",
    ).length;

    const recent = [...inventory]
        .sort((a, b) => b.actualizado.localeCompare(a.actualizado))
        .slice(0, 6);
    document.getElementById("recent-table-body").innerHTML = recent
        .map((i) => {
            const meta = STATUS_META[getStatus(i)];
            return `<tr class="border-t border-border cursor-pointer hover:bg-muted" role="button" tabindex="0" aria-label="Ver detalle de ${i.nombre}" onclick="openDetail(${i.id})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openDetail(${i.id})}">
        <td class="px-5 py-3 font-semibold">${i.nombre}</td>
        <td class="px-5 py-3 text-muted-foreground">${i.categoria}</td>
        <td class="px-5 py-3">${fmtQty(i)}</td>
        <td class="px-5 py-3"><span class="status-chip ${meta.cls}">${meta.label}</span></td>
      </tr>`;
        })
        .join("");
    renderNotifications();
}

/* ---------- INVENTARIO ---------- */
function populateCategorySelects() {
    const filterSel = document.getElementById("category-filter");
    const formSel = document.querySelector('select[name="categoria"]');
    CATEGORIES.forEach((c) => {
        filterSel.insertAdjacentHTML(
            "beforeend",
            `<option value="${c}">${c}</option>`,
        );
        formSel.insertAdjacentHTML(
            "beforeend",
            `<option value="${c}">${c}</option>`,
        );
    });
}
function itemCardHTML(item) {
    const meta = STATUS_META[getStatus(item)];
    return `<div class="card-hover bg-card border border-border rounded-2xl p-4 flex gap-3.5 shadow-sm cursor-pointer overflow-hidden" role="button" tabindex="0" aria-label="Ver detalle de ${item.nombre}" onclick="openDetail(${item.id})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openDetail(${item.id})}">
      <div class="icon-tile w-14 h-14 shrink-0">${SVG.box}</div>
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-start gap-x-2 gap-y-1 mb-0.5">
          <h4 class="text-sm font-bold m-0 min-w-0 flex-auto">${item.nombre}</h4>
          <span class="status-chip shrink-0 ${meta.cls}">${meta.label}</span>
        </div>
        <p class="text-xs text-muted-foreground m-0 mb-1.5">${item.categoria}</p>
        <p class="text-sm font-semibold m-0">${fmtQty(item)}</p>
      </div>
    </div>`;
}
function renderInventoryGrid() {
    const q = document
        .getElementById("search-input")
        .value.trim()
        .toLowerCase();
    const cat = document.getElementById("category-filter").value;
    const filtered = inventory.filter(
        (i) =>
            i.nombre.toLowerCase().includes(q) &&
            (cat === "" || i.categoria === cat),
    );
    document.getElementById("inventory-grid").innerHTML = filtered
        .map(itemCardHTML)
        .join("");
    document
        .getElementById("inventory-empty")
        .classList.toggle("hidden", filtered.length > 0);
}
document
    .getElementById("search-input")
    .addEventListener("input", renderInventoryGrid);
document
    .getElementById("category-filter")
    .addEventListener("change", renderInventoryGrid);

/* ---------- DETALLE ---------- */
function openDetail(id) {
    currentDetailId = id;
    renderDetail(id);
    navigate("detalle");
}
function renderDetail(id) {
    const item = inventory.find((i) => i.id === id);
    const container = document.getElementById("detalle-content");
    if (!item) {
        container.innerHTML = `<p class="text-muted-foreground">Este insumo ya no existe.</p>`;
        return;
    }
    const meta = STATUS_META[getStatus(item)];
    const pct = Math.min(
        100,
        Math.round((item.cantidad / (item.stockMinimo * 2)) * 100),
    );
    const barColorClass =
        getStatus(item) === "bajo" ? "bg-destructive" : "bg-primary";
    const unidadTxt =
        item.unidad === "unidades" ? " " + item.unidad : item.unidad;

    container.innerHTML = `
      <div class="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        <div class="p-5 flex gap-4 items-center border-b border-border">
          <div class="icon-tile w-16 h-16">${SVG.box}</div>
          <div>
            <h2 class="text-lg font-extrabold m-0 mb-1">${item.nombre}</h2>
            <span class="status-chip ${meta.cls}">${meta.label}</span>
          </div>
        </div>
  
        <div class="p-5">
          <div class="grid grid-cols-2 gap-4 mb-5 text-sm">
            <div><p class="m-0 mb-0.5 text-xs text-muted-foreground">Categoría</p><p class="m-0 font-bold">${item.categoria}</p></div>
            <div><p class="m-0 mb-0.5 text-xs text-muted-foreground">Cantidad disponible</p><p class="m-0 font-bold">${fmtQty(item)}</p></div>
            <div><p class="m-0 mb-0.5 text-xs text-muted-foreground">Stock mínimo</p><p class="m-0 font-bold">${item.stockMinimo}${unidadTxt}</p></div>
            <div><p class="m-0 mb-0.5 text-xs text-muted-foreground">Proveedor</p><p class="m-0 font-bold">${item.proveedor}</p></div>
            <div class="col-span-2"><p class="m-0 mb-0.5 text-xs text-muted-foreground">Última actualización</p><p class="m-0 font-bold">${fmtDate(item.actualizado)}</p></div>
          </div>
  
          <div class="mb-5">
            <div class="flex justify-between text-xs text-muted-foreground mb-1.5">
              <span>${fmtQty(item)} disponibles de ${item.stockMinimo}${unidadTxt} mínimo</span>
              <span>Umbral: ${item.stockMinimo}${unidadTxt}</span>
            </div>
            <div class="prog-track"><div class="prog-bar ${barColorClass}" style="width:${pct}%;"></div></div>
          </div>
  
          <div class="flex gap-3 flex-wrap">
            <button onclick="openUpdateModal(${item.id})" class="flex-1 min-w-40 bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-sm py-2.5 rounded-lg border-0 cursor-pointer flex items-center justify-center gap-2">${SVG.refresh} Actualizar cantidad</button>
            <button data-role-gate="encargado" onclick="openDeleteModal(${item.id})" class="bg-destructive-bg text-destructive font-bold text-sm px-5 py-2.5 rounded-lg border-0 cursor-pointer flex items-center justify-center gap-2">${SVG.trash} Eliminar</button>
          </div>
        </div>
      </div>`;
    document
        .querySelectorAll('[data-role-gate="encargado"]')
        .forEach((el) =>
            el.classList.toggle("hidden", currentRole !== "encargado"),
        );
}

/* ---------- ALERTAS ---------- */
function renderAlerts() {
    const alerts = inventory
        .filter((i) => getStatus(i) === "bajo")
        .sort(
            (a, b) => a.cantidad / a.stockMinimo - b.cantidad / b.stockMinimo,
        );
    document.getElementById("alerts-grid").innerHTML = alerts
        .map((item) => {
            const meta = STATUS_META[getStatus(item)];
            const unidadTxt =
                item.unidad === "unidades" ? " " + item.unidad : item.unidad;
            return `<div class="bg-card border border-border border-l-4 border-l-destructive rounded-2xl p-4 shadow-sm overflow-hidden">
        <div class="flex flex-wrap items-start gap-x-2 gap-y-1 mb-1.5">
          <h4 class="text-sm font-bold m-0 min-w-0 flex-auto">${item.nombre}</h4>
          <span class="status-chip shrink-0 ${meta.cls}">${meta.label}</span>
        </div>
        <p class="text-xs text-muted-foreground m-0 mb-3">${item.categoria} · ${item.proveedor}</p>
        <p class="text-sm font-bold m-0 mb-3.5">${fmtQty(item)} <span class="font-normal text-muted-foreground text-xs">/ mínimo ${item.stockMinimo}${unidadTxt}</span></p>
        <div class="flex gap-2">
          <button onclick="openUpdateModal(${item.id})" class="flex-1 bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-xs py-2.5 rounded-lg border-0 cursor-pointer">Reabastecer</button>
          <button data-role-gate="encargado" onclick="openDeleteModal(${item.id})" class="bg-destructive-bg text-destructive px-3 py-2.5 rounded-lg border-0 cursor-pointer flex items-center justify-center">${SVG.trash}</button>
        </div>
      </div>`;
        })
        .join("");
    document
        .getElementById("alerts-empty")
        .classList.toggle("hidden", alerts.length > 0);
    document
        .querySelectorAll('[data-role-gate="encargado"]')
        .forEach((el) =>
            el.classList.toggle("hidden", currentRole !== "encargado"),
        );
}

/* ---------- MODALES ---------- */
function openModal(id) {
    document.getElementById(id).classList.add("open");
}
function closeModal(id) {
    document.getElementById(id).classList.remove("open");
}

function openUpdateModal(itemId) {
    const item = inventory.find((i) => i.id === itemId);
    updateModalItemId = itemId;
    document.getElementById("update-item-name").textContent = item.nombre;
    document.getElementById("update-current-qty").textContent = fmtQty(item);
    document.getElementById("update-qty-input").value = "";
    document.getElementById("update-qty-err").classList.add("hidden");
    const entradaBtn = document.getElementById("btn-entrada");
    entradaBtn.classList.toggle("hidden", currentRole === "cocinero");
    entradaBtn.classList.toggle("flex", currentRole !== "cocinero");
    setMovement(currentRole === "cocinero" ? "salida" : null);
    openModal("modal-update");
}
function setMovement(type) {
    updateModalMovement = type;
    const e = document.getElementById("btn-entrada"),
        s = document.getElementById("btn-salida");
    e.classList.remove("selected-entrada");
    s.classList.remove("selected-salida");
    if (type === "entrada") e.classList.add("selected-entrada");
    if (type === "salida") s.classList.add("selected-salida");
}
function confirmUpdate() {
    const item = inventory.find((i) => i.id === updateModalItemId);
    const qtyInput = document.getElementById("update-qty-input");
    const err = document.getElementById("update-qty-err");
    const qty = parseFloat(qtyInput.value);

    if (!updateModalMovement) {
        showToast("Elige Entrada o Salida.");
        return;
    }
    if (isNaN(qty) || qty <= 0) {
        err.textContent = "Ingresa una cantidad válida mayor a 0.";
        err.classList.remove("hidden");
        return;
    }
    if (updateModalMovement === "salida" && qty > item.cantidad) {
        err.textContent = `No hay suficiente stock (disponible: ${fmtQty(item)}).`;
        err.classList.remove("hidden");
        return;
    }
    err.classList.add("hidden");

    item.cantidad =
        updateModalMovement === "entrada"
            ? +(item.cantidad + qty).toFixed(2)
            : +(item.cantidad - qty).toFixed(2);
    item.actualizado = new Date().toISOString().slice(0, 10);

    closeModal("modal-update");
    showToast(
        `${updateModalMovement === "entrada" ? "Entrada" : "Salida"} registrada: ${item.nombre}`,
    );
    renderInventoryGrid();
    renderDashboard();
    renderAlerts();
    if (currentDetailId === item.id) renderDetail(item.id);
}
function openDeleteModal(itemId) {
    deleteModalItemId = itemId;
    document.getElementById("delete-item-name").textContent = inventory.find(
        (i) => i.id === itemId,
    ).nombre;
    openModal("modal-delete");
}
function confirmDelete() {
    inventory = inventory.filter((i) => i.id !== deleteModalItemId);
    closeModal("modal-delete");
    showToast("Insumo eliminado del inventario.");
    renderInventoryGrid();
    renderDashboard();
    renderAlerts();
    if (currentDetailId === deleteModalItemId) {
        currentDetailId = null;
        navigate("inventario");
    }
}

/* ---------- FORMULARIO REGISTRAR ---------- */
const registerForm = document.getElementById("register-form");
registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(registerForm);
    const nombre = fd.get("nombre").trim();
    const categoria = fd.get("categoria");
    const unidad = fd.get("unidad");
    const cantidad = parseFloat(fd.get("cantidad"));
    const stockMinimo = parseFloat(fd.get("stockMinimo"));
    const proveedor = fd.get("proveedor").trim();

    registerForm
        .querySelectorAll(".field-error")
        .forEach((el) => el.classList.add("hidden"));
    const feedback = document.getElementById("form-feedback");
    feedback.classList.add("hidden");

    let valid = true;
    const setErr = (name, msg) => {
        valid = false;
        const err = registerForm
            .querySelector(`[name="${name}"]`)
            .parentElement.querySelector(".field-error");
        err.textContent = msg;
        err.classList.remove("hidden");
    };

    if (!nombre) setErr("nombre", "El nombre es obligatorio.");
    if (!categoria) setErr("categoria", "Selecciona una categoría.");
    if (!unidad) setErr("unidad", "Selecciona una unidad de medida.");
    if (isNaN(cantidad) || cantidad < 0)
        setErr("cantidad", "Ingresa una cantidad válida.");
    if (isNaN(stockMinimo) || stockMinimo < 0)
        setErr("stockMinimo", "Ingresa un stock mínimo válido.");
    if (!proveedor) setErr("proveedor", "El proveedor es obligatorio.");
    if (
        nombre &&
        inventory.some((i) => i.nombre.toLowerCase() === nombre.toLowerCase())
    )
        setErr("nombre", "Ya existe un insumo registrado con ese nombre.");

    if (!valid) {
        feedback.textContent = "Revisa los campos marcados antes de continuar.";
        feedback.classList.remove("bg-secondary", "text-secondary-foreground");
        feedback.classList.add("bg-destructive-bg", "text-destructive");
        feedback.classList.remove("hidden");
        return;
    }

    inventory.push({
        id: nextId++,
        nombre,
        categoria,
        cantidad,
        unidad,
        stockMinimo,
        proveedor,
        actualizado: new Date().toISOString().slice(0, 10),
    });

    feedback.textContent = `"${nombre}" fue registrado correctamente.`;
    feedback.classList.remove("bg-destructive-bg", "text-destructive");
    feedback.classList.add("bg-secondary", "text-secondary-foreground");
    feedback.classList.remove("hidden");
    registerForm.reset();
    renderDashboard();
    renderInventoryGrid();
    renderAlerts();
    showToast("Insumo registrado con éxito.");
});

/* ---------- INIT ---------- */
mountIcons();
populateCategorySelects();
setRole("encargado");
navigate("dashboard");

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeModal("modal-update");
        closeModal("modal-delete");
    }
});