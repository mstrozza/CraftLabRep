const iconPaths = {
  dashboard: '<path d="M4 13h6V4H4v9Z"/><path d="M14 20h6V4h-6v16Z"/><path d="M4 20h6v-3H4v3Z"/>',
  categories: '<path d="M12 3 4 7l8 4 8-4-8-4Z"/><path d="M4 12l8 4 8-4"/><path d="M4 17l8 4 8-4"/>',
  compare: '<path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 16V9"/><path d="M13 16V6"/><path d="M18 16v-4"/>',
  quotas: '<path d="M3 10h18"/><path d="M5 6h14"/><path d="M6 10v8"/><path d="M18 10v8"/><path d="M9 14h6"/><path d="M9 18h6"/>',
  report: '<path d="M7 3h7l4 4v14H7V3Z"/><path d="M14 3v5h5"/><path d="M10 13h6"/><path d="M10 17h6"/><path d="M10 9h2"/>',
  document: '<path d="M7 3h8l4 4v14H7V3Z"/><path d="M15 3v5h5"/><path d="M10 12h6"/><path d="M10 16h6"/><path d="M10 8h2"/>',
  data: '<path d="M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3Z"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  euro: '<path d="M15 5.2A7 7 0 0 0 5.6 14.6 7 7 0 0 0 15 18.8"/><path d="M4 10h10"/><path d="M4 14h9"/>',
  wallet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18a2 2 0 0 1 2 2v2"/><path d="M4 7.5v10A2.5 2.5 0 0 0 6.5 20H20V9H6.5A2.5 2.5 0 0 1 4 6.5"/><path d="M16 14h.01"/>',
  card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/><path d="M15 14h2"/>',
  paid: '<path d="M20 6 9 17l-5-5"/>',
  pending: '<path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="9"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 6H5a3 3 0 0 0 3 5"/><path d="M16 6h3a3 3 0 0 1-3 5"/><path d="M12 13v5"/><path d="M9 20h6"/>',
  list: '<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/>',
  upload: '<path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 20h16"/>',
  spark: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
  close: '<path d="M18 6 6 18"/><path d="M6 6l12 12"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4 11.5-11.5Z"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v5"/><path d="M14 11v5"/>',
  copy: '<path d="M8 8h10v12H8z"/><path d="M6 16H4V4h12v2"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
  preview: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  refresh: '<path d="M21 12a9 9 0 0 1-15.5 6.2"/><path d="M3 12A9 9 0 0 1 18.5 5.8"/><path d="M18 2v4h4"/><path d="M6 22v-4H2"/>',
  save: '<path d="M5 3h12l2 2v16H5V3Z"/><path d="M8 3v6h8"/><path d="M8 17h8"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  elevator: '<path d="M6 3h12v18H6V3Z"/><path d="M9 8h6"/><path d="M9 12h6"/><path d="m10 17 2-2 2 2"/>',
  broom: '<path d="M15 4 9.5 15.5"/><path d="M8.5 14.5 14.5 17.5"/><path d="M6 17.5c1.7-2.2 3.5-2.8 5.8-1.6l3.1 1.6-2 3.5H5.4c-1.2 0-1.8-1.4-1-2.3L6 17.5Z"/><path d="M13 8.2 16.2 10"/>',
  bulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M8 14a6 6 0 1 1 8 0c-.8.6-1 1.4-1 2H9c0-.6-.2-1.4-1-2Z"/>',
  drop: '<path d="M12 2s7 8 7 13a7 7 0 0 1-14 0c0-5 7-13 7-13Z"/>',
  shield: '<path d="M12 3 20 6v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6l8-3Z"/>',
  folder: '<path d="M3 7h7l2 2h9v10H3V7Z"/>',
  leaf: '<path d="M5 20c8 0 14-6 14-14V4h-2C9 4 5 8 5 16v4Z"/><path d="M5 20 19 6"/>',
  tree: '<path d="M12 3 6 12h4l-3 5h4v4h2v-4h4l-3-5h4L12 3Z"/>',
  wave: '<path d="M3 16c3 2 6 2 9 0s6-2 9 0"/><path d="M3 10c3 2 6 2 9 0s6-2 9 0"/>',
  pool: '<path d="M7 14V5a3 3 0 0 1 6 0"/><path d="M17 14V5a3 3 0 0 1 4 0"/><path d="M3 18c3 2 6 2 9 0s6-2 9 0"/><path d="M3 22c3 2 6 2 9 0s6-2 9 0"/>',
  garage: '<path d="M4 20V9l8-5 8 5v11"/><path d="M7 20v-7h10v7"/><path d="M9 16h6"/><path d="M9 13h6"/>',
  common: '<path d="M4 20V8l5-3 5 3v12"/><path d="M14 20V9l3-2 3 2v11"/><path d="M7 11h2"/><path d="M7 15h2"/><path d="M16 12h2"/><path d="M16 16h2"/>',
  door: '<path d="M7 21V5a2 2 0 0 1 2-2h8v18"/><path d="M7 21h12"/><path d="M14 12h.01"/>',
  pressure: '<path d="M6 13a6 6 0 1 1 12 0"/><path d="M8 13h8"/><path d="M12 13l3-4"/><path d="M9 21h6"/><path d="M10 17h4v4h-4z"/><path d="M7.5 10.5 6 9"/><path d="M16.5 10.5 18 9"/>',
  electricGear: '<path d="M12 2 9.8 5.1 6 4.8 4.8 8.4 2 10.5 4.2 13.2 4 17l3.8 1.1L10 21l3.1-2.2 3.8.4 1.1-3.7 3-2.1-2.2-2.8.4-3.8-3.7-1.1L12 2Z"/><path d="m13 7-4 6h4l-2 5 5-7h-4l1-4Z"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5 5L4 17v3h3l5.7-5.7a4 4 0 0 0 5-5l-2.3 2.3-3-3 2.3-2.3Z"/>',
  key: '<circle cx="7.5" cy="14.5" r="3.5"/><path d="M10 12 21 1"/><path d="m15 7 2 2"/><path d="m18 4 2 2"/>',
  fire: '<path d="M12 22a7 7 0 0 0 7-7c0-4-4-6-4-11-4 3-7 7-7 11 0 1 .3 2 .8 2.8C7 17 5 15 5 12c-2 2-2 4-2 5a9 9 0 0 0 9 5Z"/>',
  extinguisher: '<path d="M10 6h4"/><path d="M11 6V3h3v3"/><path d="M12 9h5"/><path d="M14 9c0 2-3 2-3 5v6h6v-6c0-3-3-3-3-5Z"/><path d="M8 8c-2 1-3 3-3 6"/><path d="M17 14h-6"/>',
  bank: '<path d="M3 9h18L12 3 3 9Z"/><path d="M5 10v8"/><path d="M9 10v8"/><path d="M15 10v8"/><path d="M19 10v8"/><path d="M4 20h16"/>',
  piggy: '<path d="M5 12a6 5 0 0 1 6-5h4a5 5 0 0 1 5 5v3h-2l-1 3h-3l-.7-2H9.7L9 18H6l-1-3H3v-3h2Z"/><path d="M16 8h.01"/><path d="M8 7V4h4"/>',
  rat: '<path d="M5 15c0-3.3 2.8-6 6.4-6H15c2.8 0 5 2 5 4.5 0 2.2-1.8 3.5-4 3.5H9c-2.2 0-4-1-4-2Z"/><path d="M15 9c1-2 3-3 5-2"/><path d="M7 16c-2 2-4 1-5-1"/><path d="M17 12h.01"/><path d="M9 17l-1 3"/><path d="M14 17l1 3"/>',
  box: '<path d="M21 8 12 3 3 8l9 5 9-5Z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',
};

const navItems = [
  ["dashboard", "Dashboard", "asset:assets/ui-icons/inicio.png"],
  ["categorias", "Categorías", "asset:assets/ui-icons/aplicaciones.png"],
  ["comparativa", "Comparativa", "asset:assets/ui-icons/estadisticas-comparativas.png"],
  ["cuotas", "Cuotas", "asset:assets/ui-icons/cuotas-propiedades.png"],
  ["informe", "Informe", "asset:assets/ui-icons/generador-informes.png"],
  ["datos", "Datos", "asset:assets/ui-icons/bases-datos.png"],
];

const categoryOrder = [
  "Administración",
  "Agua",
  "Comisiones bancarias",
  "Fondo de reserva",
  "Jardinería",
  "Limpieza",
  "Luz",
  "Mantenimiento puertas comunes / portal",
  "Mantenimiento ascensores",
  "Grupo de presión / bombas",
  "Mantenimiento eléctrico, CCTV y puerta garaje",
  "Mantenimiento piscina",
  "Reparaciones / gastos varios",
  "Seguro multirriesgo / responsabilidad civil",
  "Sistemas contra incendios",
  "Desratización y desinfección",
  "Otros",
];

const categories = {
  Administración: { icon: "asset:assets/ui-icons/administracion.png", color: "#0faba9", family: "Gestión", description: "Honorarios, documentación y gestión administrativa" },
  Agua: { icon: "asset:assets/ui-icons/agua.png", color: "#38bdf8", family: "Suministros", description: "Consumo de agua comunitaria" },
  "Comisiones bancarias": { icon: "asset:assets/ui-icons/comisiones-bancarias.png", color: "#8b5cf6", family: "Gestión económica", description: "Comisiones y gastos bancarios" },
  "Fondo de reserva": { icon: "asset:assets/ui-icons/fondo-reserva.png", color: "#ec4899", family: "Gestión económica", description: "Aportaciones al fondo de reserva" },
  Jardinería: { icon: "asset:assets/ui-icons/jardineria.png", color: "#228b22", family: "Zonas comunes", description: "Mantenimiento de zonas verdes" },
  Limpieza: { icon: "asset:assets/ui-icons/limpieza.png", color: "#2563eb", family: "Servicios recurrentes", description: "Limpieza de portales y zonas comunes" },
  Luz: { icon: "asset:assets/ui-icons/luz.png", color: "#f59e0b", family: "Suministros", description: "Electricidad de zonas comunes" },
  "Mantenimiento puertas comunes / portal": { icon: "asset:assets/ui-icons/puertas-comunes-portal.png", color: "#2563eb", family: "Edificio y mantenimiento", description: "Puertas, portal y accesos comunes" },
  "Mantenimiento ascensores": { icon: "asset:assets/ui-icons/mantenimiento-ascensores.png", color: "#7c3aed", family: "Edificio y mantenimiento", description: "Mantenimiento y reparaciones de ascensores" },
  "Grupo de presión / bombas": { icon: "asset:assets/ui-icons/grupo-presion-bombas.png", color: "#0f9f9a", family: "Instalaciones técnicas", description: "Grupo de presión, bombas y sistemas hidráulicos" },
  "Mantenimiento eléctrico, CCTV y puerta garaje": { icon: "asset:assets/ui-icons/electrico-cctv-garaje.png", color: "#f97316", family: "Instalaciones técnicas", description: "Electricidad, CCTV, garaje y automatismos" },
  "Mantenimiento piscina": { icon: "asset:assets/ui-icons/mantenimiento-piscina.png", color: "#0ea5e9", family: "Zonas comunes", description: "Mantenimiento y temporada de piscina" },
  "Reparaciones / gastos varios": { icon: "asset:assets/ui-icons/reparaciones-gastos-varios.png", color: "#8b5cf6", family: "Otros", description: "Reparaciones, incidencias y gastos puntuales" },
  "Seguro multirriesgo / responsabilidad civil": { icon: "asset:assets/ui-icons/seguro.png", color: "#16a34a", family: "Seguridad y protección", description: "Seguro multirriesgo y responsabilidad civil" },
  "Sistemas contra incendios": { icon: "asset:assets/ui-icons/contra-incendios.png", color: "#ef4444", family: "Seguridad y protección", description: "Extintores y sistemas contra incendios" },
  "Desratización y desinfección": { icon: "asset:assets/ui-icons/desratizacion-desinfeccion.png", color: "#31546b", family: "Salubridad", description: "Control de plagas, desratización y desinfección" },
  Otros: { icon: "asset:assets/ui-icons/otros.png", color: "#64748b", family: "Otros", description: "Movimientos sin categoría visual asignada" },
};

let movements = [];

const initialMovements = movements.map((item) => ({ ...item }));

const properties = [];

const rules = [
  ["MNTO ASCENSOR", "Mantenimiento ascensores"],
  ["ASCENSOR", "Mantenimiento ascensores"],
  ["LUZ ZONAS COMUNES", "Luz"],
  ["AGUA PORTAL", "Agua"],
  ["HONORARIOS ADMINISTRADOR", "Administración"],
  ["SEGURO RESP CIVIL", "Seguro multirriesgo / responsabilidad civil"],
  ["SEGURO", "Seguro multirriesgo / responsabilidad civil"],
  ["JARDINERO", "Jardinería"],
  ["PISCINA", "Mantenimiento piscina"],
  ["PUERTA GARAJE", "Mantenimiento eléctrico, CCTV y puerta garaje"],
  ["CCTV", "Mantenimiento eléctrico, CCTV y puerta garaje"],
  ["ELECTRICO", "Mantenimiento eléctrico, CCTV y puerta garaje"],
  ["PUERTA PORTAL", "Mantenimiento puertas comunes / portal"],
  ["PORTAL", "Mantenimiento puertas comunes / portal"],
  ["GRUPO DE PRESION", "Grupo de presión / bombas"],
  ["BOMBA", "Grupo de presión / bombas"],
  ["COMISIONES BANCARIAS", "Comisiones bancarias"],
  ["FONDO DE RESERVA", "Fondo de reserva"],
  ["EXTINTORES", "Sistemas contra incendios"],
  ["INCENDIOS", "Sistemas contra incendios"],
  ["DESRATIZACION", "Desratización y desinfección"],
  ["DESINFECCION", "Desratización y desinfección"],
  ["REPARACION", "Reparaciones / gastos varios"],
];

rules.splice(0, rules.length);

const state = {
  view: "dashboard",
  year: "-",
  status: "Todos",
  type: "Todos",
  category: "Todas",
  compareCategory: "Todas",
  compareStatus: "Todos",
  compareType: "Presupuesto",
  comparePeriod: "Mensual",
  compareFrom: "2026-04-01",
  compareTo: "2026-04-30",
  family: "Todas",
  sort: "mayor importe",
  compareA: "-",
  compareB: "-",
  budgetYear: "-",
  actualYear: "-",
  budgetPeriod: "Mensual",
  budgetMonth: "2026-04",
  budgetFrom: "2026-04-01",
  budgetTo: "2026-04-30",
  alertThreshold: "10",
  quotaType: "Todos",
  quotaSearch: "",
  dataSearch: "",
  dataFilters: {
    ejercicio: "",
    fecha: "",
    concepto: "",
    tipoGasto: "",
    cantidad: "",
    tipoRegistro: "",
    estado: "",
  },
  dataSortKey: "fecha",
  dataSortDir: "desc",
  normalizationSearch: "",
  hiddenUnusedCategories: [],
  normalizationCleared: true,
  reportOptions: {
    resumen: false,
    distribucion: false,
    ranking: false,
    categorias: false,
    comparativa: false,
    detalle: false,
    cuotas: false,
  },
  selectedCategory: null,
  mobileOpen: false,
  pendingDelete: null,
};

function icon(name, className = "icon", title = "") {
  if (name?.startsWith("asset:")) {
    const src = name.slice(6);
    const alt = title || "";
    return `<img class="${className} category-asset" src="${src}" alt="${alt}" loading="lazy">`;
  }
  const path = iconPaths[name] || iconPaths.box;
  return `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="${title ? "false" : "true"}" ${title ? `role="img"` : ""} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${title ? `<title>${title}</title>` : ""}${path}</svg>`;
}

const money = (value) => new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(value || 0);
const numberFmt = (value) => new Intl.NumberFormat("es-ES", { maximumFractionDigits: 1 }).format(value || 0);
const pct = (value) => `${numberFmt(value)}%`;
const byId = (id) => document.getElementById(id);
const dashboardTitle = "Gastos de Comunidad";
const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#039;",
})[char]);
const fallbackYears = ["-"];
const realYears = () => [...new Set(movements
  .map((item) => cleanExercise(item.ejercicio))
  .filter((year) => year && year !== "-"))].sort();
const allYears = () => {
  const years = realYears();
  return years.length ? years : fallbackYears;
};
const cleanExercise = (value = "") => String(value ?? "").trim();
const hasValidExercise = (item) => Boolean(cleanExercise(item?.ejercicio)) && cleanExercise(item.ejercicio) !== "-";
const normalizeCategoryName = (name) => {
  if (categories[name]) return name;
  const normalized = normalizeRuleText(name);
  return Object.keys(categories).find((category) => normalizeRuleText(category) === normalized) || "Otros";
};
const categoryMeta = (name) => categories[normalizeCategoryName(name)];
const categoryRank = (name) => {
  const index = categoryOrder.indexOf(normalizeCategoryName(name));
  return index === -1 ? categoryOrder.length : index;
};
const normalizeRuleText = (value = "") => String(value)
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .toUpperCase()
  .trim();

function syncSelectedYears(preferredYear = "") {
  const years = realYears();
  if (!years.length) {
    state.year = "-";
    state.compareA = "-";
    state.compareB = "-";
    state.budgetYear = "-";
    state.actualYear = "-";
    return;
  }
  const preferred = preferredYear && years.includes(preferredYear) ? preferredYear : years[0];
  if (!years.includes(state.year)) state.year = preferred;
  if (!years.includes(state.compareA)) state.compareA = preferred;
  if (!years.includes(state.compareB)) state.compareB = years[1] || preferred;
  if (!years.includes(state.budgetYear)) state.budgetYear = preferred;
  if (!years.includes(state.actualYear)) state.actualYear = state.budgetYear;
}

function applyRuleToMovement(item) {
  const rawCategory = item.rawTipoGasto || item.tipoGasto || "Otros";
  const haystack = normalizeRuleText(`${item.concepto || ""} ${rawCategory}`);
  const match = rules.find(([from, to]) => from && categories[to] && haystack.includes(normalizeRuleText(from)));
  const nextCategory = match ? match[1] : normalizeCategoryName(rawCategory);
  const meta = categoryMeta(nextCategory);
  return {
    ...item,
    rawTipoGasto: rawCategory,
    tipoGasto: nextCategory,
    familia: meta.family,
  };
}

function applyNormalizationRules() {
  movements = movements.map(applyRuleToMovement);
}

function syncRulesFromMovements() {
  state.normalizationCleared = false;
  const known = new Set(rules.map(([from]) => normalizeRuleText(from)));
  movements.forEach((item) => {
    const concept = normalizeRuleText(item.concepto);
    if (!concept || known.has(concept)) return;
    rules.push([concept, normalizeCategoryName(item.tipoGasto)]);
    known.add(concept);
  });
}

function ruleMatchCount(ruleText) {
  const needle = normalizeRuleText(ruleText);
  if (!needle) return 0;
  return movements.filter((item) => {
    const rawCategory = item.rawTipoGasto || item.tipoGasto || "Otros";
    return normalizeRuleText(`${item.concepto || ""} ${rawCategory}`).includes(needle);
  }).length;
}

const uploadAccept = {
  pdf: ".pdf,application/pdf",
  excel: ".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel",
  csv: ".csv,text/csv,text/plain",
};

function pickUploadFile(format) {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = uploadAccept[format] || "";
  input.style.display = "none";
  document.body.appendChild(input);
  input.addEventListener("change", async () => {
    const file = input.files?.[0];
    input.remove();
    if (!file) return;
    await importDataFile(file, format);
  }, { once: true });
  input.click();
}

async function importDataFile(file, format) {
  try {
    showToast(`Leyendo ${file.name}...`);
    const imported = (await parseDataFile(file, format)).filter(hasValidExercise);
    if (!imported.length) {
      showToast("No se encontraron movimientos con ejercicio informado en el archivo.");
      return;
    }
    movements = [...imported, ...movements];
    syncSelectedYears(imported[0]?.ejercicio);
    syncRulesFromMovements();
    applyNormalizationRules();
    render();
    showToast(`${imported.length} movimientos importados desde ${file.name}.`);
  } catch (error) {
    console.error(error);
    showToast(error.message || "No se pudo leer el archivo.");
  }
}

async function parseDataFile(file, format) {
  if (format === "csv") return parseTabularRows(parseCsvText(await file.text()), file.name);
  if (format === "excel") return parseExcelFile(file);
  if (format === "pdf") return parsePdfFile(file);
  return [];
}

function parseCsvText(text) {
  const firstLine = text.split(/\r?\n/).find((line) => line.trim()) || "";
  const delimiter = firstLine.includes(";") ? ";" : firstLine.includes("\t") ? "\t" : ",";
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];
    if (char === '"' && quoted && next === '"') {
      cell += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (!quoted && char === delimiter) {
      row.push(cell.trim());
      cell = "";
    } else if (!quoted && (char === "\n" || char === "\r")) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  row.push(cell.trim());
  if (row.some(Boolean)) rows.push(row);
  return rows;
}

async function parseExcelFile(file) {
  if (!window.XLSX) throw new Error("No se pudo cargar el lector de Excel. Revisa la conexión e inténtalo de nuevo.");
  const workbook = window.XLSX.read(await file.arrayBuffer(), { type: "array", cellDates: true });
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows = window.XLSX.utils.sheet_to_json(sheet, { header: 1, raw: false, defval: "" });
  return parseTabularRows(rows, file.name);
}

