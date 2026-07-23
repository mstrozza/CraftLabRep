/* ===========================================================
   CraftLab Hub — datos y renderizado
   =========================================================== */

const apps = [
  {
    id: "calculadora-3d",
    title: "Calculadora 3D",
    description: "Calcula costes, márgenes y presupuestos para piezas impresas en 3D.",
    status: "Disponible",
    url: "./apps/calculadora-3d/",
    featured: true,
    category: "Calculadora",
    lastUpdated: "2026-05"
  },
  {
    id: "mi-hipoteca",
    title: "Simulador de hipoteca",
    description: "Simula tu hipoteca con cuadro de amortización incluido.",
    status: "Disponible",
    url: "./apps/mi-hipoteca/",
    featured: false,
    category: "Calculadora",
    lastUpdated: "2026-05"
  },
  {
    id: "comunidad-prop",
    title: "Gastos de comunidad",
    description: "Control y seguimiento de gastos para comunidades de vecinos.",
    status: "Beta",
    url: "./apps/comunidad-prop/",
    featured: false,
    category: "Gestión",
    lastUpdated: "2026-06"
  },
  {
    id: "editor-visual",
    title: "Editor visual",
    description: "Pruebas de diseño y ajustes rápidos de una escena visual.",
    status: "Beta",
    url: "./apps/editor-visual/",
    featured: false,
    category: "Creatividad",
    lastUpdated: "2026-05"
  },
  {
    id: "comparador-coches",
    title: "Comparador de coches",
    description: "Guarda modelos, precios y kilómetros para comparar opciones.",
    status: "En desarrollo",
    url: "./apps/comparador-coches/",
    featured: false,
    category: "Utilidades",
    lastUpdated: "2026-04"
  }
];

const STATUS_CLASS = {
  "Disponible": "status--available",
  "Beta": "status--beta",
  "En desarrollo": "status--development"
};

function statusPillHTML(status) {
  const cls = STATUS_CLASS[status] || "status--development";
  return `<span class="status ${cls}"><span class="status__dot" aria-hidden="true"></span>${status}</span>`;
}

function renderSummary(list) {
  const available = list.filter((app) => app.status === "Disponible").length;
  const inDevelopment = list.filter((app) => app.status === "En desarrollo").length;

  document.getElementById("countAvailable").textContent = available;
  document.getElementById("countDevelopment").textContent = inDevelopment;
}

function renderFeatured(app) {
  const container = document.getElementById("featuredApp");
  if (!app) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = `
    <a class="featured" href="${app.url}" aria-label="Abrir app destacada: ${app.title}">
      <div class="featured__inner">
        <div class="featured__text">
          <span class="featured__eyebrow">App destacada</span>
          <h2 class="featured__title">${app.title}</h2>
          <p class="featured__desc">${app.description}</p>
          <div class="featured__meta">
            ${statusPillHTML(app.status)}
            <span class="featured__cta">Abrir app →</span>
          </div>
        </div>
        <div class="featured__visual" aria-hidden="true">
          <svg viewBox="0 0 220 220" fill="none">
            <defs>
              <linearGradient id="featuredBlob" x1="0" y1="0" x2="220" y2="220" gradientUnits="userSpaceOnUse">
                <stop offset="0" stop-color="#8FAE9B" stop-opacity="0.35" />
                <stop offset="1" stop-color="#7D98A8" stop-opacity="0.25" />
              </linearGradient>
            </defs>
            <circle cx="110" cy="110" r="95" fill="url(#featuredBlob)" />
            <g stroke="#4F6F58" stroke-width="1.6" stroke-linecap="round" opacity="0.55">
              <rect x="60" y="120" width="18" height="45" rx="4" fill="#FFFFFF" fill-opacity="0.5" />
              <rect x="88" y="95" width="18" height="70" rx="4" fill="#FFFFFF" fill-opacity="0.5" />
              <rect x="116" y="70" width="18" height="95" rx="4" fill="#FFFFFF" fill-opacity="0.5" />
              <rect x="144" y="105" width="18" height="60" rx="4" fill="#FFFFFF" fill-opacity="0.5" />
            </g>
            <path d="M55 60 L165 60 L165 45 L180 68 L165 91 L165 76 L55 76 Z" fill="#7D98A8" opacity="0.3" />
          </svg>
        </div>
      </div>
    </a>
  `;
}

function renderCarousel(list) {
  const carousel = document.getElementById("appCarousel");
  const rest = list.filter((app) => !app.featured);

  carousel.innerHTML = rest
    .map(
      (app) => `
    <a class="app-card" role="listitem" href="${app.url}" aria-label="Abrir ${app.title}: ${app.description}">
      <span class="app-card__title">${app.title}</span>
      <p class="app-card__desc">${app.description}</p>
      <div class="app-card__footer">
        ${statusPillHTML(app.status)}
        <span class="app-card__cta">Abrir →</span>
      </div>
    </a>`
    )
    .join("");
}

function setupCarouselArrows() {
  const carousel = document.getElementById("appCarousel");
  const prev = document.getElementById("arrowPrev");
  const next = document.getElementById("arrowNext");

  if (!carousel || !prev || !next) return;

  const scrollByCard = (direction) => {
    const card = carousel.querySelector(".app-card");
    const distance = card ? card.getBoundingClientRect().width + 24 : 280;
    carousel.scrollBy({ left: distance * direction, behavior: "smooth" });
  };

  prev.addEventListener("click", () => scrollByCard(-1));
  next.addEventListener("click", () => scrollByCard(1));
}

function init() {
  renderSummary(apps);
  renderFeatured(apps.find((app) => app.featured));
  renderCarousel(apps);
  setupCarouselArrows();
}

document.addEventListener("DOMContentLoaded", init);