async function parsePdfFile(file) {
  const pdfLib = window.pdfjsLib;
  if (!pdfLib) throw new Error("No se pudo cargar el lector de PDF. Revisa la conexión e inténtalo de nuevo.");
  pdfLib.GlobalWorkerOptions.workerSrc ||= "./assets/vendor/pdf.worker.min.js";
  const pdf = await pdfLib.getDocument({ data: await file.arrayBuffer() }).promise;
  const lines = [];
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const text = await page.getTextContent();
    const pageText = text.items.map((item) => item.str).join(" ");
    lines.push(...pageText.split(/\s{2,}|(?=\d{1,2}[/-]\d{1,2}[/-]\d{2,4})/g));
  }
  return parsePdfLines(lines, file.name);
}

function parseTabularRows(rows, sourceName) {
  if (!rows.length) return [];
  const header = rows[0].map((cell) => normalizeRuleText(cell));
  const hasHeader = header.some((cell) => ["EJERCICIO", "FECHA", "CONCEPTO", "CANTIDAD", "IMPORTE", "CATEGORIA", "TIPO GASTO", "PERIODICIDAD MES"].includes(cell));
  const dataRows = hasHeader ? rows.slice(1) : rows;
  return dataRows.map((row, index) => rowToMovement(row, hasHeader ? header : null, index, sourceName)).filter(Boolean);
}

function rowToMovement(row, header, index, sourceName) {
  const read = (...names) => {
    if (!header) return "";
    const normalized = names.map(normalizeRuleText);
    const columnIndex = header.findIndex((cell) => normalized.includes(cell));
    return columnIndex >= 0 ? row[columnIndex] : "";
  };
  const fallback = (position) => row[position] || "";
  const fecha = read("fecha", "date") || fallback(0);
  const concepto = read("concepto", "descripcion", "descripción", "detalle") || fallback(1) || `Movimiento importado ${index + 1}`;
  const cantidadRaw = read("cantidad", "importe", "total", "debe", "gasto") || fallback(2);
  const cantidad = parseAmount(cantidadRaw);
  if (!cantidad) return null;
  const tipoRegistro = normalizeRecordType(read("tipo registro", "tipo", "registro") || "gasto");
  const rawCategory = read("tipo gasto", "categoria", "categoría", "partida") || "Otros";
  const pagado = parsePaid(read("pagado", "estado", "situacion", "situación"));
  const base = {
    id: `imp-${Date.now()}-${index}`,
    ejercicio: read("ejercicio", "año", "ano") || state.year,
    tipoRegistro,
    rawTipoGasto: rawCategory,
    tipoGasto: normalizeCategoryName(rawCategory),
    concepto,
    cantidad,
    pagado,
    fecha: normalizeDate(fecha),
    familia: categoryMeta(rawCategory).family,
    origen: sourceName.toLowerCase().endsWith(".csv") ? "csv" : sourceName.toLowerCase().endsWith(".pdf") ? "pdf" : "excel",
  };
  return applyRuleToMovement(base);
}

function parsePdfLines(lines, sourceName) {
  return lines.map((line, index) => {
    const clean = line.replace(/\s+/g, " ").trim();
    const amountMatch = clean.match(/[-+]?\d{1,3}(?:[.\s]\d{3})*(?:,\d{2})|[-+]?\d+(?:\.\d{2})/);
    if (!amountMatch) return null;
    const amount = parseAmount(amountMatch[0]);
    if (!amount) return null;
    const concept = clean.replace(amountMatch[0], "").trim() || `Línea PDF ${index + 1}`;
    return applyRuleToMovement({
      id: `pdf-${Date.now()}-${index}`,
      ejercicio: state.year,
      tipoRegistro: "gasto",
      rawTipoGasto: "Otros",
      tipoGasto: "Otros",
      concepto: concept,
      cantidad: amount,
      pagado: false,
      fecha: normalizeDate(clean.match(/\d{1,2}[/-]\d{1,2}[/-]\d{2,4}/)?.[0] || ""),
      familia: "Otros",
      origen: "pdf",
    });
  }).filter(Boolean);
}

function rowToMovement(row, header, index, sourceName) {
  const read = (...names) => {
    if (!header) return "";
    const normalized = names.map(normalizeRuleText);
    const columnIndex = header.findIndex((cell) => normalized.includes(cell));
    return columnIndex >= 0 ? row[columnIndex] : "";
  };
  const fallback = (position) => row[position] || "";
  const fecha = read("fecha", "date") || fallback(0);
  const concepto = read("concepto", "descripcion", "descripción", "detalle") || fallback(1) || `Movimiento importado ${index + 1}`;
  const rawCategory = read("categoria", "categoría", "tipo gasto", "partida") || fallback(2) || "Otros";
  const cantidadRaw = read("cantidad", "importe", "total", "debe", "gasto") || fallback(3);
  const cantidad = parseAmount(cantidadRaw);
  if (!cantidad) return null;
  const tipoRegistro = typeValue(read("tipo registro", "tipo", "registro") || fallback(4) || "gasto");
  const pagado = parsePaid(read("pagado", "estado", "situacion", "situación") || fallback(5));
  const explicitExercise = read("ejercicio", "año", "ano");
  const ejercicio = explicitExercise || state.year;
  const base = {
    id: `imp-${Date.now()}-${index}`,
    ejercicio,
    tipoRegistro,
    rawTipoGasto: rawCategory,
    tipoGasto: normalizeCategoryName(rawCategory),
    concepto,
    cantidad,
    pagado,
    fecha: normalizeDate(fecha),
    familia: categoryMeta(rawCategory).family,
    origen: sourceName.toLowerCase().endsWith(".csv") ? "csv" : sourceName.toLowerCase().endsWith(".pdf") ? "pdf" : "excel",
  };
  return applyRuleToMovement(base);
}

function parsePdfLines(lines, sourceName) {
  return lines.map((line, index) => {
    const clean = line.replace(/\s+/g, " ").trim();
    const amountMatch = clean.match(/[-+]?\d{1,3}(?:[.\s]\d{3})*(?:,\d{2})|[-+]?\d+(?:\.\d{2})/);
    if (!amountMatch) return null;
    const amount = parseAmount(amountMatch[0]);
    if (!amount) return null;
    const parsedDate = normalizeDate(clean.match(/\d{1,2}[/-]\d{1,2}[/-]\d{2,4}/)?.[0] || "");
    const concept = clean.replace(amountMatch[0], "").trim() || `Línea PDF ${index + 1}`;
    return applyRuleToMovement({
      id: `pdf-${Date.now()}-${index}`,
      ejercicio: state.year,
      tipoRegistro: "gasto",
      rawTipoGasto: "Otros",
      tipoGasto: "Otros",
      concepto: concept,
      cantidad: amount,
      pagado: false,
      fecha: parsedDate,
      familia: "Otros",
      origen: "pdf",
    });
  }).filter(Boolean);
}

function parsePdfLines(lines, sourceName) {
  return lines.map((line, index) => {
    const clean = line.replace(/\s+/g, " ").trim();
    const amountMatch = clean.match(/[-+]?\d{1,3}(?:[.\s]\d{3})*(?:,\d{2})|[-+]?\d+(?:\.\d{2})/);
    if (!amountMatch) return null;
    const amount = parseAmount(amountMatch[0]);
    if (!amount) return null;
    const parsedDate = normalizeDate(clean.match(/\d{1,2}[/-]\d{1,2}[/-]\d{2,4}/)?.[0] || "");
    const explicitExercise = "";
    const concept = clean.replace(amountMatch[0], "").trim() || `Línea PDF ${index + 1}`;
    return applyRuleToMovement({
      id: `pdf-${Date.now()}-${index}`,
      ejercicio: explicitExercise,
      tipoRegistro: "gasto",
      rawTipoGasto: "Otros",
      tipoGasto: "Otros",
      concepto: concept,
      cantidad: amount,
      pagado: false,
      fecha: parsedDate,
      familia: "Otros",
      origen: "pdf",
    });
  }).filter(Boolean);
}

function parseAmount(value) {
  const text = String(value ?? "").replace(/[^\d,.-]/g, "").trim();
  if (!text) return 0;
  const normalized = text.includes(",") ? text.replace(/\./g, "").replace(",", ".") : text;
  return Math.abs(Number(normalized)) || 0;
}

function parsePaid(value) {
  const text = normalizeRuleText(value);
  if (!text) return false;
  return ["PAGADO", "SI", "SÍ", "TRUE", "1", "COBRADO"].some((word) => text.includes(normalizeRuleText(word)));
}

function normalizeRecordType(value) {
  const text = normalizeRuleText(value);
  if (text.includes("PRESUP")) return "presupuesto";
  if (text.includes("INGRES")) return "ingreso";
  return "gasto";
}

function normalizeDate(value) {
  const text = String(value ?? "").trim();
  if (!text) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
  const match = text.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})$/);
  if (!match) return text;
  const year = match[3].length === 2 ? `20${match[3]}` : match[3];
  return `${year}-${match[2].padStart(2, "0")}-${match[1].padStart(2, "0")}`;
}

function typeValue(value) {
  return normalizeRecordType(value);
}

function typeLabel(value) {
  return ({
    gasto: "Gasto",
    ingreso: "Ingreso",
    presupuesto: "Presupuesto",
  })[typeValue(value)] || "Gasto";
}

function typeFilterMatch(item, type = "Todos") {
  return type === "Todos" || typeValue(item.tipoRegistro) === typeValue(type);
}

function paymentTracked(item) {
  return typeValue(item.tipoRegistro) !== "presupuesto";
}

function rowToMovement(row, header, index, sourceName) {
  const read = (...names) => {
    if (!header) return "";
    const normalized = names.map(normalizeRuleText);
    const columnIndex = header.findIndex((cell) => normalized.includes(cell));
    return columnIndex >= 0 ? row[columnIndex] : "";
  };
  const fallback = (position) => row[position] || "";
  const fecha = read("fecha", "date") || fallback(0);
  const concepto = read("concepto", "descripcion", "descripción", "detalle") || fallback(1) || `Movimiento importado ${index + 1}`;
  const rawCategory = read("categoria", "categoría", "tipo gasto", "partida") || fallback(2) || "Otros";
  const cantidadRaw = read("cantidad", "importe", "total", "debe", "gasto") || fallback(3);
  const cantidad = parseAmount(cantidadRaw);
  if (!cantidad) return null;
  const tipoRegistro = typeValue(read("tipo registro", "tipo", "registro") || fallback(4) || "gasto");
  const pagado = parsePaid(read("pagado", "estado", "situacion", "situación") || fallback(5));
  const base = {
    id: `imp-${Date.now()}-${index}`,
    ejercicio: read("ejercicio", "año", "ano") || state.year,
    tipoRegistro,
    rawTipoGasto: rawCategory,
    tipoGasto: normalizeCategoryName(rawCategory),
    concepto,
    cantidad,
    pagado,
    fecha: normalizeDate(fecha),
    familia: categoryMeta(rawCategory).family,
    origen: sourceName.toLowerCase().endsWith(".csv") ? "csv" : sourceName.toLowerCase().endsWith(".pdf") ? "pdf" : "excel",
  };
  return applyRuleToMovement(base);
}

function rowToMovement(row, header, index, sourceName) {
  const read = (...names) => {
    if (!header) return "";
    const normalized = names.map(normalizeRuleText);
    const columnIndex = header.findIndex((cell) => normalized.includes(cell));
    return columnIndex >= 0 ? row[columnIndex] : "";
  };
  const fallback = (position) => row[position] || "";
  const fecha = read("fecha", "date") || fallback(0);
  const concepto = read("concepto", "descripcion", "descripción", "detalle") || fallback(1) || `Movimiento importado ${index + 1}`;
  const rawCategory = read("categoria", "categoría", "tipo gasto", "partida") || fallback(2) || "Otros";
  const cantidadRaw = read("cantidad", "importe", "total", "debe", "gasto") || fallback(3);
  const cantidad = parseAmount(cantidadRaw);
  if (!cantidad) return null;
  const tipoRegistro = typeValue(read("tipo registro", "tipo", "registro") || fallback(4) || "gasto");
  const pagado = parsePaid(read("pagado", "estado", "situacion", "situación") || fallback(5));
  const explicitExercise = read("ejercicio", "año", "ano");
  const ejercicio = explicitExercise || state.year;
  const base = {
    id: `imp-${Date.now()}-${index}`,
    ejercicio,
    tipoRegistro,
    rawTipoGasto: rawCategory,
    tipoGasto: normalizeCategoryName(rawCategory),
    concepto,
    cantidad,
    pagado,
    fecha: normalizeDate(fecha),
    familia: categoryMeta(rawCategory).family,
    origen: sourceName.toLowerCase().endsWith(".csv") ? "csv" : sourceName.toLowerCase().endsWith(".pdf") ? "pdf" : "excel",
  };
  return applyRuleToMovement(base);
}

function rowToMovement(row, header, index, sourceName) {
  const read = (...names) => {
    if (!header) return "";
    const normalized = names.map(normalizeRuleText);
    const columnIndex = header.findIndex((cell) => normalized.includes(cell));
    return columnIndex >= 0 ? row[columnIndex] : "";
  };
  const fallback = (position) => row[position] || "";
  const fecha = read("fecha", "date") || fallback(0);
  const concepto = read("concepto", "descripcion", "descripción", "detalle") || fallback(1) || `Movimiento importado ${index + 1}`;
  const rawCategory = read("categoria", "categoría", "tipo gasto", "partida") || fallback(2) || "Otros";
  const cantidadRaw = read("cantidad", "importe", "total", "debe", "gasto") || fallback(3);
  const cantidad = parseAmount(cantidadRaw);
  if (!cantidad) return null;
  const tipoRegistro = typeValue(read("tipo registro", "tipo", "registro") || fallback(4) || "gasto");
  const pagado = parsePaid(read("pagado", "estado", "situacion", "situación") || fallback(5));
  const ejercicio = cleanExercise(read("ejercicio", "año", "ano") || fallback(6));
  const base = {
    id: `imp-${Date.now()}-${index}`,
    ejercicio,
    tipoRegistro,
    rawTipoGasto: rawCategory,
    tipoGasto: normalizeCategoryName(rawCategory),
    concepto,
    cantidad,
    pagado,
    fecha: normalizeDate(fecha),
    familia: categoryMeta(rawCategory).family,
    origen: sourceName.toLowerCase().endsWith(".csv") ? "csv" : sourceName.toLowerCase().endsWith(".pdf") ? "pdf" : "excel",
  };
  return applyRuleToMovement(base);
}

function rowToMovement(row, header, index, sourceName) {
  const read = (...names) => {
    if (!header) return "";
    const normalized = names.map(normalizeRuleText);
    const columnIndex = header.findIndex((cell) => normalized.includes(cell));
    return columnIndex >= 0 ? row[columnIndex] : "";
  };
  const fallback = (position) => row[position] || "";
  const ejercicio = cleanExercise(read("ejercicio", "año", "ano") || fallback(0));
  const fecha = read("fecha", "date") || fallback(1);
  const concepto = read("concepto", "descripcion", "descripción", "detalle") || fallback(2) || `Movimiento importado ${index + 1}`;
  const rawCategory = read("categoria", "categoría", "tipo gasto", "partida") || fallback(3) || "Otros";
  const cantidadRaw = read("cantidad", "importe", "total", "debe", "gasto") || fallback(4);
  const cantidad = parseAmount(cantidadRaw);
  if (!cantidad) return null;
  const tipoRegistro = typeValue(read("tipo registro", "tipo", "registro") || fallback(5) || "gasto");
  const pagado = parsePaid(read("pagado", "estado", "situacion", "situación") || fallback(7));
  const base = {
    id: `imp-${Date.now()}-${index}`,
    ejercicio,
    tipoRegistro,
    rawTipoGasto: rawCategory,
    tipoGasto: normalizeCategoryName(rawCategory),
    concepto,
    cantidad,
    pagado,
    fecha: normalizeDate(fecha),
    familia: categoryMeta(rawCategory).family,
    origen: sourceName.toLowerCase().endsWith(".csv") ? "csv" : sourceName.toLowerCase().endsWith(".pdf") ? "pdf" : "excel",
  };
  return applyRuleToMovement(base);
}

function filteredMovements(options = {}) {
  const year = options.year ?? state.year;
  const status = options.status ?? state.status;
  const type = options.type ?? state.type;
  const category = options.category ?? state.category;
  const family = options.family ?? state.family;
  return movements.filter((item) => {
    if (!hasValidExercise(item)) return false;
    const itemType = typeValue(item.tipoRegistro);
    const isBudget = itemType === "presupuesto";
    const statusMatch = isBudget || status === "Todos" || (status === "Pagados" ? item.pagado : !item.pagado);
    const typeMatch = typeFilterMatch(item, type);
    const itemCategory = normalizeCategoryName(item.tipoGasto);
    const categoryMatch = category === "Todas" || itemCategory === category;
    const familyMatch = family === "Todas" || categoryMeta(itemCategory).family === family;
    return cleanExercise(item.ejercicio) === cleanExercise(year) && statusMatch && typeMatch && categoryMatch && familyMatch;
  });
}

function groupByCategory(items) {
  const grouped = Object.values(categories).map(() => null);
  grouped.length = 0;
  for (const item of items) {
    const itemCategory = normalizeCategoryName(item.tipoGasto);
    const itemType = typeValue(item.tipoRegistro);
    const budgetAmount = itemType === "presupuesto" ? item.cantidad : 0;
    const paidAmount = itemType === "gasto" && item.pagado ? item.cantidad : 0;
    const expenseAmount = itemType === "gasto" ? item.cantidad : 0;
    const incomeAmount = itemType === "ingreso" ? item.cantidad : 0;
    const existing = grouped.find((row) => row.name === itemCategory);
    if (existing) {
      existing.total += budgetAmount;
      existing.budget += budgetAmount;
      existing.expenses += expenseAmount;
      existing.income += incomeAmount;
      existing.count += 1;
      existing.paid += paidAmount;
      existing.pending = existing.budget - existing.paid;
      existing.realPending += itemType === "gasto" && !item.pagado ? item.cantidad : 0;
      existing.items.push(item);
    } else {
      grouped.push({
        name: itemCategory,
        total: budgetAmount,
        budget: budgetAmount,
        expenses: expenseAmount,
        income: incomeAmount,
        count: 1,
        paid: paidAmount,
        pending: budgetAmount - paidAmount,
        realPending: itemType === "gasto" && !item.pagado ? item.cantidad : 0,
        items: [item],
      });
    }
  }
  return grouped.sort((a, b) => categoryRank(a.name) - categoryRank(b.name) || a.name.localeCompare(b.name));
}

function totals(items) {
  const budget = items.reduce((sum, item) => sum + (typeValue(item.tipoRegistro) === "presupuesto" ? item.cantidad : 0), 0);
  const total = budget;
  const expenses = items.reduce((sum, item) => sum + (typeValue(item.tipoRegistro) === "gasto" ? item.cantidad : 0), 0);
  const income = items.reduce((sum, item) => sum + (typeValue(item.tipoRegistro) === "ingreso" ? item.cantidad : 0), 0);
  const payableTotal = budget;
  const paid = items.reduce((sum, item) => sum + (typeValue(item.tipoRegistro) === "gasto" && item.pagado ? item.cantidad : 0), 0);
  const pending = budget - paid;
  const realPending = items.reduce((sum, item) => sum + (typeValue(item.tipoRegistro) === "gasto" && !item.pagado ? item.cantidad : 0), 0);
  const grouped = groupByCategory(items);
  const top = [...grouped].sort((a, b) => b.total - a.total)[0] || { name: "Sin datos", total: 0 };
  return {
    total,
    expenses,
    income,
    budget,
    payableTotal,
    paid,
    pending,
    realPending,
    paidPct: budget ? (paid / budget) * 100 : 0,
    pendingPct: budget ? (pending / budget) * 100 : 0,
    movements: items.length,
    grouped,
    top,
  };
}

function categoryState(row) {
  if (row.count === 0) return "sin datos";
  if (!row.items.some(paymentTracked)) return "presupuesto";
  if (row.pending <= 0) return "pagado";
  return "pendiente";
}

function selectOptions(values, selected) {
  return values.map((value) => `<option value="${value}" ${value === selected ? "selected" : ""}>${value}</option>`).join("");
}

function shell(content) {
  return `
    <div class="mobile-topbar">
      <button class="menu-toggle" type="button" data-action="toggle-menu" aria-label="Abrir navegación">${icon("list")}</button>
      <div class="brand-title">${dashboardTitle}</div>
      <button class="menu-toggle" type="button" data-action="go-report" aria-label="Generar informe">${icon("asset:assets/ui-icons/informe-pastel.png")}</button>
    </div>
    <div class="app-shell">
      <aside class="sidebar ${state.mobileOpen ? "open" : ""}">
        <div class="brand">
          <div class="brand-mark">${icon("dashboard")}</div>
          <div>
            <div class="brand-title">${dashboardTitle}</div>
            <div class="brand-subtitle">Panel económico</div>
          </div>
        </div>
        <nav class="nav" aria-label="Secciones">
          ${navItems.map(([view, label, navIcon]) => `
            <button class="nav-button ${state.view === view ? "active" : ""}" type="button" data-view="${view}">
              ${icon(navIcon, "nav-icon")}
              <span>${label}</span>
            </button>
          `).join("")}
        </nav>
        <div class="sidebar-note">
          Datos sencillos convertidos en lectura visual para vecinos, juntas y presupuestos.
        </div>
      </aside>
      <main class="main">${content}</main>
    </div>
  `;
}

function commonHeader(title, subtitle, extra = "") {
  return `
    <header class="page-header">
      <div class="title-block">
        <p class="eyebrow">${dashboardTitle}</p>
        <h1>${title}</h1>
        <p class="subtitle">${subtitle}</p>
      </div>
      ${extra}
    </header>
  `;
}

function dashboard() {
  const items = filteredMovements();
  const data = totals(items);
  return `
    <section class="page dashboard-page">
      ${commonHeader(dashboardTitle, "Panel económico de comunidad", `
        <div class="header-actions">
          ${yearSelector()}
          ${typeSelector()}
          ${statusSelector()}
          <button class="btn ghost" type="button" data-view="datos">Cargar datos</button>
          <button class="btn primary" type="button" data-view="informe">Generar informe</button>
        </div>
      `)}
      <div class="summary-grid">
        ${summaryCard("Presupuesto ejercicio", money(data.total), "Total presupuestado", "wallet", "#2563eb")}
        ${summaryCard("Pagado", money(data.paid), data.total ? `${pct(data.paidPct)} del presupuesto` : "Sin presupuesto cargado", "asset:assets/ui-icons/pagado.png", "#16a34a")}
        ${summaryCard("Pendiente", money(data.pending), data.total ? `${pct(data.pendingPct)} del presupuesto` : "Sin presupuesto cargado", "asset:assets/ui-icons/pendiente.png", "#f59e0b")}
        ${summaryCard("Mayor partida", data.top.name, money(data.top.total), categoryMeta(data.top.name).icon, categoryMeta(data.top.name).color)}
        ${summaryCard("Movimientos", String(data.movements), "Registros cargados", "asset:assets/ui-icons/lista-informes.png", "#ec4899")}
      </div>
      <div class="dashboard-main">
        <div class="panel">
          <div class="panel-title">
          <div><h2>Distribución del presupuesto</h2></div>
          </div>
          ${donutChart(data.grouped, data.total)}
          ${paymentStatus(data)}
        </div>
        <div class="panel">
          <div class="panel-title">
          <div><h2>Principales partidas</h2></div>
          </div>
          ${rankingList(topCategories(data.grouped, 6), data.total)}
        </div>
      </div>
      <div class="section-title">
        <div><h2>Tarjetas por categoría</h2><p>Lectura rápida del peso de cada concepto</p></div>
      </div>
      ${categoryGrid(data.grouped, data.total)}
      ${autoSummary(data)}
    </section>
  `;
}

function yearSelector(prefix = "") {
  return `<label class="field"><span>Ejercicio</span><select class="select" data-bind="${prefix}year">${selectOptions(allYears(), state.year)}</select></label>`;
}

function statusSelector(prefix = "") {
  return `<label class="field"><span>Estado</span><select class="select" data-bind="${prefix}status">${selectOptions(["Todos", "Pagados", "Pendientes"], state.status)}</select></label>`;
}

function typeSelector(prefix = "") {
  const key = `${prefix}type`;
  const selected = prefix === "compare" ? state.compareType : state.type;
  const options = prefix === "compare" ? ["Presupuesto", "Gasto", "Ingreso"] : ["Todos", "Gasto", "Ingreso", "Presupuesto"];
  return `<label class="field"><span>Tipo</span><select class="select" data-bind="${key}">${selectOptions(options, selected)}</select></label>`;
}

function summaryCard(label, value, note, iconName, color) {
  return `
    <article class="summary-card card" style="--category:${color}">
      <div class="summary-icon">${icon(iconName)}</div>
      <div class="summary-content">
        <div class="summary-label">${label}</div>
        <div class="summary-value">${value}</div>
        <div class="summary-note">${note}</div>
      </div>
    </article>
  `;
}

function donutChart(rows, total) {
  if (!rows.length || !total) return `<div class="empty-state">No hay presupuesto para representar este filtro.</div>`;
  let cursor = -90;
  const segments = rows.map((row) => {
    const meta = categoryMeta(row.name);
    const degrees = total ? (row.total / total) * 360 : 0;
    const start = cursor + 0.8;
    const end = cursor + degrees - 0.8;
    const segment = degrees > 2 ? `<path d="${donutSegmentPath(100, 100, 78, 51, start, end)}" fill="${meta.color}"></path>` : "";
    cursor += degrees;
    return segment;
  }).join("");
  return `
    <div class="donut-layout">
      <div class="donut-wrap">
        <svg class="donut-svg" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="78" fill="none" stroke="#edf2f7" stroke-width="27"></circle>
          ${segments}
        </svg>
        <div class="donut-center"><div><span>Presupuesto</span><strong>${money(total)}</strong></div></div>
      </div>
      <div class="legend">
        ${rows.map((row) => {
          const meta = categoryMeta(row.name);
          return `<div class="legend-row" style="--category:${meta.color}"><span class="dot"></span><span>${row.name}</span><strong>${pct(total ? row.total / total * 100 : 0)}</strong></div>`;
        }).join("")}
      </div>
    </div>
  `;
}

function polarToCartesian(cx, cy, radius, angle) {
  const radians = (angle - 90) * Math.PI / 180;
  return {
    x: cx + radius * Math.cos(radians),
    y: cy + radius * Math.sin(radians),
  };
}

function donutSegmentPath(cx, cy, outerRadius, innerRadius, startAngle, endAngle) {
  const outerStart = polarToCartesian(cx, cy, outerRadius, endAngle);
  const outerEnd = polarToCartesian(cx, cy, outerRadius, startAngle);
  const innerStart = polarToCartesian(cx, cy, innerRadius, startAngle);
  const innerEnd = polarToCartesian(cx, cy, innerRadius, endAngle);
  const largeArc = endAngle - startAngle <= 180 ? "0" : "1";

  return [
    "M", outerStart.x, outerStart.y,
    "A", outerRadius, outerRadius, 0, largeArc, 0, outerEnd.x, outerEnd.y,
    "L", innerStart.x, innerStart.y,
    "A", innerRadius, innerRadius, 0, largeArc, 1, innerEnd.x, innerEnd.y,
    "Z",
  ].join(" ");
}

function paymentStatus(data) {
  if (!data.total) {
    return `
      <div class="payment-box">
        <div class="payment-head"><span>Ejecución del presupuesto</span></div>
        <div class="empty-state compact-empty">Carga movimientos de tipo Presupuesto para calcular el avance del ejercicio.</div>
      </div>
    `;
  }
  return `
    <div class="payment-box">
      <div class="payment-head"><span>Ejecución del presupuesto</span></div>
      <div class="payment-bar" aria-label="Estado de pagos">
        <div class="payment-paid" style="width:${data.paidPct}%"></div>
        <div class="payment-pending" style="width:${data.pendingPct}%"></div>
      </div>
      <div class="payment-legend">
        <span><i class="paid-dot"></i>Pagado ${pct(data.paidPct)}</span>
        <span><i class="pending-dot"></i>Pendiente ${pct(data.pendingPct)}</span>
      </div>
    </div>
  `;
}

function rankingList(rows, total) {
  if (!rows.length) return `<div class="empty-state">Sin partidas para este filtro.</div>`;
  return `<div class="ranking-list">
    ${rows.map((row, index) => {
      const meta = categoryMeta(row.name);
      const percent = total ? row.total / total * 100 : 0;
      return `
        <div class="ranking-row" style="--category:${meta.color}">
          <div class="ranking-pos">${index + 1}</div>
          <div class="ranking-icon">${icon(meta.icon)}</div>
          <div class="ranking-main">
            <div class="ranking-name">${row.name}</div>
            <div class="ranking-meta"><div class="ranking-fill" style="width:${percent}%"></div></div>
          </div>
          <div class="ranking-amount">${money(row.total)}<span>${pct(percent)}</span></div>
        </div>
      `;
    }).join("")}
  </div>`;
}

function topCategories(rows, limit = 6) {
  return [...rows].sort((a, b) => b.total - a.total).slice(0, limit);
}

function categoryGrid(rows, total, options = {}) {
  const displayRows = categoryRowsForCards(rows, options.sortMode, options.family);
  if (!displayRows.length) return `<div class="empty-state">No hay categorías con los filtros actuales.</div>`;
  return `
    <div class="category-grid">
      ${displayRows.map((row) => categoryCard(row, total, { selectedName: options.selectedName, interactive: options.interactive !== false })).join("")}
    </div>
  `;
}

function categoryRowsForCards(rows, sortMode = "orden personalizado", family = "Todas") {
  const byName = new Map(rows.map((row) => [row.name, row]));
  const displayRows = categoryOrder.map((name) => byName.get(name) || {
    name,
    total: 0,
    budget: 0,
    expenses: 0,
    income: 0,
    count: 0,
    paid: 0,
    pending: 0,
    realPending: 0,
    items: [],
  }).filter((row) => categories[row.name] && (family === "Todas" || categoryMeta(row.name).family === family));

  const byNameAsc = (a, b) => a.name.localeCompare(b.name, "es");
  const byNameDesc = (a, b) => b.name.localeCompare(a.name, "es");
  const byTotalDesc = (a, b) => b.total - a.total || byNameAsc(a, b);
  const byTotalAsc = (a, b) => a.total - b.total || byNameAsc(a, b);
  const byCountDesc = (a, b) => b.count - a.count || byTotalDesc(a, b);

  if (sortMode === "mayor importe") return displayRows.sort(byTotalDesc);
  if (sortMode === "menor importe") return displayRows.sort(byTotalAsc);
  if (sortMode === "alfabético ascendente") return displayRows.sort(byNameAsc);
  if (sortMode === "alfabético descendente") return displayRows.sort(byNameDesc);
  if (sortMode === "número de movimientos") return displayRows.sort(byCountDesc);
  return displayRows;
}

function categoryCard(row, total, options = {}) {
  const meta = categoryMeta(row.name);
  const percent = total ? row.total / total * 100 : 0;
  const status = categoryState(row);
  const selectedName = options.selectedName ?? null;
  const interactive = options.interactive !== false;
  const selectedClass = selectedName === row.name ? " selected" : "";
  const tag = interactive ? "button" : "article";
  const attrs = interactive ? `type="button" data-category="${row.name}"` : `aria-label="${row.name}"`;
  return `
    <${tag} class="category-card${selectedClass}${interactive ? "" : " is-static"}" ${attrs} style="--category:${meta.color}">
      <div class="category-icon">${icon(meta.icon)}</div>
      <div class="category-body">
        <h3>${row.name}</h3>
        <div class="category-description">${meta.description}</div>
      </div>
      <div class="category-metrics">
        <div class="category-metric-label">Presupuesto</div>
        <div class="category-amount">${money(row.total)}</div>
        <div class="category-card-footer">
          <span>${pct(percent)}</span>
          <span>${row.count} ${row.count === 1 ? "movimiento" : "movimientos"}</span>
        </div>
      </div>
      <div class="category-meta-line">
        <span class="mini-status ${status}">${status}</span>
      </div>
    </${tag}>
  `;
}

function autoSummary(data) {
  const topNames = topCategories(data.grouped, 5).map((row) => row.name.toLowerCase()).join(", ");
  const topPct = data.total ? data.top.total / data.total * 100 : 0;
  const compare = compareTotals(state.year);
  const compareText = compare ? ` Frente a ${compare.year}, la diferencia global es de ${money(compare.diff)} (${pct(compare.percent)}).` : "";
  const paymentText = data.pendingPct > 10 ? "Hay una parte pendiente relevante que conviene revisar." : "El estado de pagos está muy controlado para el ejercicio seleccionado.";
  return `
    <article class="auto-summary card">
      <div class="summary-icon">${icon("asset:assets/ui-icons/recibo-euro.png")}</div>
      <div>
        <h2>Resumen del ejercicio</h2>
        <p>El ejercicio seleccionado concentra la mayor parte del importe en ${topNames || "las categorías cargadas"}. La partida de ${data.top.name.toLowerCase()} representa el mayor peso del total con ${pct(topPct)}. ${paymentText} Hay ${data.movements} registros cargados para esta vista.${compareText}</p>
      </div>
    </article>
  `;
}

function compareTotals(year) {
  const other = allYears().find((item) => item !== year);
  if (!other || year === "-" || other === "-") return null;
  const current = totals(filteredMovements({ year, status: "Todos", category: "Todas", family: "Todas" })).total;
  const previous = totals(filteredMovements({ year: other, status: "Todos", category: "Todas", family: "Todas" })).total;
  return { year: other, diff: current - previous, percent: previous ? ((current - previous) / previous) * 100 : 0 };
}

function categoriesPage() {
  const families = ["Todas", ...new Set(Object.values(categories).map((item) => item.family))];
  const items = filteredMovements();
  const rows = groupByCategory(items);
  const data = totals(items);
  const displayRows = categoryRowsForCards(rows, state.sort, state.family);
  const selectedName = displayRows.some((row) => row.name === state.selectedCategory) ? state.selectedCategory : displayRows[0]?.name;
  return `
    <section class="page">
      ${commonHeader("Categorías", "Explora los gastos por familia, estado y peso económico", `
        <div class="filters">
          ${yearSelector()}
          ${typeSelector()}
          <label class="field"><span>Familia</span><select class="select" data-bind="family">${selectOptions(families, state.family)}</select></label>
          ${statusSelector()}
          <label class="field"><span>Orden visual</span><select class="select" data-bind="sort">${selectOptions(["mayor importe", "menor importe", "alfabético ascendente", "alfabético descendente", "número de movimientos"], state.sort)}</select></label>
        </div>
      `)}
      <div class="split-layout">
        <div class="categories-grid-pane">${categoryGrid(rows, data.total, { sortMode: state.sort, family: state.family, selectedName })}</div>
        <aside class="panel detail-panel">${inlineCategoryDetail(selectedName)}</aside>
      </div>
    </section>
  `;
}

function inlineCategoryDetail(categoryName) {
  if (!categoryName) return `<div class="detail-empty">Selecciona una categoría para ver sus movimientos.</div>`;
  const items = filteredMovements({ category: categoryName });
  const data = totals(items);
  const meta = categoryMeta(categoryName);
  return `
    <div class="panel-title">
      <div><h2>${categoryName}</h2><p>${meta.description}</p></div>
      <div class="summary-icon" style="--category:${meta.color}">${icon(meta.icon)}</div>
    </div>
    <div class="report-metrics">
      <div class="mini-metric"><span class="metric-label">Presupuesto</span><strong>${money(data.total)}</strong></div>
      <div class="mini-metric"><span class="metric-label">Pagado</span><strong>${money(data.paid)}</strong></div>
      <div class="mini-metric"><span class="metric-label">Pendiente</span><strong>${money(data.pending)}</strong></div>
      <div class="mini-metric"><span class="metric-label">Movimientos</span><strong>${data.movements}</strong></div>
    </div>
    <div class="detail-movement-list-wrap">${categoryMovementList(items)}</div>
  `;
}

function categoryMovementList(items) {
  if (!items.length) return `<div class="empty-state compact-empty">No hay movimientos para esta categorÒ­a.</div>`;
  return `
    <div class="detail-movement-list" role="list" aria-label="Movimientos de la categorÒ­a">
      <div class="detail-movement-head" aria-hidden="true">
        <span>Fecha</span>
        <span>Concepto</span>
        <span>Cantidad</span>
        <span>Estado</span>
      </div>
      ${items.map((item) => `
        <button class="detail-movement-row" type="button" data-edit="${item.id}" role="listitem">
          <span class="detail-date">${item.fecha || "-"}</span>
          <span class="detail-concept">${item.concepto}</span>
          <span class="detail-amount">${money(item.cantidad)}</span>
          <span class="detail-state">${statusBadge(item.pagado)}</span>
        </button>
      `).join("")}
    </div>
  `;
}

function movementTable(items, compact = false, options = {}) {
  if (!items.length) return `<div class="empty-state">No hay movimientos para mostrar.</div>`;
  return `
    <div class="table-wrap ${options.className || ""}">
      <table>
        <thead><tr><th>Fecha</th><th>Concepto</th><th>Categoría</th><th>Cantidad</th><th>Estado</th><th>Acciones</th></tr></thead>
        <tbody>
          ${items.map((item) => `
            <tr>
              <td>${item.fecha || "-"}</td>
              <td>${item.concepto}</td>
              <td>${item.tipoGasto}</td>
              <td class="amount">${money(item.cantidad)}</td>
              <td>${statusBadge(item.pagado)}</td>
              <td>
                <button class="btn small" type="button" data-edit="${item.id}">${icon("edit")} Editar</button>
                ${compact ? "" : `<button class="btn small danger" type="button" data-delete="${item.id}">${icon("trash")} Eliminar</button>`}
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function movementTable(items, compact = false, options = {}) {
  if (!items.length) return `<div class="empty-state">No hay movimientos para mostrar.</div>`;
  return `
    <div class="table-wrap ${options.className || ""}">
      <table>
        <thead><tr><th>Ejercicio</th><th>Fecha</th><th>Concepto</th><th>Categoría</th><th>Cantidad</th><th>Tipo</th><th>Estado</th><th>Acciones</th></tr></thead>
        <tbody>
          ${items.map((item) => `
            <tr>
              <td>${item.ejercicio || "-"}</td>
              <td>${item.fecha || "-"}</td>
              <td>${item.concepto}</td>
              <td>${item.tipoGasto}</td>
              <td class="amount">${money(item.cantidad)}</td>
              <td>${typeBadge(item.tipoRegistro)}</td>
              <td>${statusBadge(item.pagado)}</td>
              <td>
                <button class="btn small" type="button" data-edit="${item.id}">${icon("edit")} Editar</button>
                ${compact ? "" : `<button class="btn small danger" type="button" data-delete="${item.id}">${icon("trash")} Eliminar</button>`}
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function statusBadge(paid) {
  return `<span class="badge ${paid ? "paid" : "pending"}">${paid ? "Pagado" : "Pendiente"}</span>`;
}

function typeBadge(type) {
  const value = typeValue(type);
  return `<span class="badge type-${value}">${typeLabel(value)}</span>`;
}

function movementTable(items, compact = false, options = {}) {
  if (!items.length) return `<div class="empty-state">No hay movimientos para mostrar.</div>`;
  return `
    <div class="table-wrap ${options.className || ""}">
      <table>
        <thead><tr><th>Fecha</th><th>Concepto</th><th>Categoría</th><th>Tipo</th><th>Cantidad</th><th>Estado</th><th>Acciones</th></tr></thead>
        <tbody>
          ${items.map((item) => `
            <tr>
              <td>${item.fecha || "-"}</td>
              <td>${item.concepto}</td>
              <td>${item.tipoGasto}</td>
              <td>${typeBadge(item.tipoRegistro)}</td>
              <td class="amount">${money(item.cantidad)}</td>
              <td>${statusBadge(item.pagado)}</td>
              <td>
                <button class="btn small" type="button" data-edit="${item.id}">${icon("edit")} Editar</button>
                ${compact ? "" : `<button class="btn small danger" type="button" data-delete="${item.id}">${icon("trash")} Eliminar</button>`}
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function movementTable(items, compact = false, options = {}) {
  if (!items.length) return `<div class="empty-state">No hay movimientos para mostrar.</div>`;
  return `
    <div class="table-wrap ${options.className || ""}">
      <table>
        <thead><tr><th>Ejercicio</th><th>Fecha</th><th>Concepto</th><th>Categoría</th><th>Cantidad</th><th>Tipo</th><th>Estado</th><th>Acciones</th></tr></thead>
        <tbody>
          ${items.map((item) => `
            <tr>
              <td>${item.ejercicio || "-"}</td>
              <td>${item.fecha || "-"}</td>
              <td>${item.concepto}</td>
              <td>${item.tipoGasto}</td>
              <td class="amount">${money(item.cantidad)}</td>
              <td>${typeBadge(item.tipoRegistro)}</td>
              <td>${statusBadge(item.pagado)}</td>
              <td>
                <button class="btn small" type="button" data-edit="${item.id}">${icon("edit")} Editar</button>
                ${compact ? "" : `<button class="btn small danger" type="button" data-delete="${item.id}">${icon("trash")} Eliminar</button>`}
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

const dataColumnLabels = {
  ejercicio: "Ejercicio",
  fecha: "Fecha",
  concepto: "Concepto",
  tipoGasto: "Categoría",
  cantidad: "Cantidad",
  tipoRegistro: "Tipo",
  estado: "Estado",
};

function dataMovementRows() {
  const query = normalizeRuleText(state.dataSearch);
  const filters = state.dataFilters || {};
  const columnValue = (item, key) => {
    if (key === "cantidad") return money(item.cantidad);
    if (key === "estado") return item.pagado ? "Pagado" : "Pendiente";
    if (key === "tipoRegistro") return typeLabel(item.tipoRegistro);
    return item[key] ?? "";
  };
  const searched = movements.filter((item) => {
    const haystack = normalizeRuleText([
      item.ejercicio,
      item.fecha,
      item.concepto,
      item.tipoGasto,
      item.cantidad,
      typeLabel(item.tipoRegistro),
      item.pagado ? "Pagado" : "Pendiente",
    ].join(" "));
    if (query && !haystack.includes(query)) return false;
    return Object.entries(filters).every(([key, value]) => {
      const needle = normalizeRuleText(value);
      if (!needle) return true;
      return normalizeRuleText(columnValue(item, key)).includes(needle);
    });
  });
  const dir = state.dataSortDir === "asc" ? 1 : -1;
  const key = state.dataSortKey;
  return [...searched].sort((a, b) => {
    const value = (item) => {
      if (key === "cantidad") return Number(item.cantidad) || 0;
      if (key === "estado") return item.pagado ? "Pagado" : "Pendiente";
      if (key === "tipoRegistro") return typeLabel(item.tipoRegistro);
      return String(item[key] ?? "").toLocaleLowerCase("es");
    };
    const av = value(a);
    const bv = value(b);
    if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
    return String(av).localeCompare(String(bv), "es", { numeric: true, sensitivity: "base" }) * dir;
  });
}

function movementTable(items, compact = false, options = {}) {
  const isDataTable = options.className?.includes("data-table-scroll");
  if (!items.length && !isDataTable) return `<div class="empty-state">No hay movimientos para mostrar.</div>`;
  const columns = ["ejercicio", "fecha", "concepto", "tipoGasto", "cantidad", "tipoRegistro", "estado"];
  const header = isDataTable
    ? columns.map((key) => `
        <th>
          <button class="data-sort-button" type="button" data-data-sort="${key}">
            ${dataColumnLabels[key]}${state.dataSortKey === key ? `<span>${state.dataSortDir === "asc" ? "▲" : "▼"}</span>` : ""}
          </button>
          <input class="input data-column-filter" data-data-filter="${key}" value="${escapeHtml(state.dataFilters?.[key] || "")}" placeholder="Filtrar">
        </th>
      `).join("") + `<th>Acciones</th>`
    : `<th>Ejercicio</th><th>Fecha</th><th>Concepto</th><th>Categoría</th><th>Cantidad</th><th>Tipo</th><th>Estado</th><th>Acciones</th>`;
  return `
    <div class="table-wrap ${options.className || ""} ${isDataTable ? "data-table" : ""}">
      <table>
        <thead><tr>${header}</tr></thead>
        <tbody>
          ${items.length ? items.map((item) => `
            <tr>
              <td>${item.ejercicio || "-"}</td>
              <td>${item.fecha || "-"}</td>
              <td class="truncate-cell" title="${escapeHtml(item.concepto || "")}">${item.concepto}</td>
              <td class="truncate-cell" title="${escapeHtml(item.tipoGasto || "")}">${item.tipoGasto}</td>
              <td class="amount">${money(item.cantidad)}</td>
              <td>${typeBadge(item.tipoRegistro)}</td>
              <td>${statusBadge(item.pagado)}</td>
              <td class="action-cell">
                <button class="btn icon-only small" type="button" data-edit="${item.id}" aria-label="Editar movimiento" title="Editar">${icon("edit")}</button>
                ${compact ? "" : `<button class="btn icon-only small danger" type="button" data-delete="${item.id}" aria-label="Eliminar movimiento" title="Eliminar">${icon("trash")}</button>`}
              </td>
            </tr>
          `).join("") : `<tr><td colspan="8" class="${options.emptyUpload ? "data-empty-upload-cell" : "data-no-results"}">${options.emptyUpload ? csvDropZone() : "No hay movimientos para mostrar."}</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}

function csvDropZone() {
  return `
    <div class="csv-drop-zone" data-action="upload-file" data-format="csv" data-csv-drop tabindex="0" role="button" aria-label="Cargar CSV arrastrando o seleccionando archivo">
      <div class="csv-drop-icon">${icon("asset:assets/ui-icons/importar.png")}</div>
      <div>
        <strong>Arrastra aquí tu archivo CSV</strong>
        <p>O haz clic para seleccionarlo desde tu equipo.</p>
      </div>
      <span class="btn small">Subir CSV</span>
    </div>
  `;
}

function comparisonPage() {
  state.actualYear = state.budgetYear;
  state.year = state.budgetYear;
  const rows = compareRows(state.compareA, state.compareB, { category: "Todas", status: "Todos", type: state.compareType });
  const barsRows = compareRows(state.compareA, state.compareB, {
    category: state.compareCategory,
    status: state.compareStatus,
    type: state.compareType,
    period: comparePeriodRange(),
  });
  const insights = comparisonInsights(rows);
  const budgetData = budgetTrackingData();
  return `
    <section class="page">
      ${commonHeader("Comparativa de ejercicios", "Compara liquidaciones, presupuestos y variaciones por categoria")}
      ${budgetTrackingPanel(budgetData)}
      <div class="panel comparison-bars-panel">
        <div class="panel-title compare-panel-title">
          <div><h2>Barras agrupadas por categoría</h2><p>${state.compareA} frente a ${state.compareB}</p></div>
          <div class="compare-panel-filters">
            <label class="field"><span>Ejercicio A</span><select class="select" data-bind="compareA">${selectOptions(allYears(), state.compareA)}</select></label>
            <label class="field"><span>Ejercicio B</span><select class="select" data-bind="compareB">${selectOptions(allYears(), state.compareB)}</select></label>
            <label class="field"><span>Tipo</span><select class="select" data-bind="compareType">${selectOptions(["Presupuesto", "Gasto", "Ingreso"], state.compareType)}</select></label>
            <label class="field wide-filter"><span>Categoria</span><select class="select" data-bind="compareCategory">${selectOptions(["Todas", ...Object.keys(categories)], state.compareCategory)}</select></label>
            <label class="field"><span>Estado</span><select class="select" data-bind="compareStatus">${selectOptions(["Todos", "Pagados", "Pendientes"], state.compareStatus)}</select></label>
            <label class="field"><span>Periodo</span><select class="select" data-bind="comparePeriod">${selectOptions(["Mensual", "Trimestral", "Semestral", "Anual", "Rango de fechas"], state.comparePeriod)}</select></label>
            <label class="field compact-field"><span>Inicio periodo</span><input class="input" type="date" data-bind="compareFrom" value="${state.compareFrom}"></label>
            <label class="field compact-field"><span>Fin periodo</span><input class="input" type="date" ${state.comparePeriod === "Rango de fechas" ? `data-bind="compareTo" value="${state.compareTo}"` : `value="${comparePeriodRange().to}" disabled`}></label>
          </div>
        </div>
        <div class="bar-chart">
          ${barsRows.map((row) => {
            const meta = categoryMeta(row.name);
            return `
              <div class="compare-row" style="--category:${meta.color}">
                <strong>${row.name}</strong>
                <div class="compare-bars">
                  <div class="compare-bar" title="${state.compareA}: ${money(row.a)}"><div class="compare-fill" style="width:${row.a / comparisonMax(barsRows) * 100}%"></div></div>
                  <div class="compare-bar" title="${state.compareB}: ${money(row.b)}"><div class="compare-fill alt" style="width:${row.b / comparisonMax(barsRows) * 100}%"></div></div>
                </div>
                <div class="amount">${money(row.diff)}<br><span class="metric-label">${pct(row.percent)}</span></div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
      <div class="insight-grid">
        ${insightCard("Suben", insights.up, "No hay subidas relevantes.")}
        ${insightCard("Bajan", insights.down, "No hay bajadas relevantes.")}
        ${insightCard("Estables", insights.stable, "No hay categorías estables.")}
        ${summaryCard("Diferencia total", money(insights.totalDiff), `${pct(insights.totalPct)} respecto a ${state.compareA}`, "compare", "#2563eb")}
      </div>
      <div class="panel" style="margin-top:18px">
        <div class="panel-title"><div><h2>Tabla comparativa</h2><p>Detalle económico preparado para añadir al informe</p></div></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Categoría</th><th>${state.compareA}</th><th>${state.compareB}</th><th>Diferencia</th><th>Variación</th></tr></thead>
            <tbody>${rows.map((row) => `<tr><td>${row.name}</td><td>${money(row.a)}</td><td>${money(row.b)}</td><td class="amount">${money(row.diff)}</td><td>${pct(row.percent)}</td></tr>`).join("")}</tbody>
          </table>
        </div>
      </div>
    </section>
  `;
}

function comparisonBarsPanel(rows) {
  const max = comparisonMax(rows);
  const period = comparePeriodRange();
  return `
    <div class="panel comparison-bars-panel">
      <div class="panel-title compare-panel-title">
        <div><h2>Barras agrupadas por categoría</h2><p>${state.compareA} frente a ${state.compareB}</p></div>
        <div class="compare-panel-filters">
          <label class="field"><span>Ejercicio A</span><select class="select" data-bind="compareA">${selectOptions(allYears(), state.compareA)}</select></label>
          <label class="field"><span>Ejercicio B</span><select class="select" data-bind="compareB">${selectOptions(allYears(), state.compareB)}</select></label>
          <label class="field"><span>Tipo</span><select class="select" data-bind="compareType">${selectOptions(["Presupuesto", "Gasto", "Ingreso"], state.compareType)}</select></label>
          <label class="field wide-filter"><span>Categoria</span><select class="select" data-bind="compareCategory">${selectOptions(["Todas", ...Object.keys(categories)], state.compareCategory)}</select></label>
          <label class="field"><span>Estado</span><select class="select" data-bind="compareStatus">${selectOptions(["Todos", "Pagados", "Pendientes"], state.compareStatus)}</select></label>
          <label class="field"><span>Periodo</span><select class="select" data-bind="comparePeriod">${selectOptions(["Mensual", "Trimestral", "Semestral", "Anual", "Rango de fechas"], state.comparePeriod)}</select></label>
          <label class="field compact-field"><span>Inicio periodo</span><input class="input" type="date" data-bind="compareFrom" value="${state.compareFrom}"></label>
          <label class="field compact-field"><span>Fin periodo</span><input class="input" type="date" ${state.comparePeriod === "Rango de fechas" ? `data-bind="compareTo" value="${state.compareTo}"` : `value="${period.to}" disabled`}></label>
        </div>
      </div>
      <div class="bar-chart">
        ${rows.map((row) => {
          const meta = categoryMeta(row.name);
          return `
            <div class="compare-row" style="--category:${meta.color}">
              <strong>${row.name}</strong>
              <div class="compare-bars">
                <div class="compare-bar" title="${state.compareA}: ${money(row.a)}"><div class="compare-fill" style="width:${row.a / max * 100}%"></div></div>
                <div class="compare-bar" title="${state.compareB}: ${money(row.b)}"><div class="compare-fill alt" style="width:${row.b / max * 100}%"></div></div>
              </div>
              <div class="amount">${money(row.diff)}<br><span class="metric-label">${pct(row.percent)}</span></div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function budgetTrackingData() {
  const threshold = Number(state.alertThreshold) || 10;
  const period = budgetPeriodRange();
  const factor = period.factor;
  const budgetItems = movements.filter((item) => cleanExercise(item.ejercicio) === cleanExercise(state.budgetYear) && typeValue(item.tipoRegistro) === "presupuesto");
  const actualItems = movements.filter((item) => {
    if (cleanExercise(item.ejercicio) !== cleanExercise(state.actualYear) || typeValue(item.tipoRegistro) !== "gasto") return false;
    return isDateInRange(item.fecha, period.from, period.to);
  });
  const budgets = groupByCategory(budgetItems);
  const actuals = groupByCategory(actualItems);
  const names = categoryOrder.filter((name) => {
    return budgets.some((row) => row.name === name) || actuals.some((row) => row.name === name);
  });
  const rows = names.map((name) => {
    const budget = budgets.find((row) => row.name === name)?.total || 0;
    const actual = actuals.find((row) => row.name === name)?.expenses || 0;
    const expected = budget * factor;
    const diff = actual - expected;
    const deviation = expected ? (diff / expected) * 100 : actual ? 100 : 0;
    const status = budgetAlertStatus(deviation, threshold);
    return { name, budget, expected, actual, diff, deviation, status };
  });
  const totalBudget = rows.reduce((sum, row) => sum + row.budget, 0);
  const totalExpected = rows.reduce((sum, row) => sum + row.expected, 0);
  const totalActual = rows.reduce((sum, row) => sum + row.actual, 0);
  const totalDiff = totalActual - totalExpected;
  const totalDeviation = totalExpected ? (totalDiff / totalExpected) * 100 : 0;
  const alerts = rows.filter((row) => row.status.level === "alerta" || row.status.level === "vigilar").sort((a, b) => b.deviation - a.deviation);
  return { rows, alerts, totalBudget, totalExpected, totalActual, totalDiff, totalDeviation, threshold, factor, period };
}

function periodRange(periodName, fromValue, toValue) {
  const start = parseLocalDate(fromValue);
  if (!start) return { from: "", to: "", factor: 0 };
  if (periodName === "Mensual") {
    const end = new Date(start.getFullYear(), start.getMonth() + 1, start.getDate() - 1);
    return { from: fromValue, to: formatLocalDate(end), factor: 1 / 12 };
  }
  if (periodName !== "Rango de fechas") {
    const months = periodName === "Trimestral" ? 3 : periodName === "Anual" ? 12 : 6;
    const end = new Date(start.getFullYear(), start.getMonth() + months, start.getDate() - 1);
    return { from: formatLocalDate(start), to: formatLocalDate(end), factor: months / 12 };
  }
  const end = parseLocalDate(toValue);
  if (!start || !end || end < start) return { from: fromValue, to: toValue, factor: 0 };
  const days = Math.floor((end - start) / 86400000) + 1;
  return { from: fromValue, to: toValue, factor: Math.min(Math.max(days / 365, 0), 1) };
}

function budgetPeriodRange() {
  return periodRange(state.budgetPeriod, state.budgetFrom, state.budgetTo);
}

function comparePeriodRange() {
  return periodRange(state.comparePeriod, state.compareFrom, state.compareTo);
}

function parseLocalDate(value) {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day);
}

function formatLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isDateInRange(value, from, to) {
  const date = parseLocalDate(value);
  const start = parseLocalDate(from);
  const end = parseLocalDate(to);
  if (!date || !start || !end) return false;
  return date >= start && date <= end;
}

function budgetAlertStatus(deviation, threshold) {
  if (deviation > threshold * 2) return { level: "alerta", label: "Alerta" };
  if (deviation > threshold) return { level: "vigilar", label: "Vigilar" };
  if (deviation < -threshold) return { level: "ahorro", label: "Ahorro" };
  return { level: "normal", label: "Normal" };
}

function signedMoney(value) {
  const prefix = value > 0 ? "+" : value < 0 ? "-" : "";
  return `${prefix}${money(Math.abs(value))}`;
}

function signedPct(value) {
  const prefix = value > 0 ? "+" : "";
  return `${prefix}${pct(value)}`;
}

function budgetTrackingPanel(data) {
  return `
    <section class="budget-panel">
      <div class="budget-head">
        <div>
          <h2>Seguimiento de presupuesto por categorías</h2>
          <p>Compara el presupuesto asignado con el gasto o factura del periodo y detecta sobreconsumos.</p>
        </div>
        <div class="budget-controls">
          <label class="field"><span>Ejercicio</span><select class="select" data-bind="budgetYear">${selectOptions(allYears(), state.budgetYear)}</select></label>
          <label class="field"><span>Periodo</span><select class="select" data-bind="budgetPeriod">${selectOptions(["Mensual", "Trimestral", "Semestral", "Anual", "Rango de fechas"], state.budgetPeriod)}</select></label>
          <label class="field compact-field"><span>Inicio periodo</span><input class="input" type="date" data-bind="budgetFrom" value="${data.period.from || state.budgetFrom}"></label>
          <label class="field compact-field"><span>Fin periodo</span><input class="input" type="date" ${state.budgetPeriod === "Rango de fechas" ? `data-bind="budgetTo" value="${state.budgetTo}"` : `value="${data.period.to}" disabled`}></label>
          <label class="field compact-field"><span>Umbral</span><div class="threshold-stepper"><button type="button" data-threshold-step="-1" aria-label="Reducir umbral">-</button><input class="input" type="number" min="0" max="100" data-bind="alertThreshold" value="${state.alertThreshold}"><button type="button" data-threshold-step="1" aria-label="Aumentar umbral">+</button></div></label>
        </div>
      </div>
      <div class="budget-summary">
        ${summaryCard("Presupuesto anual", money(data.totalBudget), "100% del plan", "asset:assets/ui-icons/presupuesto-anual.png", "#2563eb")}
        ${summaryCard("Gasto / factura actual", money(data.totalActual), `${pct(data.totalBudget ? data.totalActual / data.totalBudget * 100 : 0)} del presupuesto`, "asset:assets/ui-icons/barras-subida.png", "#16a34a")}
        ${summaryCard("Esperado periodo", money(data.totalExpected), `${pct(data.factor * 100)} del plan anual`, "asset:assets/ui-icons/calendario-euro.png", "#7c3aed")}
        ${summaryCard("Desviación global", signedPct(data.totalDeviation), `${signedMoney(data.totalDiff)} vs. esperado`, "asset:assets/ui-icons/informe-pastel.png", data.totalDeviation > data.threshold ? "#f97316" : "#16a34a")}
      </div>
      <div class="budget-layout">
        <div class="budget-table">
          <div class="budget-table-head">
            <span>Categoria</span>
            <span>Presupuesto</span>
            <span>Esperado</span>
            <span>Gasto actual</span>
            <span>Desviación</span>
            <span>%</span>
            <span>Medidor</span>
            <span>Estado</span>
          </div>
          <div class="budget-table-body">
            ${data.rows.map((row) => budgetTrackingRow(row)).join("")}
          </div>
          <div class="budget-foot">Importes en euros. Desviación = gasto actual - esperado del periodo seleccionado.</div>
        </div>
        <aside class="budget-alerts">
          <div class="budget-alert-title">
            <div>${icon("pending")}<h3>Alertas</h3></div>
            <span>${data.alerts.length}</span>
          </div>
          <p>Categorias por encima del umbral de desviacion (+${numberFmt(data.threshold)}%).</p>
          <div class="budget-alert-list">
            ${data.alerts.map((row) => budgetAlertCard(row)).join("") || `<div class="empty-alert">No hay sobreconsumos relevantes.</div>`}
          </div>
          <div class="budget-legend">
            <h3>Leyenda medidor</h3>
            ${budgetGauge(0, "legend-gauge")}
            <div><span class="legend-dot normal"></span>Dentro del rango</div>
            <div><span class="legend-dot vigilar"></span>Desviación moderada</div>
            <div><span class="legend-dot alerta"></span>Desviación alta</div>
          </div>
        </aside>
      </div>
    </section>
  `;
}

function budgetTrackingRow(row) {
  const meta = categoryMeta(row.name);
  return `
    <div class="budget-row ${row.status.level}" style="--category:${meta.color}">
      <div class="budget-category" title="${row.name}"><span class="budget-icon">${icon(meta.icon)}</span><strong title="${row.name}">${row.name}</strong></div>
      <span>${money(row.budget)}</span>
      <span>${money(row.expected)}</span>
      <span>${money(row.actual)}</span>
      <span class="deviation ${row.diff > 0 ? "over" : row.diff < 0 ? "under" : ""}">${signedMoney(row.diff)}</span>
      <span class="deviation ${row.deviation > 0 ? "over" : row.deviation < 0 ? "under" : ""}">${signedPct(row.deviation)}</span>
      <span>${budgetGauge(row.deviation)}</span>
      <span><span class="status-pill ${row.status.level}">${row.status.label}</span></span>
    </div>
  `;
}

function budgetAlertCard(row) {
  const meta = categoryMeta(row.name);
  return `
    <article class="budget-alert-card" style="--category:${meta.color}">
      <div class="budget-alert-card-head">
        <span class="budget-icon">${icon(meta.icon)}</span>
        <strong>${row.name}</strong>
        <span>${signedPct(row.deviation)}</span>
      </div>
      <div class="budget-alert-card-body">
        <span>Desviación<br><strong>${signedMoney(row.diff)}</strong></span>
        <span>Gasto actual<br><strong>${money(row.actual)}</strong></span>
      </div>
    </article>
  `;
}

function budgetGauge(deviation, className = "") {
  const clamped = Math.max(-100, Math.min(100, deviation));
  const angle = (clamped / 100) * 90;
  const radians = angle * Math.PI / 180;
  const needleLength = 29;
  const x2 = 60 + Math.sin(radians) * needleLength;
  const y2 = 60 - Math.cos(radians) * needleLength;
  return `
    <svg class="budget-gauge ${className}" viewBox="0 0 120 74" role="img" aria-label="Desviación ${signedPct(deviation)}">
      <path d="${gaugeArcPath(-90, 0)}" class="gauge-arc normal"></path>
      <path d="${gaugeArcPath(0, 60 / 100 * 90)}" class="gauge-arc vigilar"></path>
      <path d="${gaugeArcPath(60 / 100 * 90, 90)}" class="gauge-arc alerta"></path>
      <line x1="60" y1="60" x2="${x2}" y2="${y2}" class="gauge-needle"></line>
      <circle cx="60" cy="60" r="4" class="gauge-center"></circle>
      <text x="60" y="72" text-anchor="middle">${signedPct(deviation)}</text>
    </svg>
  `;
}

function gaugeArcPath(startAngle, endAngle) {
  const radius = 42;
  const start = gaugePoint(startAngle, radius);
  const end = gaugePoint(endAngle, radius);
  const largeArc = Math.abs(endAngle - startAngle) > 180 ? 1 : 0;
  return `M${start.x} ${start.y} A${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y}`;
}

function gaugePoint(angle, radius) {
  const radians = angle * Math.PI / 180;
  return {
    x: 60 + Math.sin(radians) * radius,
    y: 60 - Math.cos(radians) * radius,
  };
}

function comparisonMax(rows) {
  return Math.max(...rows.map((row) => Math.max(row.a, row.b)), 1);
}

function compareRows(aYear, bYear, options = {}) {
  const category = options.category ?? state.compareCategory;
  const status = options.status ?? state.compareStatus;
  const type = options.type ?? state.compareType;
  const period = options.period || null;
  const inPeriod = (item) => !period || isDateInRange(item.fecha, period.from, period.to);
  const a = groupByCategory(filteredMovements({ year: aYear, category, status, type }).filter(inPeriod));
  const b = groupByCategory(filteredMovements({ year: bYear, category, status, type }).filter(inPeriod));
  const names = [...new Set([...a.map((row) => row.name), ...b.map((row) => row.name)])];
  const valueForType = (row) => {
    if (!row) return 0;
    const selectedType = typeValue(type);
    if (selectedType === "gasto") return row.expenses || 0;
    if (selectedType === "ingreso") return row.income || 0;
    return row.total || 0;
  };
  return names.map((name) => {
    const av = valueForType(a.find((row) => row.name === name));
    const bv = valueForType(b.find((row) => row.name === name));
    return { name, a: av, b: bv, diff: bv - av, percent: av ? ((bv - av) / av) * 100 : 0 };
  }).sort((x, y) => categoryRank(x.name) - categoryRank(y.name) || x.name.localeCompare(y.name));
}

function comparisonInsights(rows) {
  const totalA = rows.reduce((sum, row) => sum + row.a, 0);
  const totalB = rows.reduce((sum, row) => sum + row.b, 0);
  return {
    up: rows.filter((row) => row.diff > 100).slice(0, 4).map((row) => `${row.name} sube ${money(row.diff)} (${pct(row.percent)})`),
    down: rows.filter((row) => row.diff < -100).slice(0, 4).map((row) => `${row.name} baja ${money(Math.abs(row.diff))} (${pct(Math.abs(row.percent))})`),
    stable: rows.filter((row) => Math.abs(row.diff) <= 100).slice(0, 4).map((row) => `${row.name} se mantiene estable`),
    totalDiff: totalB - totalA,
    totalPct: totalA ? ((totalB - totalA) / totalA) * 100 : 0,
  };
}

function insightCard(title, rows, empty) {
  return `<article class="insight-card card"><h3>${title}</h3><div class="insight-list">${(rows.length ? rows : [empty]).map((row) => `<div>${row}</div>`).join("")}</div></article>`;
}

function quotasPage() {
  let rows = properties.filter((item) => item.ejercicio === state.budgetYear);
  if (state.quotaType !== "Todos") rows = rows.filter((item) => item.tipo === state.quotaType.toLowerCase());
  if (state.quotaSearch) rows = rows.filter((item) => item.propiedad.toLowerCase().includes(state.quotaSearch.toLowerCase()));
  const totalAnnual = rows.reduce((sum, item) => sum + item.cuotaAnual, 0);
  const monthly = rows.reduce((sum, item) => sum + item.cuotaMensual, 0);
  const avg = rows.length ? monthly / rows.length : 0;
  const max = rows.length ? Math.max(...rows.map((item) => item.cuotaMensual)) : 0;
  const min = rows.length ? Math.min(...rows.map((item) => item.cuotaMensual)) : 0;
  return `
    <section class="page">
      ${commonHeader("Cuotas y propiedades", "Consulta coeficientes, reparto y cuotas por propiedad", `
        <div class="filters">
          <label class="field"><span>Tipo</span><select class="select" data-bind="quotaType">${selectOptions(["Todos", "Vivienda", "Local", "Garaje"], state.quotaType)}</select></label>
          <label class="field"><span>Buscar</span><input class="input" data-bind="quotaSearch" value="${state.quotaSearch}" placeholder="Propiedad"></label>
        </div>
      `)}
      <div class="quota-summary">
        ${summaryCard("Presupuesto anual", money(totalAnnual), "Cuotas filtradas", "asset:assets/ui-icons/presupuesto-anual.png", "#f97316")}
        ${summaryCard("Cuota mensual total", money(monthly), "Suma mensual", "asset:assets/ui-icons/calendario-euro.png", "#16a34a")}
        ${summaryCard("Propiedades", String(rows.length), "Registros visibles", "asset:assets/ui-icons/edificio.png", "#2563eb")}
        ${summaryCard("Cuota media", money(avg), "Media mensual", "asset:assets/ui-icons/barras-umbral.png", "#7c3aed")}
        ${summaryCard("Mayor cuota", money(max), "Importe mensual", "asset:assets/ui-icons/barras-subida.png", "#ec4899")}
        ${summaryCard("Menor cuota", money(min), "Importe mensual", "asset:assets/ui-icons/barras-bajada.png", "#0faba9")}
      </div>
      <div class="dashboard-main" style="margin-top:18px">
        <div class="panel">
          <div class="panel-title"><div><h2>Tabla de propiedades</h2><p>Coeficiente, cuota mensual y anual</p></div></div>
          <div class="table-wrap">
            ${rows.length ? `<table>
              <thead><tr><th>Propiedad</th><th>Tipo</th><th>Coeficiente</th><th>Cuota mensual</th><th>Cuota anual</th></tr></thead>
              <tbody>${rows.map((item) => `<tr><td>${item.propiedad}</td><td>${item.tipo}</td><td>${numberFmt(item.coeficiente)}%</td><td class="amount">${money(item.cuotaMensual)}</td><td>${money(item.cuotaAnual)}</td></tr>`).join("")}</tbody>
            </table>` : `<div class="empty-state">No hay propiedades cargadas.</div>`}
          </div>
        </div>
        <div class="panel">
          <div class="panel-title"><div><h2>Ranking de cuotas</h2><p>Cuotas mensuales más altas</p></div></div>
          ${quotaBars(rows)}
        </div>
      </div>
    </section>
  `;
}

function quotaBars(rows) {
  if (!rows.length) return `<div class="empty-state">No hay cuotas para mostrar.</div>`;
  const sorted = [...rows].sort((a, b) => b.cuotaMensual - a.cuotaMensual).slice(0, 6);
  const max = Math.max(...sorted.map((item) => item.cuotaMensual), 1);
  return `<div class="ranking-list">${sorted.map((item, index) => `
    <div class="ranking-row" style="--category:#2563eb">
      <div class="ranking-pos">${index + 1}</div>
      <div class="ranking-icon">${icon("asset:assets/ui-icons/vivienda.png")}</div>
      <div><div class="ranking-name">${item.propiedad}</div><div class="ranking-meta"><div class="ranking-fill" style="width:${item.cuotaMensual / max * 100}%"></div></div></div>
      <div class="ranking-amount">${money(item.cuotaMensual)}<span>${item.tipo}</span></div>
    </div>`).join("")}</div>`;
}

function reportPage() {
  const data = totals(filteredMovements());
  return `
    <section class="page">
      ${commonHeader("Generar informe", "Informe visual, compartible y preparado para exportar", `
        <div class="header-actions">
          <button class="btn primary" type="button" data-action="export-pdf">${icon("asset:assets/ui-icons/pdf.png")} Exportar PDF</button>
          <button class="btn" type="button" data-action="copy-summary">${icon("copy")} Copiar resumen</button>
        </div>
      `)}
      <div class="report-layout">
        <div class="panel report-options-panel">
          <div class="panel-title"><div><h2>Opciones del informe</h2><p>Activa las secciones que quieres incluir</p></div></div>
          <div class="report-options-top">
            ${yearSelector()}
            ${typeSelector()}
            ${statusSelector()}
          </div>
          <div class="form-grid">
            ${Object.entries(state.reportOptions).map(([key, value]) => `
              <div class="checkbox-wrapper-46">
                <input class="inp-cbx" id="report-${key}" type="checkbox" data-report="${key}" ${value ? "checked" : ""}>
                <label class="cbx" for="report-${key}"><span>
                  <svg width="12" height="10" viewBox="0 0 12 10">
                    <polyline points="1.5 6 4.5 9 10.5 1"></polyline>
                  </svg>
                </span><span>${reportLabel(key)}</span></label>
              </div>
            `).join("")}
          </div>
        </div>
        ${reportPreview(data)}
      </div>
    </section>
  `;
}

function reportLabel(key) {
  return ({
    resumen: "Incluir resumen ejecutivo",
    distribucion: "Incluir gráfico de distribución",
    ranking: "Incluir ranking",
    categorias: "Incluir tarjetas por categoría",
    comparativa: "Incluir comparativa",
    detalle: "Incluir detalle de movimientos",
    cuotas: "Incluir cuotas y propiedades",
  })[key];
}

function reportPreview(data) {
  return `
    <article class="report-preview" id="report-preview">
      <div class="report-cover">
        <p>Informe económico visual</p>
        <h2>${dashboardTitle}</h2>
        <p>Ejercicio ${state.year} · Generado el ${new Date().toLocaleDateString("es-ES")}</p>
      </div>
      <div class="report-body">
        ${state.reportOptions.resumen ? `<section><h3>Resumen ejecutivo</h3><div class="report-metrics">
          <div class="mini-metric"><span>Total</span><strong>${money(data.total)}</strong></div>
          <div class="mini-metric"><span>Pagado</span><strong>${money(data.paid)}</strong></div>
          <div class="mini-metric"><span>Pendiente</span><strong>${money(data.pending)}</strong></div>
          <div class="mini-metric"><span>Mayor partida</span><strong>${data.top.name}</strong></div>
        </div></section>` : ""}
        ${state.reportOptions.distribucion ? `<section><h3>Distribución del gasto</h3>${donutChart(data.grouped, data.total)}</section>` : ""}
        ${state.reportOptions.ranking ? `<section class="report-page-break"><h3>Ranking de partidas</h3>${rankingList(topCategories(data.grouped, 6), data.total)}</section>` : ""}
        ${state.reportOptions.categorias ? `<section><h3>Categorías principales</h3>${categoryGrid(data.grouped.slice(0, 6), data.total, { interactive: false })}</section>` : ""}
        ${state.reportOptions.comparativa ? `<section><h3>Comparativa</h3><p>${autoSummaryText(data)}</p></section>` : ""}
        ${state.reportOptions.detalle ? `<section><h3>Detalle técnico</h3>${movementTable(filteredMovements())}</section>` : ""}
        ${state.reportOptions.cuotas ? `<section><h3>Cuotas y propiedades</h3><p>${properties.length ? `La cuota media mensual de las propiedades cargadas es ${money(properties.reduce((sum, item) => sum + item.cuotaMensual, 0) / properties.length)}.` : "No hay propiedades cargadas."}</p></section>` : ""}
        <section><h3>Conclusión automática</h3><p>${autoSummaryText(data)}</p></section>
      </div>
    </article>
  `;
}

function autoSummaryText(data) {
  return `El ejercicio ${state.year} suma ${money(data.total)} en ${data.movements} registros. La mayor partida es ${data.top.name}, con ${money(data.top.total)}. El pago acumulado representa ${pct(data.paidPct)} del total y el pendiente queda en ${pct(data.pendingPct)}.`;
}

function legacyDataPage() {
  return `
    <section class="page">
      ${commonHeader("Datos", "Carga, edita y normaliza movimientos económicos", `
        <div class="header-actions">
          <button class="btn" type="button" data-action="fake-upload">${icon("asset:assets/ui-icons/importar.png")} Subir PDF</button>
          <button class="btn" type="button" data-action="fake-upload">${icon("asset:assets/ui-icons/importar.png")} Subir Excel</button>
          <button class="btn" type="button" data-action="fake-upload">${icon("asset:assets/ui-icons/importar.png")} Subir CSV</button>
          <button class="btn primary" type="button" data-action="new-movement">${icon("plus")} Añadir manualmente</button>
        </div>
      `)}
      <div class="dashboard-main">
        <div class="panel">
          <div class="panel-title"><div><h2>Datos cargados</h2><p>Movimientos editables del prototipo</p></div></div>
          ${movementTable(movements)}
        </div>
        <div class="panel">
          <div class="panel-title"><div><h2>Normalización</h2><p>Reglas para mapear conceptos contables a categorías visuales</p></div></div>
          <div class="rules">
            ${rules.map(([from, to]) => `<div class="rule-row"><strong>${from}</strong><span>se clasifica como</span><strong>${to}</strong></div>`).join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}

function legacyDataPageContent() {
  return `
    <div class="data-grid data-page-content">
      <div class="panel data-panel">
        <div class="panel-title">
          <div><h2>Datos cargados</h2><p>Movimientos editables del prototipo</p></div>
          <button class="btn danger" type="button" data-action="reset-data">Limpiar</button>
        </div>
        ${movementTable(movements, false, { className: "data-table-scroll" })}
      </div>
      <div class="panel data-panel">
        <div class="panel-title">
          <div><h2>Normalización</h2><p>Reglas editables para mapear conceptos a categorías visuales</p></div>
          <div class="panel-actions">
            <button class="btn" type="button" data-action="sync-rules">${icon("refresh")} Detectar conceptos</button>
            <button class="btn primary" type="button" data-action="add-rule">${icon("plus")} Añadir regla</button>
          </div>
        </div>
        ${normalizationRulesPanel()}
      </div>
    </div>
  `;
}

function legacyNormalizationRulesPanel() {
  if (!rules.length) return `<div class="empty-state data-empty">No hay reglas de normalización.</div>`;
  return `
    <div class="rules data-rules-scroll">
      ${rules.map(([from, to], index) => `
        <div class="rule-row">
          <label class="sr-only" for="rule-text-${index}">Texto detectado</label>
          <input class="input" id="rule-text-${index}" value="${escapeHtml(from)}" data-rule-text="${index}" placeholder="Texto detectado">
          <span>se clasifica como</span>
          <label class="sr-only" for="rule-category-${index}">Categoría asignada</label>
          <select class="select" id="rule-category-${index}" data-rule-category="${index}">
            ${selectOptions(Object.keys(categories), normalizeCategoryName(to))}
          </select>
          <button class="btn small danger" type="button" data-rule-delete="${index}" aria-label="Eliminar regla">${icon("trash")} Eliminar</button>
        </div>
      `).join("")}
    </div>
  `;
}

function legacyDataPageWithContent() {
  return `
    <section class="page">
      ${commonHeader("Datos", "Carga, edita y normaliza movimientos económicos", `
        <div class="header-actions">
          <button class="btn" type="button" data-action="upload-file" data-format="pdf">${icon("asset:assets/ui-icons/importar.png")} Subir PDF</button>
          <button class="btn" type="button" data-action="upload-file" data-format="excel">${icon("asset:assets/ui-icons/importar.png")} Subir Excel</button>
          <button class="btn" type="button" data-action="upload-file" data-format="csv">${icon("asset:assets/ui-icons/importar.png")} Subir CSV</button>
          <button class="btn primary" type="button" data-action="new-movement">${icon("plus")} Añadir manualmente</button>
        </div>
      `)}
      ${dataPageContent()}
    </section>
  `;
}

function dataPageContent() {
  return `
    <div class="data-grid data-page-content">
      <div class="panel data-panel">
        <div class="panel-title">
          <div><h2>Datos cargados</h2><p>Movimientos editables del prototipo</p></div>
          <button class="btn danger" type="button" data-action="reset-data">Limpiar</button>
        </div>
        ${movementTable(movements, false, { className: "data-table-scroll" })}
      </div>
      <div class="panel data-panel">
        <div class="panel-title">
          <div><h2>Normalización</h2><p>Reglas editables para mapear conceptos a categorías visuales</p></div>
          <div class="panel-actions">
            <button class="btn" type="button" data-action="sync-rules">${icon("refresh")} Detectar conceptos</button>
            <button class="btn primary" type="button" data-action="add-rule">${icon("plus")} Añadir regla</button>
          </div>
        </div>
        ${normalizationRulesPanel()}
      </div>
    </div>
  `;
}

function normalizationRulesPanel() {
  if (!rules.length) return `<div class="empty-state data-empty">No hay reglas de normalización.</div>`;
  return `
    <div class="rules data-rules-scroll">
      ${rules.map(([from, to], index) => `
        <div class="rule-row">
          <label class="sr-only" for="rule-text-${index}">Texto detectado</label>
          <input class="input" id="rule-text-${index}" value="${escapeHtml(from)}" data-rule-text="${index}" placeholder="Texto detectado">
          <span>se clasifica como</span>
          <label class="sr-only" for="rule-category-${index}">Categoría asignada</label>
          <select class="select" id="rule-category-${index}" data-rule-category="${index}">
            ${selectOptions(Object.keys(categories), normalizeCategoryName(to))}
          </select>
          <button class="btn small danger" type="button" data-rule-delete="${index}" aria-label="Eliminar regla">${icon("trash")} Eliminar</button>
        </div>
      `).join("")}
    </div>
  `;
}

function normalizationRulesPanel() {
  const query = normalizeRuleText(state.normalizationSearch);
  const usedCategories = new Set(movements.map((item) => normalizeCategoryName(item.tipoGasto)));
  const unusedCategories = Object.keys(categories).filter((name) => !usedCategories.has(name));
  const visibleRules = rules
    .map(([from, to], index) => ({ from, to, index }))
    .filter(({ from, to }) => !query || normalizeRuleText(`${from} ${to}`).includes(query));
  const visibleUnused = unusedCategories.filter((name) => !query || normalizeRuleText(name).includes(query));
  if (!visibleRules.length && !visibleUnused.length) return `<div class="empty-state data-empty">No hay resultados para este filtro.</div>`;
  return `
    <div class="normalization-tools">
      <label class="field data-search-field"><span>Buscar</span><input class="input" data-bind="normalizationSearch" value="${escapeHtml(state.normalizationSearch)}" placeholder="Buscar regla o categoría"></label>
    </div>
    <div class="rules data-rules-scroll">
      ${visibleRules.map(({ from, to, index, matches }) => `
        <div class="rule-row">
          <label class="sr-only" for="rule-text-${index}">Texto detectado</label>
          <input class="input" id="rule-text-${index}" value="${escapeHtml(from)}" data-rule-text="${index}" placeholder="Texto detectado">
          <span>se clasifica como</span>
          <label class="sr-only" for="rule-category-${index}">Categoría asignada</label>
          <select class="select" id="rule-category-${index}" data-rule-category="${index}">
            ${selectOptions(Object.keys(categories), normalizeCategoryName(to))}
          </select>
          <button class="btn small danger" type="button" data-rule-delete="${index}" aria-label="Eliminar regla">${icon("trash")}</button>
        </div>
      `).join("")}
      ${visibleUnused.length ? `
        <div class="unused-category-title">Categorías sin movimientos</div>
        ${visibleUnused.map((name) => `
          <div class="rule-row unused-category-row">
            <input class="input" value="${escapeHtml(name)}" readonly>
            <span>sin movimientos</span>
            <strong>${categoryMeta(name).family}</strong>
            <span class="badge pending">Sin uso</span>
          </div>
        `).join("")}
      ` : ""}
    </div>
  `;
}

function dataPage() {
  return `
    <section class="page">
      ${commonHeader("Datos", "Carga, edita y normaliza movimientos económicos", `
        <div class="header-actions">
          <button class="btn" type="button" data-action="fake-upload">${icon("asset:assets/ui-icons/importar.png")} Subir PDF</button>
          <button class="btn" type="button" data-action="fake-upload">${icon("asset:assets/ui-icons/importar.png")} Subir Excel</button>
          <button class="btn" type="button" data-action="fake-upload">${icon("asset:assets/ui-icons/importar.png")} Subir CSV</button>
          <button class="btn primary" type="button" data-action="new-movement">${icon("plus")} Añadir manualmente</button>
        </div>
      `)}
      ${dataPageContent()}
    </section>
  `;
}

function dataPageContent() {
  return `
    <div class="data-grid data-page-content">
      <div class="panel data-panel">
        <div class="panel-title">
          <div><h2>Datos cargados</h2><p>Movimientos editables del prototipo</p></div>
          <button class="btn danger" type="button" data-action="reset-data">Limpiar</button>
        </div>
        ${movementTable(movements, false, { className: "data-table-scroll" })}
      </div>
      <div class="panel data-panel">
        <div class="panel-title">
          <div><h2>Normalización</h2><p>Reglas editables para mapear conceptos a categorías visuales</p></div>
          <div class="panel-actions">
            <button class="btn" type="button" data-action="sync-rules">${icon("refresh")} Detectar conceptos</button>
            <button class="btn primary" type="button" data-action="add-rule">${icon("plus")} Añadir regla</button>
          </div>
        </div>
        ${normalizationRulesPanel()}
      </div>
    </div>
  `;
}

function normalizationRulesPanel() {
  if (!rules.length) return `<div class="empty-state data-empty">No hay reglas de normalización.</div>`;
  return `
    <div class="rules data-rules-scroll">
      ${rules.map(([from, to], index) => `
        <div class="rule-row">
          <label class="sr-only" for="rule-text-${index}">Texto detectado</label>
          <input class="input" id="rule-text-${index}" value="${escapeHtml(from)}" data-rule-text="${index}" placeholder="Texto detectado">
          <span>se clasifica como</span>
          <label class="sr-only" for="rule-category-${index}">Categoría asignada</label>
          <select class="select" id="rule-category-${index}" data-rule-category="${index}">
            ${selectOptions(Object.keys(categories), normalizeCategoryName(to))}
          </select>
          <button class="btn small danger" type="button" data-rule-delete="${index}" aria-label="Eliminar regla">${icon("trash")} Eliminar</button>
        </div>
      `).join("")}
    </div>
  `;
}

function dataPage() {
  return `
    <section class="page">
      ${commonHeader("Datos", "Carga, edita y normaliza movimientos económicos", `
        <div class="header-actions">
          <button class="btn" type="button" data-action="upload-file" data-format="pdf">${icon("asset:assets/ui-icons/importar.png")} Subir PDF</button>
          <button class="btn" type="button" data-action="upload-file" data-format="excel">${icon("asset:assets/ui-icons/importar.png")} Subir Excel</button>
          <button class="btn" type="button" data-action="upload-file" data-format="csv">${icon("asset:assets/ui-icons/importar.png")} Subir CSV</button>
          <button class="btn primary" type="button" data-action="new-movement">${icon("plus")} Añadir manualmente</button>
        </div>
      `)}
      ${dataPageContent()}
    </section>
  `;
}

function render() {
  const views = {
    dashboard,
    categorias: categoriesPage,
    comparativa: comparisonPage,
    cuotas: quotasPage,
    informe: reportPage,
    datos: dataPage,
  };
  byId("app").innerHTML = shell(views[state.view]());
  bindEvents();
}

function categoryViewModel() {
  const items = filteredMovements();
  const rows = groupByCategory(items);
  const data = totals(items);
  const displayRows = categoryRowsForCards(rows, state.sort, state.family);
  const selectedName = displayRows.some((row) => row.name === state.selectedCategory) ? state.selectedCategory : displayRows[0]?.name;
  state.selectedCategory = selectedName || null;
  return { rows, data, selectedName };
}

function refreshCategoriesSection() {
  const gridPane = document.querySelector(".categories-grid-pane");
  const detailPanel = document.querySelector(".detail-panel");
  if (!gridPane || !detailPanel) {
    render();
    return;
  }
  const { rows, data, selectedName } = categoryViewModel();
  gridPane.innerHTML = categoryGrid(rows, data.total, { sortMode: state.sort, family: state.family, selectedName });
  detailPanel.innerHTML = inlineCategoryDetail(selectedName);
  bindCategoryControls(gridPane);
  bindEditControls(detailPanel);
}

function bindDataBindings(scope = document) {
  scope.querySelectorAll("[data-bind]").forEach((input) => {
    input.addEventListener("change", () => updateBinding(input));
    if (!["date", "month"].includes(input.type) && input.tagName !== "SELECT" && input.dataset.bind !== "alertThreshold") {
      input.addEventListener("input", () => updateBinding(input));
    }
  });
  bindThresholdControls(scope);
}

function bindThresholdControls(scope = document) {
  scope.querySelectorAll("[data-threshold-step]").forEach((button) => button.addEventListener("click", () => {
    const current = Number(state.alertThreshold) || 0;
    const step = Number(button.dataset.thresholdStep) || 0;
    state.alertThreshold = String(Math.min(100, Math.max(0, current + step)));
    if (state.view === "comparativa") {
      refreshBudgetSection();
      return;
    }
    render();
  }));
}

function refreshBudgetSection() {
  const panel = document.querySelector(".budget-panel");
  if (!panel) {
    render();
    return;
  }
  panel.outerHTML = budgetTrackingPanel(budgetTrackingData());
  bindDataBindings(document.querySelector(".budget-panel"));
}

function refreshComparisonBarsSection() {
  const panel = document.querySelector(".comparison-bars-panel");
  if (!panel) {
    render();
    return;
  }
  const rows = compareRows(state.compareA, state.compareB, {
    category: state.compareCategory,
    status: state.compareStatus,
    type: state.compareType,
    period: comparePeriodRange(),
  });
  panel.outerHTML = comparisonBarsPanel(rows);
  bindDataBindings(document.querySelector(".comparison-bars-panel"));
}

function refreshReportPreview() {
  const preview = document.querySelector(".report-preview");
  if (!preview) {
    render();
    return;
  }
  preview.outerHTML = reportPreview(totals(filteredMovements()));
  markReportPageBreaks();
}

function refreshDataSection() {
  const content = document.querySelector(".data-page-content");
  if (!content) {
    render();
    return;
  }
  const active = document.activeElement;
  const focusSelector = active?.dataset?.dataFilter
    ? `[data-data-filter="${active.dataset.dataFilter}"]`
    : active?.dataset?.bind
      ? `[data-bind="${active.dataset.bind}"]`
      : active?.dataset?.ruleText
        ? `[data-rule-text="${active.dataset.ruleText}"]`
        : active?.dataset?.ruleCategory
          ? `[data-rule-category="${active.dataset.ruleCategory}"]`
      : null;
  const selectionStart = active && "selectionStart" in active ? active.selectionStart : null;
  content.outerHTML = dataPageContent();
  const nextContent = document.querySelector(".data-page-content");
  bindDataBindings(nextContent);
  bindEditControls(nextContent);
  bindDeleteControls(nextContent);
  bindDataControls(nextContent);
  if (focusSelector) {
    const nextFocus = nextContent.querySelector(focusSelector);
    if (nextFocus) {
      nextFocus.focus();
      if (selectionStart !== null && "setSelectionRange" in nextFocus) {
        nextFocus.setSelectionRange(selectionStart, selectionStart);
      }
    }
  }
}

function markReportPageBreaks() {
  document.querySelectorAll("#report-preview .report-body section").forEach((section) => {
    const title = section.querySelector("h3")?.textContent.trim() || "";
    section.classList.toggle("report-page-break", title === "Ranking de partidas" || title.startsWith("Detalle t"));
  });
}

function bindEvents() {
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      state.view = button.dataset.view;
      state.mobileOpen = false;
      render();
    });
  });
  document.querySelectorAll("[data-action='toggle-menu']").forEach((button) => button.addEventListener("click", () => {
    state.mobileOpen = !state.mobileOpen;
    render();
  }));
  const reportButton = document.querySelector("[data-action='go-report']");
  if (reportButton) reportButton.addEventListener("click", () => {
    state.view = "informe";
    render();
  });
  bindDataBindings();
  bindCategoryControls();
  bindEditControls();
  bindDeleteControls();
  document.querySelectorAll("[data-report]").forEach((box) => box.addEventListener("change", () => {
    state.reportOptions[box.dataset.report] = box.checked;
    refreshReportPreview();
  }));
  bindDataControls();
  document.querySelectorAll("[data-action='export-pdf']").forEach((button) => button.addEventListener("click", () => {
    markReportPageBreaks();
    document.body.classList.add("print-report-only");
    const clearPrintMode = () => document.body.classList.remove("print-report-only");
    window.addEventListener("afterprint", clearPrintMode, { once: true });
    window.print();
    setTimeout(clearPrintMode, 2000);
    showToast("Se abrió la impresión sólo del informe económico visual.");
  }));
  document.querySelectorAll("[data-action='copy-summary']").forEach((button) => button.addEventListener("click", copySummary));
}

function bindCategoryControls(scope = document) {
  scope.querySelectorAll("[data-category]").forEach((button) => button.addEventListener("click", () => {
    state.selectedCategory = button.dataset.category;
    if (state.view === "dashboard") {
      state.view = "categorias";
      render();
      return;
    }
    if (state.view === "categorias") {
      refreshCategoriesSection();
      return;
    }
  }));
}

function bindEditControls(scope = document) {
  scope.querySelectorAll("[data-edit]").forEach((button) => button.addEventListener("click", () => openMovementEditor(button.dataset.edit)));
}

function bindDeleteControls(scope = document) {
  scope.querySelectorAll("[data-delete]").forEach((button) => button.addEventListener("click", () => openDeleteModal(button.dataset.delete)));
}

function legacyBindDataControls(scope = document) {
  scope.querySelectorAll("[data-action='fake-upload']").forEach((button) => button.addEventListener("click", () => {
    syncRulesFromMovements();
    applyNormalizationRules();
    refreshDataSection();
    showToast("Conceptos detectados y reglas de normalización actualizadas.");
  }));
  scope.querySelectorAll("[data-action='new-movement']").forEach((button) => button.addEventListener("click", () => openMovementEditor(null)));
  scope.querySelectorAll("[data-action='reset-data']").forEach((button) => button.addEventListener("click", () => {
    movements = initialMovements.map((item) => ({ ...item }));
    applyNormalizationRules();
    refreshDataSection();
    showToast("Datos de ejemplo restaurados.");
  }));
  scope.querySelectorAll("[data-action='sync-rules']").forEach((button) => button.addEventListener("click", () => {
    syncRulesFromMovements();
    applyNormalizationRules();
    refreshDataSection();
    showToast("Conceptos detectados en la normalización.");
  }));
  scope.querySelectorAll("[data-data-sort]").forEach((button) => button.addEventListener("click", () => {
    const key = button.dataset.dataSort;
    if (state.dataSortKey === key) {
      state.dataSortDir = state.dataSortDir === "asc" ? "desc" : "asc";
    } else {
      state.dataSortKey = key;
      state.dataSortDir = key === "cantidad" || key === "fecha" ? "desc" : "asc";
    }
    refreshDataSection();
  }));
  scope.querySelectorAll("[data-data-sort]").forEach((button) => button.addEventListener("click", () => {
    const key = button.dataset.dataSort;
    if (state.dataSortKey === key) {
      state.dataSortDir = state.dataSortDir === "asc" ? "desc" : "asc";
    } else {
      state.dataSortKey = key;
      state.dataSortDir = key === "cantidad" || key === "fecha" ? "desc" : "asc";
    }
    refreshDataSection();
  }));
  scope.querySelectorAll("[data-data-filter]").forEach((input) => input.addEventListener("input", () => {
    state.dataFilters = { ...(state.dataFilters || {}), [input.dataset.dataFilter]: input.value };
    refreshDataSection();
  }));
  scope.querySelectorAll("[data-action='add-rule']").forEach((button) => button.addEventListener("click", () => {
    rules.unshift(["", "Otros"]);
    refreshNormalizationSection();
  }));
  scope.querySelectorAll("[data-rule-delete]").forEach((button) => button.addEventListener("click", () => {
    rules.splice(Number(button.dataset.ruleDelete), 1);
    applyNormalizationRules();
    refreshDataSection();
    showToast("Regla eliminada y datos recalculados.");
  }));
  scope.querySelectorAll("[data-rule-text]").forEach((input) => input.addEventListener("change", () => {
    const index = Number(input.dataset.ruleText);
    if (!rules[index]) return;
    rules[index][0] = input.value;
    applyNormalizationRules();
    const matches = ruleMatchCount(rules[index][0]);
    refreshDataSection();
    showToast(matches ? `Regla actualizada. ${matches} movimientos recalculados.` : "Regla actualizada sin movimientos coincidentes.");
  }));
  scope.querySelectorAll("[data-rule-category]").forEach((select) => select.addEventListener("change", () => {
    const index = Number(select.dataset.ruleCategory);
    if (!rules[index]) return;
    rules[index][1] = select.value;
    applyNormalizationRules();
    const matches = ruleMatchCount(rules[index][0]);
    refreshDataSection();
    showToast(matches ? `Categoría aplicada a ${matches} movimientos.` : "Categoría guardada, pero la regla está sin movimientos.");
  }));
  scope.querySelectorAll("[data-unused-category]").forEach((select) => select.addEventListener("change", () => {
    const from = select.dataset.unusedCategory;
    const to = select.value;
    const existingIndex = rules.findIndex(([ruleFrom]) => normalizeRuleText(ruleFrom) === normalizeRuleText(from));
    if (existingIndex >= 0) {
      rules[existingIndex][1] = to;
    } else {
      rules.push([from, to]);
    }
    state.hiddenUnusedCategories = [...new Set([...(state.hiddenUnusedCategories || []), from])];
    applyNormalizationRules();
    refreshNormalizationSection();
    showToast("Categoría sin uso convertida en regla.");
  }));
  scope.querySelectorAll("[data-unused-delete]").forEach((button) => button.addEventListener("click", () => {
    const name = button.dataset.unusedDelete;
    state.hiddenUnusedCategories = [...new Set([...(state.hiddenUnusedCategories || []), name])];
    refreshNormalizationSection();
    showToast("Categoría sin uso ocultada.");
  }));
}

function dataPageContent() {
  return `
    <div class="data-grid data-page-content">
      <div class="panel data-panel">
        <div class="panel-title">
          <div><h2>Datos cargados</h2><p>Movimientos editables del prototipo</p></div>
          <button class="btn danger" type="button" data-action="reset-data">Limpiar</button>
        </div>
        ${movementTable(movements, false, { className: "data-table-scroll" })}
      </div>
      <div class="panel data-panel">
        <div class="panel-title">
          <div><h2>Normalización</h2><p>Reglas editables para mapear conceptos a categorías visuales</p></div>
          <div class="panel-actions">
            <button class="btn" type="button" data-action="sync-rules">${icon("refresh")} Detectar conceptos</button>
            <button class="btn primary" type="button" data-action="add-rule">${icon("plus")} Añadir regla</button>
          </div>
        </div>
        ${normalizationRulesPanel()}
      </div>
    </div>
  `;
}

function normalizationRulesPanel() {
  if (!rules.length) return `<div class="empty-state data-empty">No hay reglas de normalización.</div>`;
  return `
    <div class="rules data-rules-scroll">
      ${rules.map(([from, to], index) => `
        <div class="rule-row">
          <label class="sr-only" for="rule-text-${index}">Texto detectado</label>
          <input class="input" id="rule-text-${index}" value="${escapeHtml(from)}" data-rule-text="${index}" placeholder="Texto detectado">
          <span>se clasifica como</span>
          <label class="sr-only" for="rule-category-${index}">Categoría asignada</label>
          <select class="select" id="rule-category-${index}" data-rule-category="${index}">
            ${selectOptions(Object.keys(categories), normalizeCategoryName(to))}
          </select>
          <button class="btn small danger" type="button" data-rule-delete="${index}" aria-label="Eliminar regla">${icon("trash")} Eliminar</button>
        </div>
      `).join("")}
    </div>
  `;
}

function dataPage() {
  return `
    <section class="page">
      ${commonHeader("Datos", "Carga, edita y normaliza movimientos económicos", `
        <div class="header-actions">
          <button class="btn" type="button" data-action="upload-file" data-format="pdf">${icon("asset:assets/ui-icons/importar.png")} Subir PDF</button>
          <button class="btn" type="button" data-action="upload-file" data-format="excel">${icon("asset:assets/ui-icons/importar.png")} Subir Excel</button>
          <button class="btn" type="button" data-action="upload-file" data-format="csv">${icon("asset:assets/ui-icons/importar.png")} Subir CSV</button>
          <button class="btn primary" type="button" data-action="new-movement">${icon("plus")} Añadir manualmente</button>
        </div>
      `)}
      ${dataPageContent()}
    </section>
  `;
}

function dataPageContent() {
  const visibleMovements = dataMovementRows();
  return `
    <div class="data-grid data-page-content">
      <div class="panel data-panel">
        <div class="panel-title">
          <div><h2>Datos cargados</h2><p>Movimientos editables del CSV</p></div>
          <div class="panel-actions data-panel-actions">
            <button class="btn danger" type="button" data-action="reset-data">Limpiar</button>
            <button class="btn" type="button" data-action="upload-file" data-format="csv">${icon("asset:assets/ui-icons/importar.png")} Subir CSV</button>
            <button class="btn primary" type="button" data-action="new-movement">${icon("plus")} Añadir manualmente</button>
          </div>
        </div>
        ${movementTable(visibleMovements, false, { className: "data-table-scroll", emptyUpload: movements.length === 0 })}
      </div>
      <div class="panel data-panel">
        <div class="panel-title">
          <div><h2>Normalización</h2><p>Reglas editables para mapear conceptos a categorías visuales</p></div>
          <div class="panel-actions">
            <button class="btn primary" type="button" data-action="add-rule">${icon("plus")} Añadir regla</button>
          </div>
        </div>
        ${normalizationRulesPanel()}
      </div>
    </div>
  `;
}

function dataPage() {
  return `
    <section class="page">
      ${commonHeader("Datos", "Carga, edita y normaliza movimientos económicos")}
      ${dataPageContent()}
    </section>
  `;
}

function normalizationRulesPanel() {
  if (!rules.length) return `<div class="empty-state data-empty">No hay reglas de normalización.</div>`;
  return `
    <div class="rules data-rules-scroll">
      ${rules.map(([from, to], index) => `
        <div class="rule-row">
          <label class="sr-only" for="rule-text-${index}">Texto detectado</label>
          <input class="input" id="rule-text-${index}" value="${escapeHtml(from)}" data-rule-text="${index}" placeholder="Texto detectado">
          <span>se clasifica como</span>
          <label class="sr-only" for="rule-category-${index}">Categoría asignada</label>
          <select class="select" id="rule-category-${index}" data-rule-category="${index}">
            ${selectOptions(Object.keys(categories), normalizeCategoryName(to))}
          </select>
          <button class="btn small danger" type="button" data-rule-delete="${index}" aria-label="Eliminar regla">${icon("trash")} Eliminar</button>
        </div>
      `).join("")}
    </div>
  `;
}

function dataPage() {
  return `
    <section class="page">
      ${commonHeader("Datos", "Carga, edita y normaliza movimientos económicos", `
        <div class="header-actions">
          <button class="btn" type="button" data-action="upload-file" data-format="csv">${icon("asset:assets/ui-icons/importar.png")} Subir CSV</button>
          <button class="btn primary" type="button" data-action="new-movement">${icon("plus")} Añadir manualmente</button>
        </div>
      `)}
      ${dataPageContent()}
    </section>
  `;
}

function normalizationRulesPanel() {
  const query = normalizeRuleText(state.normalizationSearch);
  const usedCategories = new Set(movements.map((item) => normalizeCategoryName(item.tipoGasto)));
  const unusedCategories = Object.keys(categories).filter((name) => !usedCategories.has(name));
  const visibleRules = rules
    .map(([from, to], index) => ({ from, to, index }))
    .filter(({ from, to }) => !query || normalizeRuleText(`${from} ${to}`).includes(query));
  const visibleUnused = unusedCategories.filter((name) => !query || normalizeRuleText(name).includes(query));
  if (!visibleRules.length && !visibleUnused.length) return `
    <div class="normalization-tools">
      <label class="field data-search-field"><span>Buscar</span><input class="input" data-bind="normalizationSearch" value="${escapeHtml(state.normalizationSearch)}" placeholder="Buscar regla o categoría"></label>
    </div>
    <div class="empty-state data-empty">No hay resultados para este filtro.</div>
  `;
  return `
    <div class="normalization-tools">
      <label class="field data-search-field"><span>Buscar</span><input class="input" data-bind="normalizationSearch" value="${escapeHtml(state.normalizationSearch)}" placeholder="Buscar regla o categoría"></label>
    </div>
    <div class="rules data-rules-scroll">
      ${visibleRules.map(({ from, to, index, matches }) => `
        <div class="rule-row">
          <label class="sr-only" for="rule-text-${index}">Texto detectado</label>
          <input class="input" id="rule-text-${index}" value="${escapeHtml(from)}" data-rule-text="${index}" placeholder="Texto detectado">
          <span>se clasifica como</span>
          <label class="sr-only" for="rule-category-${index}">Categoría asignada</label>
          <select class="select" id="rule-category-${index}" data-rule-category="${index}">
            ${selectOptions(Object.keys(categories), normalizeCategoryName(to))}
          </select>
          <button class="btn small danger" type="button" data-rule-delete="${index}" aria-label="Eliminar regla">${icon("trash")}</button>
        </div>
      `).join("")}
      ${visibleUnused.length ? `
        <div class="unused-category-title">Categorías sin movimientos</div>
        ${visibleUnused.map((name) => `
          <div class="rule-row unused-category-row">
            <input class="input" value="${escapeHtml(name)}" readonly>
            <span>sin movimientos</span>
            <strong>${categoryMeta(name).family}</strong>
            <span class="badge pending">Sin uso</span>
          </div>
        `).join("")}
      ` : ""}
    </div>
  `;
}

function normalizationRulesPanel() {
  const query = normalizeRuleText(state.normalizationSearch);
  const usedCategories = new Set(movements.map((item) => normalizeCategoryName(item.tipoGasto)));
  const visibleRules = rules
    .map(([from, to], index) => ({ from, to, index }))
    .filter(({ from, to }) => !query || normalizeRuleText(`${from} ${to}`).includes(query));
  const unusedRows = Object.keys(categories)
    .filter((name) => !usedCategories.has(name))
    .map((name) => ({ name, family: categoryMeta(name).family }))
    .filter(({ name, family }) => !query || normalizeRuleText(`${name} ${family} sin uso`).includes(query));
  const search = `
    <div class="normalization-tools">
      <label class="field data-search-field"><span>Buscar</span><input class="input" data-bind="normalizationSearch" value="${escapeHtml(state.normalizationSearch)}" placeholder="Buscar regla o categoría"></label>
    </div>
  `;
  if (!visibleRules.length && !unusedRows.length) return `${search}<div class="empty-state data-empty">No hay resultados para este filtro.</div>`;
  return `
    ${search}
    <div class="rules data-rules-scroll">
      ${visibleRules.map(({ from, to, index, matches }) => `
        <div class="rule-row">
          <label class="sr-only" for="rule-text-${index}">Texto detectado</label>
          <input class="input" id="rule-text-${index}" value="${escapeHtml(from)}" data-rule-text="${index}" placeholder="Texto detectado">
          <span>se clasifica como</span>
          <label class="sr-only" for="rule-category-${index}">Categoría asignada</label>
          <select class="select" id="rule-category-${index}" data-rule-category="${index}">
            ${selectOptions(Object.keys(categories), normalizeCategoryName(to))}
          </select>
          <button class="btn small danger" type="button" data-rule-delete="${index}" aria-label="Eliminar regla">${icon("trash")}</button>
        </div>
      `).join("")}
      ${unusedRows.map(({ name, family }) => `
        <div class="rule-row unused-category-row">
          <input class="input" value="${escapeHtml(name)}" readonly>
          <span>sin movimientos</span>
          <strong>${family}</strong>
          <span class="badge pending">Sin uso</span>
        </div>
      `).join("")}
    </div>
  `;
}

function dataPageContent() {
  const visibleMovements = dataMovementRows();
  return `
    <div class="data-grid data-page-content">
      <div class="panel data-panel">
        <div class="panel-title">
          <div><h2>Datos cargados</h2><p>Movimientos editables del CSV</p></div>
          <div class="panel-actions data-panel-actions">
            <button class="btn danger" type="button" data-action="reset-data">Limpiar</button>
            <button class="btn" type="button" data-action="upload-file" data-format="csv">${icon("asset:assets/ui-icons/importar.png")} Subir CSV</button>
            <button class="btn primary" type="button" data-action="new-movement">${icon("plus")} Añadir manualmente</button>
          </div>
        </div>
        ${movementTable(visibleMovements, false, { className: "data-table-scroll", emptyUpload: movements.length === 0 })}
      </div>
      <div class="panel data-panel">
        <div class="panel-title">
          <div><h2>Normalización</h2><p>Reglas editables para mapear conceptos a categorías visuales</p></div>
          <div class="panel-actions">
            <button class="btn danger" type="button" data-action="clear-rules">Limpiar</button>
            <button class="btn primary" type="button" data-action="add-rule">${icon("plus")} Añadir regla</button>
          </div>
        </div>
        <div class="normalization-content">
          ${normalizationRulesPanel()}
        </div>
      </div>
    </div>
  `;
}

function dataPage() {
  return `
    <section class="page">
      ${commonHeader("Datos", "Carga, edita y normaliza movimientos económicos")}
      ${dataPageContent()}
    </section>
  `;
}

function normalizationRulesPanel() {
  const query = normalizeRuleText(state.normalizationSearch);
  const usedCategories = new Set(movements.map((item) => normalizeCategoryName(item.tipoGasto)));
  const hiddenUnused = new Set(state.hiddenUnusedCategories || []);
  const visibleRules = rules
    .map(([from, to], index) => ({ from, to, index }))
    .filter(({ from, to }) => !query || normalizeRuleText(`${from} ${to}`).includes(query));
  const unusedRows = Object.keys(categories)
    .filter((name) => !usedCategories.has(name) && !hiddenUnused.has(name))
    .map((name) => ({ name, family: categoryMeta(name).family }))
    .filter(({ name, family }) => !query || normalizeRuleText(`${name} ${family} sin uso`).includes(query));
  const search = `
    <div class="normalization-tools">
      <label class="field data-search-field"><span>Buscar</span><input class="input" data-bind="normalizationSearch" value="${escapeHtml(state.normalizationSearch)}" placeholder="Buscar regla o categoría"></label>
    </div>
  `;
  if (!visibleRules.length && !unusedRows.length) return `${search}<div class="empty-state data-empty">No hay resultados para este filtro.</div>`;
  return `
    ${search}
    <div class="rules data-rules-scroll">
      ${visibleRules.map(({ from, to, index, matches = 0 }) => `
        <div class="rule-row">
          <label class="sr-only" for="rule-text-${index}">Texto detectado</label>
          <input class="input" id="rule-text-${index}" value="${escapeHtml(from)}" data-rule-text="${index}" placeholder="Texto detectado">
          <span>se clasifica como</span>
          <label class="sr-only" for="rule-category-${index}">Categoría asignada</label>
          <select class="select" id="rule-category-${index}" data-rule-category="${index}">
            ${selectOptions(Object.keys(categories), normalizeCategoryName(to))}
          </select>
          <button class="btn small danger icon-only" type="button" data-rule-delete="${index}" aria-label="Eliminar regla">${icon("trash")}</button>
        </div>
      `).join("")}
      ${unusedRows.map(({ name }) => `
        <div class="rule-row unused-category-row">
          <input class="input" value="${escapeHtml(name)}" readonly>
          <span>se clasifica como</span>
          <select class="select" data-unused-category="${escapeHtml(name)}" aria-label="Categoría para ${escapeHtml(name)}">
            ${selectOptions(Object.keys(categories), normalizeCategoryName(name))}
          </select>
          <div class="rule-actions">
            <span class="badge pending">Sin uso</span>
            <button class="btn small danger icon-only" type="button" data-unused-delete="${escapeHtml(name)}" aria-label="Eliminar categoría sin uso">${icon("trash")}</button>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function refreshNormalizationSection() {
  const content = document.querySelector(".normalization-content");
  if (!content) {
    refreshDataSection();
    return;
  }
  const active = document.activeElement;
  const selectionStart = active && "selectionStart" in active ? active.selectionStart : null;
  const selectionEnd = active && "selectionEnd" in active ? active.selectionEnd : selectionStart;
  const focusData = active?.dataset?.bind
    ? { attr: "bind", value: active.dataset.bind }
    : active?.dataset?.ruleText
      ? { attr: "ruleText", value: active.dataset.ruleText }
      : active?.dataset?.ruleCategory
        ? { attr: "ruleCategory", value: active.dataset.ruleCategory }
        : active?.dataset?.unusedCategory
          ? { attr: "unusedCategory", value: active.dataset.unusedCategory }
          : null;

  content.innerHTML = normalizationRulesPanel();
  bindDataBindings(content);
  bindDataControls(content);

  if (!focusData) return;
  const nextFocus = [...content.querySelectorAll("[data-bind], [data-rule-text], [data-rule-category], [data-unused-category]")]
    .find((element) => element.dataset[focusData.attr] === focusData.value);
  if (!nextFocus) return;
  nextFocus.focus();
  if (selectionStart !== null && "setSelectionRange" in nextFocus) {
    nextFocus.setSelectionRange(selectionStart, selectionEnd);
  }
}

function bindDataControls(scope = document) {
  scope.querySelectorAll("[data-action='upload-file']").forEach((button) => button.addEventListener("click", () => {
    pickUploadFile(button.dataset.format);
  }));
  scope.querySelectorAll("[data-action='fake-upload']").forEach((button) => button.addEventListener("click", () => {
    syncRulesFromMovements();
    applyNormalizationRules();
    refreshDataSection();
    showToast("Importación real pendiente: de momento sólo se detectan conceptos sobre los datos ya cargados.");
  }));
  scope.querySelectorAll("[data-action='new-movement']").forEach((button) => button.addEventListener("click", () => openMovementEditor(null)));
  scope.querySelectorAll("[data-action='reset-data']").forEach((button) => button.addEventListener("click", () => {
    movements = [];
    syncSelectedYears();
    render();
    showToast("Datos cargados limpiados.");
  }));
  scope.querySelectorAll("[data-action='clear-rules']").forEach((button) => button.addEventListener("click", () => {
    rules.splice(0, rules.length);
    state.hiddenUnusedCategories = [];
    applyNormalizationRules();
    refreshNormalizationSection();
    showToast("Reglas limpiadas.");
  }));
  scope.querySelectorAll("[data-action='sync-rules']").forEach((button) => button.addEventListener("click", () => {
    syncRulesFromMovements();
    applyNormalizationRules();
    refreshDataSection();
    showToast("Conceptos detectados en la normalización.");
  }));
  scope.querySelectorAll("[data-action='add-rule']").forEach((button) => button.addEventListener("click", () => {
    rules.unshift(["", "Otros"]);
    refreshDataSection();
  }));
  scope.querySelectorAll("[data-rule-delete]").forEach((button) => button.addEventListener("click", () => {
    rules.splice(Number(button.dataset.ruleDelete), 1);
    applyNormalizationRules();
    refreshDataSection();
    showToast("Regla eliminada y datos recalculados.");
  }));
  scope.querySelectorAll("[data-rule-text]").forEach((input) => input.addEventListener("change", () => {
    const index = Number(input.dataset.ruleText);
    if (!rules[index]) return;
    rules[index][0] = input.value;
    applyNormalizationRules();
    refreshDataSection();
    showToast("Regla actualizada.");
  }));
  scope.querySelectorAll("[data-rule-category]").forEach((select) => select.addEventListener("change", () => {
    const index = Number(select.dataset.ruleCategory);
    if (!rules[index]) return;
    rules[index][1] = select.value;
    applyNormalizationRules();
    refreshDataSection();
    showToast("Categoría aplicada a los movimientos.");
  }));
}

function bindDataControls(scope = document) {
  scope.querySelectorAll("[data-action='upload-file']").forEach((button) => button.addEventListener("click", () => {
    pickUploadFile(button.dataset.format);
  }));
  scope.querySelectorAll("[data-csv-drop]").forEach((zone) => {
    zone.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        pickUploadFile("csv");
      }
    });
    zone.addEventListener("dragover", (event) => {
      event.preventDefault();
      zone.classList.add("is-dragging");
    });
    zone.addEventListener("dragleave", () => zone.classList.remove("is-dragging"));
    zone.addEventListener("drop", async (event) => {
      event.preventDefault();
      zone.classList.remove("is-dragging");
      const file = [...(event.dataTransfer?.files || [])].find((item) => item.name.toLowerCase().endsWith(".csv"));
      if (!file) {
        showToast("Arrastra un archivo CSV válido.");
        return;
      }
      await importDataFile(file, "csv");
    });
  });
  scope.querySelectorAll("[data-action='new-movement']").forEach((button) => button.addEventListener("click", () => openMovementEditor(null)));
  scope.querySelectorAll("[data-action='reset-data']").forEach((button) => button.addEventListener("click", () => {
    movements = [];
    syncSelectedYears();
    render();
    showToast("Datos cargados limpiados.");
  }));
  scope.querySelectorAll("[data-data-sort]").forEach((button) => button.addEventListener("click", () => {
    const key = button.dataset.dataSort;
    if (state.dataSortKey === key) {
      state.dataSortDir = state.dataSortDir === "asc" ? "desc" : "asc";
    } else {
      state.dataSortKey = key;
      state.dataSortDir = key === "cantidad" || key === "fecha" ? "desc" : "asc";
    }
    refreshDataSection();
  }));
  scope.querySelectorAll("[data-data-filter]").forEach((input) => input.addEventListener("input", () => {
    state.dataFilters = { ...(state.dataFilters || {}), [input.dataset.dataFilter]: input.value };
    refreshDataSection();
  }));
  scope.querySelectorAll("[data-action='add-rule']").forEach((button) => button.addEventListener("click", () => {
    rules.unshift(["", "Otros"]);
    refreshDataSection();
  }));
  scope.querySelectorAll("[data-rule-delete]").forEach((button) => button.addEventListener("click", () => {
    rules.splice(Number(button.dataset.ruleDelete), 1);
    applyNormalizationRules();
    refreshDataSection();
    showToast("Regla eliminada y datos recalculados.");
  }));
  scope.querySelectorAll("[data-rule-text]").forEach((input) => input.addEventListener("change", () => {
    const index = Number(input.dataset.ruleText);
    if (!rules[index]) return;
    rules[index][0] = input.value;
    applyNormalizationRules();
    refreshDataSection();
    showToast("Regla actualizada.");
  }));
  scope.querySelectorAll("[data-rule-category]").forEach((select) => select.addEventListener("change", () => {
    const index = Number(select.dataset.ruleCategory);
    if (!rules[index]) return;
    rules[index][1] = select.value;
    applyNormalizationRules();
    refreshDataSection();
    showToast("Categoría aplicada a los movimientos.");
  }));
}

function bindDataControls(scope = document) {
  scope.querySelectorAll("[data-action='upload-file']").forEach((button) => button.addEventListener("click", () => {
    pickUploadFile(button.dataset.format);
  }));
  scope.querySelectorAll("[data-csv-drop]").forEach((zone) => {
    zone.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        pickUploadFile("csv");
      }
    });
    zone.addEventListener("dragover", (event) => {
      event.preventDefault();
      zone.classList.add("is-dragging");
    });
    zone.addEventListener("dragleave", () => zone.classList.remove("is-dragging"));
    zone.addEventListener("drop", async (event) => {
      event.preventDefault();
      zone.classList.remove("is-dragging");
      const file = [...(event.dataTransfer?.files || [])].find((item) => item.name.toLowerCase().endsWith(".csv"));
      if (!file) {
        showToast("Arrastra un archivo CSV válido.");
        return;
      }
      await importDataFile(file, "csv");
    });
  });
  scope.querySelectorAll("[data-action='new-movement']").forEach((button) => button.addEventListener("click", () => openMovementEditor(null)));
  scope.querySelectorAll("[data-action='reset-data']").forEach((button) => button.addEventListener("click", () => {
    movements = [];
    syncSelectedYears();
    render();
    showToast("Datos cargados limpiados.");
  }));
  scope.querySelectorAll("[data-action='clear-rules']").forEach((button) => button.addEventListener("click", () => {
    rules.splice(0, rules.length);
    state.hiddenUnusedCategories = [];
    applyNormalizationRules();
    refreshNormalizationSection();
    showToast("Reglas limpiadas.");
  }));
  scope.querySelectorAll("[data-data-sort]").forEach((button) => button.addEventListener("click", () => {
    const key = button.dataset.dataSort;
    if (state.dataSortKey === key) {
      state.dataSortDir = state.dataSortDir === "asc" ? "desc" : "asc";
    } else {
      state.dataSortKey = key;
      state.dataSortDir = key === "cantidad" || key === "fecha" ? "desc" : "asc";
    }
    refreshDataSection();
  }));
  scope.querySelectorAll("[data-data-filter]").forEach((input) => input.addEventListener("input", () => {
    state.dataFilters = { ...(state.dataFilters || {}), [input.dataset.dataFilter]: input.value };
    refreshDataSection();
  }));
  scope.querySelectorAll("[data-action='add-rule']").forEach((button) => button.addEventListener("click", () => {
    rules.unshift(["", "Otros"]);
    refreshNormalizationSection();
  }));
  scope.querySelectorAll("[data-rule-delete]").forEach((button) => button.addEventListener("click", () => {
    rules.splice(Number(button.dataset.ruleDelete), 1);
    applyNormalizationRules();
    refreshNormalizationSection();
    showToast("Regla eliminada y datos recalculados.");
  }));
  scope.querySelectorAll("[data-rule-text]").forEach((input) => input.addEventListener("change", () => {
    const index = Number(input.dataset.ruleText);
    if (!rules[index]) return;
    rules[index][0] = input.value;
    applyNormalizationRules();
    refreshNormalizationSection();
    showToast("Regla actualizada.");
  }));
  scope.querySelectorAll("[data-rule-category]").forEach((select) => select.addEventListener("change", () => {
    const index = Number(select.dataset.ruleCategory);
    if (!rules[index]) return;
    rules[index][1] = select.value;
    applyNormalizationRules();
    refreshNormalizationSection();
    showToast("Categoría aplicada a los movimientos.");
  }));
  scope.querySelectorAll("[data-unused-category]").forEach((select) => select.addEventListener("change", () => {
    const from = select.dataset.unusedCategory;
    const to = select.value;
    const existingIndex = rules.findIndex(([ruleFrom]) => normalizeRuleText(ruleFrom) === normalizeRuleText(from));
    if (existingIndex >= 0) {
      rules[existingIndex][1] = to;
    } else {
      rules.push([from, to]);
    }
    state.hiddenUnusedCategories = [...new Set([...(state.hiddenUnusedCategories || []), from])];
    applyNormalizationRules();
    refreshNormalizationSection();
    showToast("Categoría sin uso convertida en regla.");
  }));
  scope.querySelectorAll("[data-unused-delete]").forEach((button) => button.addEventListener("click", () => {
    const name = button.dataset.unusedDelete;
    state.hiddenUnusedCategories = [...new Set([...(state.hiddenUnusedCategories || []), name])];
    refreshNormalizationSection();
    showToast("Categoría sin uso ocultada.");
  }));
}

function dataPageContent() {
  const visibleMovements = dataMovementRows();
  return `
    <div class="data-grid data-page-content">
      <div class="panel data-panel">
        <div class="panel-title">
          <div><h2>Datos cargados</h2><p>Movimientos editables del CSV</p></div>
          <div class="panel-actions data-panel-actions">
            <button class="btn danger" type="button" data-action="reset-data">Limpiar</button>
          </div>
        </div>
        ${movementTable(visibleMovements, false, { className: "data-table-scroll" })}
      </div>
      <div class="panel data-panel">
        <div class="panel-title">
          <div><h2>Normalización</h2><p>Reglas editables para mapear conceptos a categorías visuales</p></div>
          <div class="panel-actions">
            <button class="btn danger" type="button" data-action="clear-rules">Limpiar</button>
            <button class="btn primary" type="button" data-action="add-rule">${icon("plus")} Añadir regla</button>
          </div>
        </div>
        <div class="normalization-content">
          ${normalizationRulesPanel()}
        </div>
      </div>
    </div>
  `;
}

function normalizationRulesPanel() {
  const query = normalizeRuleText(state.normalizationSearch);
  const visibleRules = rules
    .map(([from, to], index) => ({ from, to: normalizeCategoryName(to), index, matches: ruleMatchCount(from) }))
    .filter(({ from, to }) => !query || normalizeRuleText(`${from} ${to}`).includes(query));
  const search = `
    <div class="normalization-tools">
      <label class="field data-search-field"><span>Buscar</span><input class="input" data-bind="normalizationSearch" value="${escapeHtml(state.normalizationSearch)}" placeholder="Buscar regla o categoría"></label>
    </div>
  `;
  if (!visibleRules.length) {
    return `${search}<div class="empty-state data-empty">${query ? "No hay resultados para este filtro." : "No hay reglas de normalización."}</div>`;
  }
  return `
    ${search}
    <div class="rules data-rules-scroll">
      ${visibleRules.map(({ from, to, index }) => `
        <div class="rule-row">
          <label class="sr-only" for="rule-text-${index}">Texto detectado</label>
          <input class="input" id="rule-text-${index}" value="${escapeHtml(from)}" data-rule-text="${index}" placeholder="Texto detectado">
          <span>se clasifica como</span>
          <label class="sr-only" for="rule-category-${index}">Categoría asignada</label>
          <select class="select" id="rule-category-${index}" data-rule-category="${index}">
            ${selectOptions(Object.keys(categories), to)}
          </select>
          <div class="rule-actions">
            <span class="badge ${matches ? "paid" : "pending"}">${matches ? `${matches} mov.` : "Sin movimientos"}</span>
            <button class="btn small danger icon-only" type="button" data-rule-delete="${index}" aria-label="Eliminar regla">${icon("trash")}</button>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function bindDataControls(scope = document) {
  scope.querySelectorAll("[data-action='upload-file']").forEach((button) => button.addEventListener("click", () => {
    pickUploadFile(button.dataset.format);
  }));
  scope.querySelectorAll("[data-action='new-movement']").forEach((button) => button.addEventListener("click", () => openMovementEditor(null)));
  scope.querySelectorAll("[data-action='reset-data']").forEach((button) => button.addEventListener("click", () => {
    movements = [];
    syncSelectedYears();
    render();
    showToast("Datos cargados limpiados.");
  }));
  scope.querySelectorAll("[data-action='clear-rules']").forEach((button) => button.addEventListener("click", () => {
    rules.splice(0, rules.length);
    state.hiddenUnusedCategories = [];
    state.normalizationCleared = true;
    applyNormalizationRules();
    refreshNormalizationSection();
    showToast("Reglas de normalización limpiadas.");
  }));
  scope.querySelectorAll("[data-data-sort]").forEach((button) => button.addEventListener("click", () => {
    const key = button.dataset.dataSort;
    if (state.dataSortKey === key) {
      state.dataSortDir = state.dataSortDir === "asc" ? "desc" : "asc";
    } else {
      state.dataSortKey = key;
      state.dataSortDir = key === "cantidad" || key === "fecha" ? "desc" : "asc";
    }
    refreshDataSection();
  }));
  scope.querySelectorAll("[data-data-filter]").forEach((input) => input.addEventListener("input", () => {
    state.dataFilters = { ...(state.dataFilters || {}), [input.dataset.dataFilter]: input.value };
    refreshDataSection();
  }));
  scope.querySelectorAll("[data-action='add-rule']").forEach((button) => button.addEventListener("click", () => {
    state.normalizationCleared = false;
    rules.unshift(["", "Otros"]);
    refreshNormalizationSection();
  }));
  scope.querySelectorAll("[data-rule-delete]").forEach((button) => button.addEventListener("click", () => {
    rules.splice(Number(button.dataset.ruleDelete), 1);
    applyNormalizationRules();
    refreshNormalizationSection();
    showToast("Regla eliminada y datos recalculados.");
  }));
  scope.querySelectorAll("[data-rule-text]").forEach((input) => input.addEventListener("change", () => {
    const index = Number(input.dataset.ruleText);
    if (!rules[index]) return;
    rules[index][0] = input.value;
    applyNormalizationRules();
    refreshNormalizationSection();
    showToast("Regla actualizada.");
  }));
  scope.querySelectorAll("[data-rule-category]").forEach((select) => select.addEventListener("change", () => {
    const index = Number(select.dataset.ruleCategory);
    if (!rules[index]) return;
    rules[index][1] = normalizeCategoryName(select.value);
    applyNormalizationRules();
    refreshNormalizationSection();
    showToast("Categoría aplicada a los movimientos.");
  }));
  scope.querySelectorAll("[data-unused-category]").forEach((select) => select.addEventListener("change", () => {
    const from = select.dataset.unusedCategory;
    const to = normalizeCategoryName(select.value);
    const existingIndex = rules.findIndex(([ruleFrom]) => normalizeRuleText(ruleFrom) === normalizeRuleText(from));
    if (existingIndex >= 0) {
      rules[existingIndex][1] = to;
    } else {
      rules.push([from, to]);
    }
    state.normalizationCleared = false;
    state.hiddenUnusedCategories = [...new Set([...(state.hiddenUnusedCategories || []), from])];
    applyNormalizationRules();
    refreshNormalizationSection();
    showToast("Categoría sin uso convertida en regla.");
  }));
  scope.querySelectorAll("[data-unused-delete]").forEach((button) => button.addEventListener("click", () => {
    const name = button.dataset.unusedDelete;
    state.hiddenUnusedCategories = [...new Set([...(state.hiddenUnusedCategories || []), name])];
    refreshNormalizationSection();
    showToast("Categoría sin uso ocultada.");
  }));
}

function dataPageContent() {
  const visibleMovements = dataMovementRows();
  return `
    <div class="data-grid data-page-content">
      <div class="panel data-panel">
        <div class="panel-title">
          <div><h2>Datos cargados</h2><p>Movimientos editables del CSV</p></div>
          <div class="panel-actions data-panel-actions">
            <button class="btn danger" type="button" data-action="reset-data">Limpiar</button>
            <button class="btn" type="button" data-action="upload-file" data-format="csv">${icon("asset:assets/ui-icons/importar.png")} Subir CSV</button>
            <button class="btn primary" type="button" data-action="new-movement">${icon("plus")} Añadir manualmente</button>
          </div>
        </div>
        ${movementTable(visibleMovements, false, { className: "data-table-scroll", emptyUpload: movements.length === 0 })}
      </div>
      <div class="panel data-panel">
        <div class="panel-title">
          <div><h2>Normalización</h2><p>Reglas editables para mapear conceptos a categorías visuales</p></div>
          <div class="panel-actions">
            <button class="btn danger" type="button" data-action="clear-rules">Limpiar</button>
            <button class="btn primary" type="button" data-action="add-rule">${icon("plus")} Añadir regla</button>
          </div>
        </div>
        <div class="normalization-content">
          ${normalizationRulesPanel()}
        </div>
      </div>
    </div>
  `;
}

function dataPage() {
  return `
    <section class="page">
      ${commonHeader("Datos", "Carga, edita y normaliza movimientos económicos")}
      ${dataPageContent()}
    </section>
  `;
}

function bindDataControls(scope = document) {
  scope.querySelectorAll("[data-action='upload-file']").forEach((button) => button.addEventListener("click", () => {
    pickUploadFile(button.dataset.format);
  }));
  scope.querySelectorAll("[data-csv-drop]").forEach((zone) => {
    zone.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        pickUploadFile("csv");
      }
    });
    zone.addEventListener("dragover", (event) => {
      event.preventDefault();
      zone.classList.add("is-dragging");
    });
    zone.addEventListener("dragleave", () => zone.classList.remove("is-dragging"));
    zone.addEventListener("drop", async (event) => {
      event.preventDefault();
      zone.classList.remove("is-dragging");
      const file = [...(event.dataTransfer?.files || [])].find((item) => item.name.toLowerCase().endsWith(".csv"));
      if (!file) {
        showToast("Arrastra un archivo CSV válido.");
        return;
      }
      await importDataFile(file, "csv");
    });
  });
  scope.querySelectorAll("[data-action='new-movement']").forEach((button) => button.addEventListener("click", () => openMovementEditor(null)));
  scope.querySelectorAll("[data-action='reset-data']").forEach((button) => button.addEventListener("click", () => {
    movements = [];
    syncSelectedYears();
    render();
    showToast("Datos cargados limpiados.");
  }));
  scope.querySelectorAll("[data-action='clear-rules']").forEach((button) => button.addEventListener("click", () => {
    rules.splice(0, rules.length);
    state.hiddenUnusedCategories = [];
    state.normalizationCleared = true;
    applyNormalizationRules();
    refreshNormalizationSection();
    showToast("Reglas de normalización limpiadas.");
  }));
  scope.querySelectorAll("[data-data-sort]").forEach((button) => button.addEventListener("click", () => {
    const key = button.dataset.dataSort;
    if (state.dataSortKey === key) {
      state.dataSortDir = state.dataSortDir === "asc" ? "desc" : "asc";
    } else {
      state.dataSortKey = key;
      state.dataSortDir = key === "cantidad" || key === "fecha" ? "desc" : "asc";
    }
    refreshDataSection();
  }));
  scope.querySelectorAll("[data-data-filter]").forEach((input) => input.addEventListener("input", () => {
    state.dataFilters = { ...(state.dataFilters || {}), [input.dataset.dataFilter]: input.value };
    refreshDataSection();
  }));
  scope.querySelectorAll("[data-action='add-rule']").forEach((button) => button.addEventListener("click", () => {
    state.normalizationCleared = false;
    rules.unshift(["", "Otros"]);
    refreshNormalizationSection();
  }));
  scope.querySelectorAll("[data-rule-delete]").forEach((button) => button.addEventListener("click", () => {
    rules.splice(Number(button.dataset.ruleDelete), 1);
    applyNormalizationRules();
    refreshNormalizationSection();
    showToast("Regla eliminada y datos recalculados.");
  }));
  scope.querySelectorAll("[data-rule-text]").forEach((input) => input.addEventListener("change", () => {
    const index = Number(input.dataset.ruleText);
    if (!rules[index]) return;
    rules[index][0] = input.value;
    applyNormalizationRules();
    refreshNormalizationSection();
    showToast("Regla actualizada.");
  }));
  scope.querySelectorAll("[data-rule-category]").forEach((select) => select.addEventListener("change", () => {
    const index = Number(select.dataset.ruleCategory);
    if (!rules[index]) return;
    rules[index][1] = normalizeCategoryName(select.value);
    applyNormalizationRules();
    refreshNormalizationSection();
    showToast("Categoría aplicada a los movimientos.");
  }));
}

function normalizationRulesPanel() {
  const query = normalizeRuleText(state.normalizationSearch);
  const visibleRules = rules
    .map(([from, to], index) => ({
      from,
      to: normalizeCategoryName(to),
      index,
      matches: ruleMatchCount(from),
    }))
    .filter(({ from, to }) => !query || normalizeRuleText(`${from} ${to}`).includes(query));
  const search = `
    <div class="normalization-tools">
      <label class="field data-search-field"><span>Buscar</span><input class="input" data-bind="normalizationSearch" value="${escapeHtml(state.normalizationSearch)}" placeholder="Buscar regla o categoría"></label>
    </div>
  `;
  if (!visibleRules.length) {
    return `${search}<div class="empty-state data-empty">${query ? "No hay resultados para este filtro." : "No hay reglas de normalización."}</div>`;
  }
  return `
    ${search}
    <div class="rules data-rules-scroll">
      ${visibleRules.map(({ from, to, index, matches }) => `
        <div class="rule-row">
          <label class="sr-only" for="rule-text-${index}">Texto detectado</label>
          <input class="input" id="rule-text-${index}" value="${escapeHtml(from)}" data-rule-text="${index}" placeholder="Texto detectado">
          <span>se clasifica como</span>
          <label class="sr-only" for="rule-category-${index}">Categoría asignada</label>
          <select class="select" id="rule-category-${index}" data-rule-category="${index}">
            ${selectOptions(Object.keys(categories), to)}
          </select>
          <div class="rule-actions">
            <span class="badge ${matches ? "paid" : "pending"}">${matches ? `${matches} mov.` : "Sin movimientos"}</span>
            <button class="btn small danger icon-only" type="button" data-rule-delete="${index}" aria-label="Eliminar regla">${icon("trash")}</button>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function updateBinding(input) {
  const key = input.dataset.bind;
  state[key] = input.value;
  if (key === "alertThreshold") {
    const clamped = Math.min(100, Math.max(0, Number(input.value) || 0));
    state.alertThreshold = String(clamped);
    input.value = state.alertThreshold;
  }
  if (key === "budgetYear") {
    state.actualYear = input.value;
    state.year = input.value;
  }
  if (state.view === "comparativa" && ["budgetYear", "actualYear", "budgetPeriod", "budgetFrom", "budgetTo", "alertThreshold"].includes(key)) {
    refreshBudgetSection();
    return;
  }
  if (state.view === "comparativa" && ["compareA", "compareB", "compareCategory", "compareStatus", "compareType", "comparePeriod", "compareFrom", "compareTo"].includes(key)) {
    refreshComparisonBarsSection();
    return;
  }
  if (state.view === "categorias" && ["year", "status", "type", "family", "sort"].includes(key)) {
    refreshCategoriesSection();
    return;
  }
  if (state.view === "informe" && ["year", "type", "status"].includes(key)) {
    refreshReportPreview();
    return;
  }
  if (state.view === "datos" && key === "normalizationSearch") {
    refreshNormalizationSection();
    return;
  }
  if (state.view === "datos" && key === "dataSearch") {
    refreshDataSection();
    return;
  }
  if (["year", "status", "type", "family", "sort", "category", "compareA", "compareB", "compareCategory", "compareStatus", "compareType", "comparePeriod", "compareFrom", "compareTo", "budgetYear", "actualYear", "budgetPeriod", "budgetMonth", "budgetFrom", "budgetTo", "alertThreshold", "quotaType", "quotaSearch", "dataSearch", "normalizationSearch"].includes(key)) {
    render();
  }
}

function openMovementEditor(id) {
  const defaultPeriod = budgetPeriodRange();
  const item = id ? movements.find((mov) => mov.id === id) : {
    id: `mov-${Date.now()}`,
    ejercicio: state.year,
    tipoRegistro: "gasto",
    tipoGasto: "Otros",
    concepto: "",
    cantidad: 0,

    pagado: false,
    fecha: state.year === state.budgetYear && defaultPeriod.from ? defaultPeriod.from : new Date().toISOString().slice(0, 10),
    familia: "Otros",
  };
  const markup = `
    <div class="modal-backdrop open" data-close-modal></div>
    <div class="modal open" role="dialog" aria-modal="true" aria-label="Editar movimiento">
      <h2 style="margin-top:0">${id ? "Editar movimiento" : "Añadir movimiento"}</h2>
      <div class="form-grid">
        <label class="field"><span>Ejercicio</span><input class="input" id="mov-year" value="${escapeHtml(item.ejercicio || "")}" placeholder="Ej. 2025, 2025-A o Presupuesto 2026"></label>
        <label class="field"><span>Tipo</span><select class="select" id="mov-type">${selectOptions(["gasto", "ingreso", "presupuesto"], typeValue(item.tipoRegistro))}</select></label>
        <label class="field"><span>Categoría</span><select class="select" id="mov-category">${selectOptions(Object.keys(categories), item.tipoGasto)}</select></label>
        <label class="field"><span>Cantidad</span><input class="input" id="mov-amount" type="number" step="0.01" value="${item.cantidad}"></label>
        <label class="field wide"><span>Concepto</span><input class="input" id="mov-concept" value="${item.concepto}" placeholder="Concepto del movimiento"></label>

        <label class="field"><span>Fecha</span><input class="input" id="mov-date" type="date" value="${item.fecha || ""}"></label>
        <label class="field"><span>Estado</span><select class="select" id="mov-paid">${selectOptions(["Pagado", "Pendiente"], item.pagado ? "Pagado" : "Pendiente")}</select></label>
      </div>
      <div class="movement-editor-actions" style="margin-top:16px">
        <button class="btn primary" type="button" data-save-modal="${item.id}">${icon("save")} Guardar</button>
        <button class="btn" type="button" data-duplicate-modal="${item.id}">${icon("copy")} Duplicar</button>
        ${id ? `<button class="btn danger" type="button" data-delete-modal="${item.id}">${icon("trash")} Eliminar</button>` : ""}
        <button class="btn" type="button" data-close-modal>Cancelar</button>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", markup);
  document.querySelectorAll("[data-close-modal]").forEach((node) => node.addEventListener("click", closeModal));
  document.querySelector("[data-save-modal]").addEventListener("click", () => saveModalMovement(item.id, Boolean(id)));
  document.querySelector("[data-duplicate-modal]").addEventListener("click", () => {
    saveModalMovement(`mov-${Date.now()}`, false);
  });
  const deleteButton = document.querySelector("[data-delete-modal]");
  if (deleteButton) deleteButton.addEventListener("click", () => {
    closeModal();
    openDeleteModal(item.id, { returnToEditor: true });
  });
}

function saveModalMovement(id, existing) {
  const category = byId("mov-category").value;
  const meta = categoryMeta(category);
  const selectedYear = cleanExercise(byId("mov-year").value);
  const selectedDate = byId("mov-date").value;
  if (!selectedYear || selectedYear === "-") {
    showToast("Indica un ejercicio para guardar el movimiento.");
    return;
  }
  const next = {
    id,
    ejercicio: selectedYear,
    tipoRegistro: typeValue(byId("mov-type").value),
    tipoGasto: category,
    rawTipoGasto: category,
    concepto: byId("mov-concept").value || "Movimiento sin concepto",
    cantidad: Number(byId("mov-amount").value) || 0,
    pagado: byId("mov-paid").value === "Pagado",
    fecha: selectedDate,
    familia: meta.family,
  };
  if (existing) {
    movements = movements.map((item) => item.id === id ? next : item);
  } else {
    movements = [next, ...movements];
  }
  syncSelectedYears(next.ejercicio);
  state.year = next.ejercicio;
  state.budgetYear = next.ejercicio;
  state.actualYear = next.ejercicio;
  syncRulesFromMovements();
  applyNormalizationRules();
  closeModal();
  showToast(existing ? "Movimiento guardado." : "Movimiento añadido.");
  render();
}

function closeModal() {
  document.querySelectorAll(".modal, .modal-backdrop").forEach((node) => node.remove());
}

function openDeleteModal(id, options = {}) {
  const item = movements.find((mov) => mov.id === id);
  if (!item) return;
  const markup = `
    <div class="modal-backdrop open" data-delete-cancel></div>
    <div class="modal open" role="dialog" aria-modal="true" aria-label="Confirmar eliminación">
      <h2 style="margin-top:0">Eliminar movimiento</h2>
      <p class="subtitle">Se eliminará "${item.concepto}" por ${money(item.cantidad)}.</p>
      <div class="movement-editor-actions" style="margin-top:16px">
        <button class="btn danger" type="button" data-confirm-delete="${id}">${icon("trash")} Eliminar</button>
        <button class="btn" type="button" data-delete-cancel>Cancelar</button>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", markup);
  document.querySelectorAll("[data-delete-cancel]").forEach((node) => node.addEventListener("click", () => {
    closeModal();
    if (options.returnToEditor) openMovementEditor(id);
  }));
  document.querySelector("[data-confirm-delete]").addEventListener("click", () => {
    movements = movements.filter((mov) => mov.id !== id);
    closeModal();
    showToast("Movimiento eliminado.");
    render();
  });
}

function copySummary() {
  const data = totals(filteredMovements());
  const topRows = topCategories(data.grouped, 6);
  const cuotaMedia = properties.length ? properties.reduce((sum, item) => sum + item.cuotaMensual, 0) / properties.length : 0;
  const text = [
    `INFORME ECONÓMICO VISUAL`,
    ``,
    `Comunidad: ${dashboardTitle}`,
    `Ejercicio: ${state.year}`,
    `Fecha de generación: ${new Date().toLocaleDateString("es-ES")}`,
    ``,
    `1. Resumen ejecutivo`,
    `Total del ejercicio: ${money(data.total)}`,
    `Importe pagado: ${money(data.paid)} (${pct(data.paidPct)})`,
    `Importe pendiente: ${money(data.pending)} (${pct(data.pendingPct)})`,
    `Número de movimientos: ${data.movements}`,
    `Mayor partida: ${data.top.name} (${money(data.top.total)})`,
    ``,
    `2. Principales partidas`,
    ...topRows.map((row, index) => `${index + 1}. ${row.name}: ${money(row.total)} (${pct(data.total ? row.total / data.total * 100 : 0)})`),
    ``,
    `3. Lectura automática`,
    autoSummaryText(data),
    ``,
    `4. Cuotas y propiedades`,
    `Propiedades cargadas: ${properties.length}`,
    `Cuota media mensual: ${properties.length ? money(cuotaMedia) : "-"}`,
    ``,
    `5. Conclusión`,
    `El informe resume los importes principales del ejercicio seleccionado y permite identificar rápidamente el peso de cada partida, el estado de pagos y las categorías con mayor impacto económico.`,
  ].join("\n");
  navigator.clipboard?.writeText(text).then(() => showToast("Resumen copiado al portapapeles.")).catch(() => showToast(text));
}

function categoryState(row) {
  if (row.count === 0) return "sin datos";
  if ((row.total || 0) <= 0) return "pendiente";
  return row.pending <= 0 ? "pagado" : "pendiente";
}

function autoSummary(data) {
  const topRows = topCategories(data.grouped, 5);
  const topNames = topRows.map((row) => row.name.toLowerCase()).join(", ");
  const topPct = data.total ? data.top.total / data.total * 100 : 0;
  const compare = compareTotals(state.year);
  const compareText = compare ? ` Frente a ${compare.year}, la diferencia global de presupuesto es de ${money(compare.diff)} (${pct(compare.percent)}).` : "";
  const paymentText = data.pendingPct > 10
    ? "Queda presupuesto pendiente de cubrir con pagos registrados."
    : "El presupuesto del ejercicio está muy avanzado en pagos registrados.";
  return `
    <article class="auto-summary card">
      <div class="summary-icon">${icon("asset:assets/ui-icons/recibo-euro.png")}</div>
      <div>
        <h2>Resumen del ejercicio</h2>
        <p>El presupuesto seleccionado concentra la mayor parte del importe en ${topNames || "las categorías cargadas"}. La partida de ${data.top.name.toLowerCase()} representa el mayor peso del presupuesto con ${pct(topPct)}. ${paymentText} Hay ${data.movements} registros cargados para esta vista.${compareText}</p>
      </div>
    </article>
  `;
}

function reportPreview(data) {
  return `
    <article class="report-preview" id="report-preview">
      <div class="report-cover">
        <p>Informe económico visual</p>
        <h2>${dashboardTitle}</h2>
        <p>Ejercicio ${state.year} · Generado el ${new Date().toLocaleDateString("es-ES")}</p>
      </div>
      <div class="report-body">
        ${state.reportOptions.resumen ? `<section><h3>Resumen ejecutivo</h3><div class="report-metrics">
          <div class="mini-metric"><span>Presupuesto</span><strong>${money(data.total)}</strong></div>
          <div class="mini-metric"><span>Pagado</span><strong>${money(data.paid)}</strong></div>
          <div class="mini-metric"><span>Pendiente</span><strong>${money(data.pending)}</strong></div>
          <div class="mini-metric"><span>Mayor partida</span><strong>${data.top.name}</strong></div>
        </div></section>` : ""}
        ${state.reportOptions.distribucion ? `<section><h3>Distribución del presupuesto</h3>${donutChart(data.grouped, data.total)}</section>` : ""}
        ${state.reportOptions.ranking ? `<section class="report-page-break"><h3>Ranking de partidas</h3>${rankingList(topCategories(data.grouped, 6), data.total)}</section>` : ""}
        ${state.reportOptions.categorias ? `<section><h3>Categorías principales</h3>${categoryGrid(data.grouped.slice(0, 6), data.total, { interactive: false })}</section>` : ""}
        ${state.reportOptions.comparativa ? `<section><h3>Comparativa</h3><p>${autoSummaryText(data)}</p></section>` : ""}
        ${state.reportOptions.detalle ? `<section class="report-page-break"><h3>Detalle técnico</h3>${movementTable(filteredMovements())}</section>` : ""}
        ${state.reportOptions.cuotas ? `<section><h3>Cuotas y propiedades</h3><p>${properties.length ? `La cuota media mensual de las propiedades cargadas es ${money(properties.reduce((sum, item) => sum + item.cuotaMensual, 0) / properties.length)}.` : "No hay propiedades cargadas."}</p></section>` : ""}
        <section><h3>Conclusión automática</h3><p>${autoSummaryText(data)}</p></section>
      </div>
    </article>
  `;
}

function autoSummaryText(data) {
  return `El ejercicio ${state.year} tiene un presupuesto de ${money(data.total)} en ${data.movements} registros. La mayor partida presupuestaria es ${data.top.name}, con ${money(data.top.total)}. El pago acumulado representa ${pct(data.paidPct)} del presupuesto y el importe pendiente queda en ${pct(data.pendingPct)}.`;
}

function copySummary() {
  const data = totals(filteredMovements());
  const topRows = topCategories(data.grouped, 6);
  const cuotaMedia = properties.length ? properties.reduce((sum, item) => sum + item.cuotaMensual, 0) / properties.length : 0;
  const text = [
    `INFORME ECONÓMICO VISUAL`,
    ``,
    `Comunidad: ${dashboardTitle}`,
    `Ejercicio: ${state.year}`,
    `Fecha de generación: ${new Date().toLocaleDateString("es-ES")}`,
    ``,
    `1. Resumen ejecutivo`,
    `Presupuesto del ejercicio: ${money(data.total)}`,
    `Importe pagado: ${money(data.paid)} (${pct(data.paidPct)})`,
    `Presupuesto pendiente: ${money(data.pending)} (${pct(data.pendingPct)})`,
    `Número de movimientos: ${data.movements}`,
    `Mayor partida presupuestaria: ${data.top.name} (${money(data.top.total)})`,
    ``,
    `2. Principales partidas presupuestarias`,
    ...topRows.map((row, index) => `${index + 1}. ${row.name}: ${money(row.total)} (${pct(data.total ? row.total / data.total * 100 : 0)})`),
    ``,
    `3. Lectura automática`,
    autoSummaryText(data),
    ``,
    `4. Cuotas y propiedades`,
    `Propiedades cargadas: ${properties.length}`,
    `Cuota media mensual: ${properties.length ? money(cuotaMedia) : "-"}`,
    ``,
    `5. Conclusión`,
    `El informe resume el presupuesto del ejercicio seleccionado, los pagos ya registrados y el importe pendiente por cubrir en cada categoría.`,
  ].join("\n");
  navigator.clipboard?.writeText(text).then(() => showToast("Resumen copiado al portapapeles.")).catch(() => showToast(text));
}

function showToast(message) {
  const toast = byId("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("show"), 2600);
}

function loadDefaultSeed() {
  const csv = typeof window !== "undefined" ? window.DEFAULT_SEED_CSV : null;
  if (typeof csv !== "string" || !csv.trim()) return;
  try {
    const seeded = parseTabularRows(parseCsvText(csv), "datos.csv").filter(hasValidExercise);
    if (!seeded.length) return;
    movements = seeded;
    initialMovements.length = 0;
    seeded.forEach((item) => initialMovements.push({ ...item }));
    syncSelectedYears("2026");
    state.budgetYear = "2026";
    state.actualYear = "2026";
  } catch (error) {
    console.error("No se pudieron cargar los datos por defecto (2026).", error);
  }
}

loadDefaultSeed();
render();
