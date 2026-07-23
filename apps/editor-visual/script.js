const app = document.querySelector("#visualEditor");
const stage = document.querySelector("#stage");
const uploadCard = document.querySelector("#uploadCard");
const imageInput = document.querySelector("#imageInput");
const previewImage = document.querySelector("#previewImage");
const imageStatus = document.querySelector("#imageStatus");
const panelToggle = document.querySelector("#panelToggle");
const editorPanel = document.querySelector("#editorPanel");
const presetsPanel = document.querySelector("#presetsPanel");
const exportPanel = document.querySelector("#exportPanel");
const presetModal = document.querySelector("#presetModal");
const presetForm = document.querySelector("#presetForm");
const presetNameInput = document.querySelector("#presetNameInput");
const presetModalTitle = document.querySelector("#presetModalTitle");
const presetModalCopy = document.querySelector("#presetModalCopy");
const presetSubmitButton = document.querySelector("#presetSubmitButton");
const presetList = document.querySelector("#presetList");
const presetsNav = document.querySelector("#presetsNav");
const exportNav = document.querySelector("#exportNav");
const exportStatus = document.querySelector("#exportStatus");
const webExportModal = document.querySelector("#webExportModal");
const webExportForm = document.querySelector("#webExportForm");
const webExportNameInput = document.querySelector("#webExportNameInput");
const exportControls = {
  format: document.querySelector("#exportFormat"),
  preset: document.querySelector("#exportPreset"),
  width: document.querySelector("#exportWidth"),
  height: document.querySelector("#exportHeight"),
  quality: document.querySelector("#exportQuality"),
  includeImage: document.querySelector("#exportIncludeImage"),
  includeParticles: document.querySelector("#exportIncludeParticles"),
  includeBackgroundEffects: document.querySelector("#exportIncludeBackgroundEffects"),
  includeLighting: document.querySelector("#exportIncludeLighting"),
};
const particleCanvas = document.querySelector("#particleCanvas");
const particleContext = particleCanvas.getContext("2d");
const particleCustomRow = document.querySelector("#particleCustomRow");

const PRESET_STORAGE_KEY = "craftlab-editor-visual-presets";

const controls = {
  showImage: document.querySelector("#showImage"),
  accentColor: document.querySelector("#accentColor"),
  imageSize: document.querySelector("#imageSize"),
  halo: document.querySelector("#halo"),
  shadow: document.querySelector("#shadow"),
  brightness: document.querySelector("#brightness"),
  opacity: document.querySelector("#opacity"),
  blur: document.querySelector("#blur"),
  contrast: document.querySelector("#contrast"),
  saturation: document.querySelector("#saturation"),
  rotation: document.querySelector("#rotation"),
  elevation: document.querySelector("#elevation"),
  backAura: document.querySelector("#backAura"),
  underlight: document.querySelector("#underlight"),
  bgColorOne: document.querySelector("#bgColorOne"),
  bgColorTwo: document.querySelector("#bgColorTwo"),
  gradientType: document.querySelector("#gradientType"),
  invertGradient: document.querySelector("#invertGradient"),
  bgIntensity: document.querySelector("#bgIntensity"),
  vignette: document.querySelector("#vignette"),
  bgMotion: document.querySelector("#bgMotion"),
  bgAnimation: document.querySelector("#bgAnimation"),
  particlesEnabled: document.querySelector("#particlesEnabled"),
  particleAmount: document.querySelector("#particleAmount"),
  particleSize: document.querySelector("#particleSize"),
  particleOpacity: document.querySelector("#particleOpacity"),
  particleSpeed: document.querySelector("#particleSpeed"),
  particleColorMode: document.querySelector("#particleColorMode"),
  particleCustomColor: document.querySelector("#particleCustomColor"),
  particleType: document.querySelector("#particleType"),
  floatMotion: document.querySelector("#floatMotion"),
  parallax: document.querySelector("#parallax"),
  haloPulse: document.querySelector("#haloPulse"),
};

const state = {
  showImage: true,
  accent: "#a2a2d3",
  imageSize: 50,
  halo: 0,
  shadow: 0,
  brightness: 50,
  opacity: 100,
  blur: 0,
  contrast: 50,
  saturation: 50,
  rotation: 50,
  elevation: 50,
  backAura: 0,
  underlight: 0,
  bgColorOne: "#080a0f",
  bgColorTwo: "#111827",
  gradientType: "linear",
  invertGradient: false,
  bgIntensity: 0,
  vignette: 0,
  bgMotion: false,
  bgAnimation: "breathe",
  particlesEnabled: false,
  particleAmount: 36,
  particleSize: 34,
  particleOpacity: 42,
  particleSpeed: 32,
  particleColorMode: "accent",
  particleCustomColor: "#a2a2d3",
  particleType: "depth",
  floatMotion: false,
  parallax: false,
  haloPulse: false,
};

let currentImageUrl = "";
let history = [];
let future = [];
let activePanel = "editor";
let editingPresetId = "";
let particles = [];
let particleAnimationId = 0;
let lastParticleTime = 0;
let particleSignature = "";

function readPresets() {
  try {
    const parsed = JSON.parse(localStorage.getItem(PRESET_STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writePresets(presets) {
  localStorage.setItem(PRESET_STORAGE_KEY, JSON.stringify(presets));
}

function openPresetModal(mode = "create", preset = null) {
  editingPresetId = mode === "edit" && preset ? preset.id : "";
  presetModalTitle.textContent = mode === "edit" ? "Editar preset" : "Guardar configuracion";
  presetModalCopy.textContent = mode === "edit"
    ? "Actualiza el nombre de este perfil guardado."
    : "Asigna un nombre para recuperar estos ajustes visuales mas tarde.";
  presetSubmitButton.textContent = mode === "edit" ? "Guardar cambios" : "Guardar";
  presetNameInput.value = preset?.name || "";
  presetModal.classList.add("open");
  presetNameInput.focus();
  presetNameInput.select();
}

function closePresetModal() {
  presetModal.classList.remove("open");
  editingPresetId = "";
}

function openWebExportModal() {
  webExportNameInput.value = "";
  webExportModal.classList.add("open");
  webExportNameInput.focus();
}

function closeWebExportModal() {
  webExportModal.classList.remove("open");
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return [clean.slice(0, 2), clean.slice(2, 4), clean.slice(4, 6)]
    .map((part) => Number.parseInt(part, 16))
    .join(" ");
}

function hexToRgbArray(hex) {
  const clean = hex.replace("#", "");
  return [clean.slice(0, 2), clean.slice(2, 4), clean.slice(4, 6)]
    .map((part) => Number.parseInt(part, 16));
}

function clampChannel(value) {
  return Math.round(Math.min(Math.max(value, 0), 255));
}

function mixColor(colorA, colorB, amount) {
  return colorA.map((channel, index) => clampChannel(channel + (colorB[index] - channel) * amount));
}

function rgbString(color) {
  return color.join(", ");
}

function sanitizePackageName(value) {
  return value
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

function getImageExtension(type) {
  const extensions = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/webp": "webp",
    "image/svg+xml": "svg",
  };
  return extensions[type] || "png";
}

function pushHistory() {
  history.push({ ...state });
  future = [];
}

function toNumber(value) {
  return Number.parseFloat(value) || 0;
}

function toScale150(value) {
  return (toNumber(value) * 1.5) / 100;
}

function toCenteredRange(value, range) {
  return ((toNumber(value) - 50) / 50) * range;
}

function toNeutralEffect(value) {
  const amount = toNumber(value);
  return amount <= 50 ? amount / 50 : 1 + ((amount - 50) / 50) * .5;
}

function buildBackgroundLayer() {
  const start = state.invertGradient ? "var(--bg-color-two)" : "var(--bg-color-one)";
  const end = state.invertGradient ? "var(--bg-color-one)" : "var(--bg-color-two)";
  const gradients = {
    linear: `linear-gradient(180deg, ${start} 0%, ${end} 100%)`,
    diagonal: `linear-gradient(135deg, ${start} 0%, ${end} 100%)`,
    radial: `radial-gradient(circle at 50% 42%, ${start} 0%, ${end} 74%)`,
    soft: `linear-gradient(180deg, ${start} 0%, color-mix(in srgb, ${start} 48%, ${end}) 52%, ${end} 100%)`,
  };
  return gradients[state.gradientType] || gradients.linear;
}

function getParticleColorHex() {
  const colors = {
    accent: state.accent,
    bgOne: state.bgColorOne,
    bgTwo: state.bgColorTwo,
    custom: state.particleCustomColor,
  };
  return colors[state.particleColorMode] || state.accent;
}

function getParticleColorRgb() {
  return hexToRgb(getParticleColorHex()).replaceAll(" ", ", ");
}

function resizeParticleCanvas() {
  const rect = stage.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(1, Math.round(rect.width * ratio));
  const height = Math.max(1, Math.round(rect.height * ratio));

  if (particleCanvas.width !== width || particleCanvas.height !== height) {
    particleCanvas.width = width;
    particleCanvas.height = height;
    particleCanvas.style.width = `${rect.width}px`;
    particleCanvas.style.height = `${rect.height}px`;
    particleContext.setTransform(ratio, 0, 0, ratio, 0, 0);
    particles = [];
    particleSignature = "";
  }

  return { width: rect.width, height: rect.height };
}

function createShootingParticle(width, height, baseSize) {
  const fromInside = Math.random() < .48;
  const angle = (5 + Math.random() * 15) * Math.PI / 180;
  const tail = 95 + Math.random() * 210;
  const fastBurst = Math.random() < .26 ? 1.55 + Math.random() * .85 : 1;
  const speedFactor = (.72 + Math.random() * 1.75) * fastBurst;
  const duration = fromInside ? 38 + Math.random() * 70 : 72 + Math.random() * 118;
  const age = fromInside ? Math.random() * duration * .28 : 0;
  let x;
  let y;

  if (fromInside) {
    x = width * (.02 + Math.random() * .58);
    y = height * (.08 + Math.random() * .78);
  } else {
    x = -tail - Math.random() * width * .24;
    y = height * (.04 + Math.random() * .84);
  }

  return {
    x,
    y,
    size: Math.max(.45, baseSize * (.34 + Math.random() * .75)),
    speed: speedFactor,
    angle,
    alpha: .36 + Math.random() * .64,
    twinkle: Math.random() * Math.PI * 2,
    lineLength: tail,
    life: duration - age,
    age,
    duration,
    phase: Math.random() * Math.PI * 2,
    depth: .25 + Math.random() * .95,
  };
}

function createParticle(width, height, resetY = false) {
  const type = state.particleType;
  const baseSize = 1 + (state.particleSize / 100) * 6;
  const sizeFactors = { network: .72, smoke: 4.2, fireflies: .86, shooting: .7, ripples: 3.8, bokeh: 7.2, depth: .82 };
  const sizeFactor = sizeFactors[type] || 1;
  const speedBase = .08 + (state.particleSpeed / 100) * .72;
  const edgeOffset = 36;
  const isRising = !["network", "shooting", "ripples", "bokeh", "depth"].includes(type);
  if (type === "shooting") return createShootingParticle(width, height, baseSize * sizeFactor);
  const smokeDuration = 120 + Math.random() * 155;
  const smokeAge = type === "smoke" ? Math.random() * smokeDuration * .72 : 0;

  const initialY = type === "smoke"
    ? height * (.82 + Math.random() * .2) - smokeAge * (height * .0022)
    : type === "ripples"
        ? height * (.34 + Math.random() * .52)
        : Math.random() * height;
  const depth = .25 + Math.random() * .95;

  return {
    x: Math.random() * width,
    y: resetY && isRising ? height + edgeOffset : initialY,
    size: Math.max(.35, baseSize * sizeFactor * (.45 + Math.random() * 1.15)),
    speed: type === "smoke" ? speedBase * (.12 + Math.random() * .28) : speedBase * (.45 + Math.random() * 1.35),
    drift: type === "smoke" ? (Math.random() - .5) * (.22 + Math.random() * .34) : (Math.random() - .5) * .35,
    vx: (Math.random() - .5) * (.12 + state.particleSpeed / 100 * .34),
    vy: (Math.random() - .5) * (.12 + state.particleSpeed / 100 * .34),
    angle: -Math.PI / 2 + (Math.random() - .5) * .65,
    alpha: .45 + Math.random() * .55,
    twinkle: Math.random() * Math.PI * 2,
    lineLength: 10 + Math.random() * 26,
    life: type === "smoke" ? smokeDuration - smokeAge : .45 + Math.random() * .55,
    maxLife: .75 + Math.random() * .65,
    age: type === "smoke" ? smokeAge : 0,
    duration: type === "smoke" ? smokeDuration : 1,
    spread: type === "smoke" ? .78 + Math.random() * 1.22 : 1,
    layer: type === "smoke" ? .55 + Math.random() * .85 : 1,
    rotation: Math.random() * Math.PI,
    radius: type === "ripples" ? Math.random() * Math.max(width, height) * .18 : 0,
    maxRadius: type === "ripples" ? Math.max(width, height) * (.22 + Math.random() * .32) : 0,
    phase: Math.random() * Math.PI * 2,
    depth,
  };
}

function getParticleCount(width, height) {
  const areaRatio = Math.max(.16, Math.min((width * height) / (1180 * 760), 1.25));
  const typeMultipliers = { network: .52, smoke: .28, fireflies: .42, shooting: .07, ripples: .11, bokeh: .18, depth: .84 };
  const baseCount = 18 + state.particleAmount * 2.1;
  return state.particlesEnabled
    ? Math.round(baseCount * areaRatio * (typeMultipliers[state.particleType] || 1))
    : 0;
}

function resetParticles() {
  const { width, height } = resizeParticleCanvas();
  const count = getParticleCount(width, height);
  particles = Array.from({ length: count }, () => createParticle(width, height));
}

function syncParticleSystem() {
  const color = getParticleColorHex();
  document.documentElement.style.setProperty("--particle-color", color);
  controls.particleCustomColor.style.backgroundColor = color;
  particleCustomRow.hidden = state.particleColorMode !== "custom";

  const signature = [
    state.particlesEnabled,
    state.particleAmount,
    state.particleSize,
    state.particleSpeed,
    state.particleType,
    Math.round(stage.getBoundingClientRect().width),
    Math.round(stage.getBoundingClientRect().height),
  ].join("|");

  if (signature !== particleSignature) {
    particleSignature = signature;
    resetParticles();
  }

  if (state.particlesEnabled && !particleAnimationId) {
    lastParticleTime = performance.now();
    particleAnimationId = window.requestAnimationFrame(drawParticles);
  }

  if (!state.particlesEnabled) {
    if (particleAnimationId) window.cancelAnimationFrame(particleAnimationId);
    particleAnimationId = 0;
    particleContext.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
  }
}

function drawParticle(particle, color, opacity) {
  const type = state.particleType;
  const twinkle = .65 + Math.sin(particle.twinkle) * .35;
  const alpha = opacity * particle.alpha * twinkle;

  particleContext.save();
  particleContext.globalAlpha = Math.max(0, Math.min(alpha, 1));
  particleContext.strokeStyle = `rgba(${color}, .95)`;
  particleContext.fillStyle = `rgba(${color}, .95)`;
  particleContext.shadowColor = `rgba(${color}, .65)`;
  particleContext.shadowBlur = 12;

  if (type === "smoke") {
    const progress = Math.max(0, Math.min(particle.age / particle.duration, 1));
    const fade = Math.sin(progress * Math.PI) * (1 - progress * .12);
    const radius = particle.size * (3.8 + progress * 7.4) * particle.layer;
    const smokeAlpha = opacity * particle.alpha * fade;
    particleContext.globalAlpha = 1;
    particleContext.shadowBlur = 0;
    particleContext.globalCompositeOperation = "screen";

    for (let layer = 0; layer < 3; layer += 1) {
      const layerScale = 1 + layer * .34;
      const offsetX = Math.sin(particle.phase + layer * 1.7) * radius * (.11 + layer * .04);
      const offsetY = Math.cos(particle.phase * .72 + layer) * radius * (.05 + layer * .035);
      const x = particle.x + offsetX;
      const y = particle.y + offsetY;
      const layerRadius = radius * layerScale;
      const gradient = particleContext.createRadialGradient(x, y, 0, x, y, layerRadius);
      gradient.addColorStop(0, `rgba(${color}, ${Math.min(smokeAlpha * (.16 - layer * .028), .2)})`);
      gradient.addColorStop(.34, `rgba(${color}, ${Math.min(smokeAlpha * (.08 - layer * .012), .12)})`);
      gradient.addColorStop(.72, `rgba(${color}, ${Math.min(smokeAlpha * .026, .05)})`);
      gradient.addColorStop(1, `rgba(${color}, 0)`);
      particleContext.fillStyle = gradient;
      particleContext.beginPath();
      particleContext.ellipse(
        x,
        y,
        layerRadius * (1.28 + particle.spread * .22),
        layerRadius * (.58 + progress * .28),
        particle.rotation + Math.sin(particle.phase + layer) * .38,
        0,
        Math.PI * 2
      );
      particleContext.fill();
    }
  } else if (type === "shooting") {
    const progress = Math.max(0, Math.min(particle.age / particle.duration, 1));
    const fade = Math.sin(progress * Math.PI);
    const shootingAlpha = opacity * particle.alpha * fade;
    const tail = particle.lineLength;
    const endX = particle.x - Math.cos(particle.angle) * tail;
    const endY = particle.y - Math.sin(particle.angle) * tail;
    const gradient = particleContext.createLinearGradient(particle.x, particle.y, endX, endY);
    gradient.addColorStop(0, `rgba(${color}, ${Math.min(shootingAlpha * 1.2, .95)})`);
    gradient.addColorStop(.24, `rgba(${color}, ${Math.min(shootingAlpha * .44, .46)})`);
    gradient.addColorStop(.68, `rgba(${color}, ${Math.min(shootingAlpha * .12, .16)})`);
    gradient.addColorStop(1, `rgba(${color}, 0)`);
    particleContext.globalAlpha = 1;
    particleContext.strokeStyle = gradient;
    particleContext.lineWidth = Math.max(.65, particle.size * .88);
    particleContext.shadowBlur = 10 + particle.size * 4;
    particleContext.beginPath();
    particleContext.moveTo(particle.x, particle.y);
    particleContext.lineTo(endX, endY);
    particleContext.stroke();
    particleContext.fillStyle = `rgba(${color}, ${Math.min(shootingAlpha, .95)})`;
    particleContext.beginPath();
    particleContext.arc(particle.x, particle.y, particle.size * 1.05, 0, Math.PI * 2);
    particleContext.fill();
  } else if (type === "ripples") {
    const progress = Math.max(0, Math.min(particle.radius / particle.maxRadius, 1));
    const ringAlpha = opacity * particle.alpha * (1 - progress) * .72;
    particleContext.globalAlpha = 1;
    particleContext.shadowBlur = 0;
    particleContext.strokeStyle = `rgba(${color}, ${ringAlpha})`;
    particleContext.lineWidth = Math.max(1, particle.size * .32);
    particleContext.beginPath();
    particleContext.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    particleContext.stroke();
    particleContext.strokeStyle = `rgba(${color}, ${ringAlpha * .32})`;
    particleContext.lineWidth = Math.max(.5, particle.size * .18);
    particleContext.beginPath();
    particleContext.arc(particle.x, particle.y, particle.radius * .68, 0, Math.PI * 2);
    particleContext.stroke();
  } else if (type === "bokeh") {
    const radius = particle.size * (4.5 + Math.sin(particle.phase) * .9);
    const gradient = particleContext.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, radius);
    gradient.addColorStop(0, `rgba(${color}, ${Math.min(alpha * .32, .34)})`);
    gradient.addColorStop(.42, `rgba(${color}, ${Math.min(alpha * .14, .18)})`);
    gradient.addColorStop(1, `rgba(${color}, 0)`);
    particleContext.globalAlpha = 1;
    particleContext.fillStyle = gradient;
    particleContext.shadowBlur = 0;
    particleContext.beginPath();
    particleContext.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
    particleContext.fill();
  } else if (type === "fireflies") {
    const pulse = .55 + Math.sin(particle.phase * 1.7) * .45;
    const glowRadius = particle.size * (5 + pulse * 4);
    const gradient = particleContext.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, glowRadius);
    gradient.addColorStop(0, `rgba(${color}, ${Math.min(alpha * .84, .9)})`);
    gradient.addColorStop(.3, `rgba(${color}, ${Math.min(alpha * .34, .44)})`);
    gradient.addColorStop(1, `rgba(${color}, 0)`);
    particleContext.globalAlpha = 1;
    particleContext.fillStyle = gradient;
    particleContext.shadowBlur = 0;
    particleContext.beginPath();
    particleContext.arc(particle.x, particle.y, glowRadius, 0, Math.PI * 2);
    particleContext.fill();
    particleContext.fillStyle = `rgba(${color}, ${Math.min(alpha, .95)})`;
    particleContext.beginPath();
    particleContext.arc(particle.x, particle.y, Math.max(.75, particle.size * .65), 0, Math.PI * 2);
    particleContext.fill();
  } else if (type === "depth") {
    const depthAlpha = Math.min(alpha * (.48 + particle.depth * .74), 1);
    const depthSize = particle.size * (.65 + particle.depth * 1.8);
    particleContext.globalAlpha = depthAlpha;
    particleContext.shadowBlur = 6 + particle.depth * 14;
    particleContext.beginPath();
    particleContext.arc(particle.x, particle.y, depthSize, 0, Math.PI * 2);
    particleContext.fill();
  } else if (type === "network") {
    particleContext.shadowBlur = 8;
    particleContext.beginPath();
    particleContext.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    particleContext.fill();
  } else {
    particleContext.beginPath();
    particleContext.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    particleContext.fill();
  }

  particleContext.restore();
}

function drawNetworkConnections(color, opacity) {
  if (state.particleType !== "network") return;
  const maxDistance = 96 + state.particleAmount * 1.05;

  particleContext.save();
  particleContext.lineWidth = Math.max(.35, state.particleSize / 100 * 1.25);
  particleContext.shadowBlur = 0;

  for (let i = 0; i < particles.length; i += 1) {
    for (let j = i + 1; j < particles.length; j += 1) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const distance = Math.hypot(dx, dy);
      if (distance > maxDistance) continue;

      const strength = (1 - distance / maxDistance) * opacity * .42;
      particleContext.strokeStyle = `rgba(${color}, ${Math.max(0, Math.min(strength, .5))})`;
      particleContext.beginPath();
      particleContext.moveTo(particles[i].x, particles[i].y);
      particleContext.lineTo(particles[j].x, particles[j].y);
      particleContext.stroke();
    }
  }

  particleContext.restore();
}

function updateParticle(particle, delta, width, height) {
  const type = state.particleType;
  particle.twinkle += .018 * delta + (state.particleSpeed / 100) * .035;
  particle.phase += .012 * delta;

  if (type === "network") {
    particle.x += particle.vx * delta;
    particle.y += particle.vy * delta;
    if (particle.x < 0 || particle.x > width) particle.vx *= -1;
    if (particle.y < 0 || particle.y > height) particle.vy *= -1;
    particle.x = Math.max(0, Math.min(width, particle.x));
    particle.y = Math.max(0, Math.min(height, particle.y));
  } else if (type === "shooting") {
    const speed = (3.2 + state.particleSpeed / 100 * 5.3) * particle.speed * delta;
    particle.x += Math.cos(particle.angle) * speed;
    particle.y += Math.sin(particle.angle) * speed;
    particle.age += delta;
    particle.life = particle.duration - particle.age;
    const margin = particle.lineLength * 1.25;
    if (particle.x > width + margin || particle.x < -margin || particle.y > height + margin || particle.y < -margin || particle.life <= 0) return createParticle(width, height);
  } else if (type === "ripples") {
    particle.radius += (.8 + state.particleSpeed / 100 * 2.4) * delta;
    if (particle.radius > particle.maxRadius) return createParticle(width, height);
  } else if (type === "bokeh") {
    particle.x += (particle.drift * .42 + Math.sin(particle.phase) * .045) * delta;
    particle.y += (.035 - particle.speed * .16) * delta;
    if (particle.y < -particle.size * 8 || particle.x < -particle.size * 8 || particle.x > width + particle.size * 8) return createParticle(width, height);
  } else if (type === "fireflies") {
    particle.x += (particle.vx * 1.8 + Math.sin(particle.phase) * .22) * delta;
    particle.y += (particle.vy * 1.8 + Math.cos(particle.phase * .72) * .16) * delta;
    if (particle.x < -28) particle.x = width + 28;
    if (particle.x > width + 28) particle.x = -28;
    if (particle.y < -28) particle.y = height + 28;
    if (particle.y > height + 28) particle.y = -28;
  } else if (type === "depth") {
    particle.x += particle.vx * delta * (.6 + particle.depth * 1.5);
    particle.y -= particle.speed * delta * (.25 + particle.depth * 1.6);
    if (particle.y < -24 || particle.x < -32 || particle.x > width + 32) return createParticle(width, height, true);
  } else if (type === "smoke") {
    const progress = Math.max(0, Math.min(particle.age / particle.duration, 1));
    particle.x += (particle.drift + Math.sin(particle.phase * .8) * (.16 + progress * .28)) * delta;
    particle.y -= particle.speed * delta * (.42 + progress * .8);
    particle.age += delta;
    particle.life = particle.duration - particle.age;
    if (progress >= 1 || particle.y < height * .3 || particle.x < -140 || particle.x > width + 140) return createParticle(width, height, true);
  } else {
    particle.x += particle.drift * delta;
    particle.y -= particle.speed * delta;
    if (particle.y < -32 || particle.x < -48 || particle.x > width + 48) return createParticle(width, height, true);
  }

  return particle;
}

function drawParticles(time) {
  const { width, height } = resizeParticleCanvas();
  const delta = Math.min((time - lastParticleTime) / 16.67, 2.4);
  const color = getParticleColorRgb();
  const opacity = state.particleOpacity / 100;

  lastParticleTime = time;
  particleContext.clearRect(0, 0, width, height);
  drawNetworkConnections(color, opacity);
  particles.forEach((particle, index) => {
    particles[index] = updateParticle(particle, delta, width, height);
    drawParticle(particles[index], color, opacity);
  });

  particleAnimationId = state.particlesEnabled
    ? window.requestAnimationFrame(drawParticles)
    : 0;
}

function drawExportBackground(ctx, width, height, includeEffects) {
  const first = hexToRgbArray(state.invertGradient ? state.bgColorTwo : state.bgColorOne);
  const second = hexToRgbArray(state.invertGradient ? state.bgColorOne : state.bgColorTwo);
  const start = `rgb(${rgbString(first)})`;
  const end = `rgb(${rgbString(second)})`;
  let gradient;

  if (state.gradientType === "radial") {
    gradient = ctx.createRadialGradient(width * .5, height * .42, 0, width * .5, height * .42, Math.max(width, height) * .74);
    gradient.addColorStop(0, start);
    gradient.addColorStop(1, end);
  } else {
    const diagonal = state.gradientType === "diagonal";
    gradient = ctx.createLinearGradient(0, 0, diagonal ? width : 0, height);
    gradient.addColorStop(0, start);
    if (state.gradientType === "soft") gradient.addColorStop(.52, `rgb(${rgbString(mixColor(first, second, .52))})`);
    gradient.addColorStop(1, end);
  }

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  if (!includeEffects) return;

  const accent = hexToRgbArray(state.accent);
  const bgGlow = toScale150(state.bgIntensity);
  if (bgGlow > 0) {
    const glow = ctx.createRadialGradient(width * .5, height * .48, 0, width * .5, height * .48, Math.max(width, height) * .52);
    glow.addColorStop(0, `rgba(${rgbString(accent)}, ${Math.min(bgGlow * .22, .32)})`);
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);
  }

  const vignette = toScale150(state.vignette);
  if (vignette > 0) {
    const radius = Math.max(width, height) * .72;
    const shade = ctx.createRadialGradient(width * .5, height * .42, radius * .28, width * .5, height * .42, radius);
    shade.addColorStop(0, "rgba(0, 0, 0, 0)");
    shade.addColorStop(1, `rgba(0, 0, 0, ${Math.min(.12 + vignette * .34, .68)})`);
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, width, height);
  }
}

function createExportShootingParticle(width, height, baseSize) {
  const fromInside = Math.random() < .62;
  const angle = (5 + Math.random() * 15) * Math.PI / 180;
  const tail = 95 + Math.random() * 210;
  const duration = fromInside ? 38 + Math.random() * 70 : 72 + Math.random() * 118;
  const age = Math.random() * duration;
  let x;
  let y;

  if (fromInside) {
    x = width * (.02 + Math.random() * .58);
    y = height * (.08 + Math.random() * .78);
  } else {
    x = -tail + Math.random() * width * .55;
    y = height * (.04 + Math.random() * .84);
  }

  return {
    x,
    y,
    size: Math.max(.45, baseSize * (.34 + Math.random() * .75)),
    alpha: .36 + Math.random() * .64,
    life: duration - age,
    age,
    duration,
    phase: Math.random() * Math.PI * 2,
    angle,
    lineLength: tail,
    depth: .25 + Math.random() * .95,
  };
}

function createExportParticle(width, height) {
  const type = state.particleType;
  const baseSize = 1 + (state.particleSize / 100) * 6;
  const sizeFactors = { network: .72, smoke: 4.2, fireflies: .86, shooting: .7, ripples: 3.8, bokeh: 7.2, depth: .82 };
  const sizeFactor = sizeFactors[type] || 1;
  const depth = .25 + Math.random() * .95;
  if (type === "shooting") return createExportShootingParticle(width, height, baseSize * sizeFactor);
  const smokeDuration = 120 + Math.random() * 155;
  const smokeAge = type === "smoke" ? Math.random() * smokeDuration : 0;

  return {
    x: Math.random() * width,
    y: type === "smoke"
      ? height * (.82 + Math.random() * .2) - smokeAge * (height * .0022)
      : type === "ripples"
          ? height * (.34 + Math.random() * .52)
          : Math.random() * height,
    size: Math.max(.35, baseSize * sizeFactor * (.45 + Math.random() * 1.15)),
    alpha: .45 + Math.random() * .55,
    life: type === "smoke" ? smokeDuration - smokeAge : .45 + Math.random() * .55,
    age: type === "smoke" ? smokeAge : 0,
    duration: type === "smoke" ? smokeDuration : 1,
    spread: type === "smoke" ? .78 + Math.random() * 1.22 : 1,
    layer: type === "smoke" ? .55 + Math.random() * .85 : 1,
    rotation: Math.random() * Math.PI,
    phase: Math.random() * Math.PI * 2,
    angle: 0,
    lineLength: 10 + Math.random() * 26,
    radius: type === "ripples" ? Math.max(width, height) * (.08 + Math.random() * .28) : 0,
    maxRadius: type === "ripples" ? Math.max(width, height) * (.22 + Math.random() * .32) : 0,
    depth,
  };
}

function drawExportParticle(ctx, particle, color, opacity) {
  const type = state.particleType;
  const alpha = opacity * particle.alpha;

  ctx.save();
  ctx.fillStyle = `rgba(${color}, ${Math.min(alpha, 1)})`;
  ctx.strokeStyle = `rgba(${color}, ${Math.min(alpha, 1)})`;
  ctx.shadowColor = `rgba(${color}, .65)`;
  ctx.shadowBlur = type === "smoke" ? 0 : 12;

  if (type === "smoke") {
    const progress = Math.max(0, Math.min(particle.age / particle.duration, 1));
    const fade = Math.sin(progress * Math.PI) * (1 - progress * .12);
    const radius = particle.size * (3.8 + progress * 7.4) * particle.layer;
    const smokeAlpha = opacity * particle.alpha * fade;
    ctx.globalCompositeOperation = "screen";

    for (let layer = 0; layer < 3; layer += 1) {
      const layerScale = 1 + layer * .34;
      const offsetX = Math.sin(particle.phase + layer * 1.7) * radius * (.11 + layer * .04);
      const offsetY = Math.cos(particle.phase * .72 + layer) * radius * (.05 + layer * .035);
      const x = particle.x + offsetX;
      const y = particle.y + offsetY;
      const layerRadius = radius * layerScale;
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, layerRadius);
      gradient.addColorStop(0, `rgba(${color}, ${Math.min(smokeAlpha * (.16 - layer * .028), .2)})`);
      gradient.addColorStop(.34, `rgba(${color}, ${Math.min(smokeAlpha * (.08 - layer * .012), .12)})`);
      gradient.addColorStop(.72, `rgba(${color}, ${Math.min(smokeAlpha * .026, .05)})`);
      gradient.addColorStop(1, `rgba(${color}, 0)`);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.ellipse(
        x,
        y,
        layerRadius * (1.28 + particle.spread * .22),
        layerRadius * (.58 + progress * .28),
        particle.rotation + Math.sin(particle.phase + layer) * .38,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  } else if (type === "shooting") {
    const progress = Math.max(0, Math.min(particle.age / particle.duration, 1));
    const fade = Math.sin(progress * Math.PI);
    const shootingAlpha = opacity * particle.alpha * fade;
    const endX = particle.x - Math.cos(particle.angle) * particle.lineLength;
    const endY = particle.y - Math.sin(particle.angle) * particle.lineLength;
    const gradient = ctx.createLinearGradient(particle.x, particle.y, endX, endY);
    gradient.addColorStop(0, `rgba(${color}, ${Math.min(shootingAlpha * 1.2, .95)})`);
    gradient.addColorStop(.24, `rgba(${color}, ${Math.min(shootingAlpha * .44, .46)})`);
    gradient.addColorStop(.68, `rgba(${color}, ${Math.min(shootingAlpha * .12, .16)})`);
    gradient.addColorStop(1, `rgba(${color}, 0)`);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = Math.max(.65, particle.size * .88);
    ctx.shadowBlur = 10 + particle.size * 4;
    ctx.beginPath();
    ctx.moveTo(particle.x, particle.y);
    ctx.lineTo(endX, endY);
    ctx.stroke();
  } else if (type === "ripples") {
    const progress = Math.max(0, Math.min(particle.radius / particle.maxRadius, 1));
    const ringAlpha = opacity * particle.alpha * (1 - progress) * .72;
    ctx.shadowBlur = 0;
    ctx.strokeStyle = `rgba(${color}, ${ringAlpha})`;
    ctx.lineWidth = Math.max(1, particle.size * .32);
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    ctx.stroke();
  } else if (type === "bokeh" || type === "fireflies") {
    const radius = type === "bokeh" ? particle.size * (4.5 + Math.sin(particle.phase) * .9) : particle.size * (5 + Math.sin(particle.phase * 1.7) * 3.5);
    const gradient = ctx.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, radius);
    gradient.addColorStop(0, `rgba(${color}, ${Math.min(alpha * (type === "bokeh" ? .32 : .84), type === "bokeh" ? .34 : .9)})`);
    gradient.addColorStop(.36, `rgba(${color}, ${Math.min(alpha * .28, .42)})`);
    gradient.addColorStop(1, `rgba(${color}, 0)`);
    ctx.fillStyle = gradient;
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === "depth") {
    ctx.globalAlpha = Math.min(alpha * (.48 + particle.depth * .74), 1);
    ctx.shadowBlur = 6 + particle.depth * 14;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size * (.65 + particle.depth * 1.8), 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawExportParticles(ctx, width, height) {
  if (!state.particlesEnabled) return;
  const color = getParticleColorRgb();
  const opacity = state.particleOpacity / 100;
  const count = getParticleCount(width, height);
  const exportParticles = Array.from({ length: count }, () => createExportParticle(width, height));

  if (state.particleType === "network") {
    const maxDistance = 96 + state.particleAmount * 1.05;
    ctx.save();
    ctx.lineWidth = Math.max(.35, state.particleSize / 100 * 1.25);
    for (let i = 0; i < exportParticles.length; i += 1) {
      for (let j = i + 1; j < exportParticles.length; j += 1) {
        const dx = exportParticles[i].x - exportParticles[j].x;
        const dy = exportParticles[i].y - exportParticles[j].y;
        const distance = Math.hypot(dx, dy);
        if (distance > maxDistance) continue;
        const strength = (1 - distance / maxDistance) * opacity * .42;
        ctx.strokeStyle = `rgba(${color}, ${Math.max(0, Math.min(strength, .5))})`;
        ctx.beginPath();
        ctx.moveTo(exportParticles[i].x, exportParticles[i].y);
        ctx.lineTo(exportParticles[j].x, exportParticles[j].y);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  exportParticles.forEach((particle) => drawExportParticle(ctx, particle, color, opacity));
}

async function drawExportImage(ctx, width, height, includeLighting) {
  if (!state.showImage) return;
  if (!currentImageUrl || !previewImage.complete || !previewImage.naturalWidth) return;
  if (previewImage.decode) {
    try { await previewImage.decode(); } catch { /* Keep export available if decode already completed. */ }
  }

  const accent = hexToRgbArray(state.accent);
  const isMobile = height > width;
  const imageScale = toScale150(state.imageSize);
  const baseWidth = width * (isMobile ? .64 : .58);
  const imageWidth = Math.min(baseWidth * imageScale, width * .92);
  const imageHeight = Math.min(imageWidth * (previewImage.naturalHeight / previewImage.naturalWidth), height * .72);
  const drawWidth = imageHeight === height * .72 ? imageHeight * (previewImage.naturalWidth / previewImage.naturalHeight) : imageWidth;
  const drawHeight = imageHeight;
  const x = width / 2;
  const y = height / 2 - toCenteredRange(state.elevation, 120) * (height / 876);
  const rotation = toCenteredRange(state.rotation, 180) * Math.PI / 180;

  if (includeLighting) {
    const aura = toScale150(state.backAura);
    if (aura > 0) {
      const radius = Math.max(drawWidth, drawHeight) * (.48 + aura * .42);
      const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
      glow.addColorStop(0, `rgba(${rgbString(accent)}, ${Math.min(aura * .24, .38)})`);
      glow.addColorStop(1, `rgba(${rgbString(accent)}, 0)`);
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);
    }

    const shadow = toScale150(state.shadow);
    const underlight = toScale150(state.underlight);
    if (shadow > 0 || underlight > 0) {
      const shadowY = y + drawHeight / 2 + 28 - (-toCenteredRange(state.elevation, 120) * .22);
      const shadowGradient = ctx.createRadialGradient(x, shadowY, 0, x, shadowY, drawWidth * (.38 + shadow * .18));
      shadowGradient.addColorStop(0, `rgba(0, 0, 0, ${Math.min(shadow * .36, .48)})`);
      shadowGradient.addColorStop(.55, `rgba(${rgbString(accent)}, ${Math.min(underlight * .28, .42)})`);
      shadowGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.save();
      ctx.scale(1, .22 + shadow * .08);
      ctx.fillStyle = shadowGradient;
      ctx.fillRect(0, shadowY / (.22 + shadow * .08) - drawWidth * .2, width, drawWidth * .4);
      ctx.restore();
    }
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = Math.min(state.opacity / 100, 1);
  if (includeLighting && state.halo > 0) {
    ctx.shadowColor = `rgba(${rgbString(accent)}, ${Math.min(.18 + toScale150(state.halo) * .32, .55)})`;
    ctx.shadowBlur = 24 + toScale150(state.halo) * 70;
  }
  ctx.filter = `blur(${(state.blur / 100) * 10}px) contrast(${toNeutralEffect(state.contrast)}) brightness(${toNeutralEffect(state.brightness)}) saturate(${toNeutralEffect(state.saturation)})`;
  ctx.drawImage(previewImage, -drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight);
  ctx.restore();
  ctx.filter = "none";
  ctx.globalAlpha = 1;
}

function updateExportControls() {
  const preset = exportControls.preset.value;
  if (preset === "desktop") {
    exportControls.width.value = 1920;
    exportControls.height.value = 1080;
  } else if (preset === "mobile") {
    exportControls.width.value = 1080;
    exportControls.height.value = 1920;
  }

  const custom = preset === "custom";
  exportControls.width.disabled = !custom;
  exportControls.height.disabled = !custom;
  document.querySelector("#exportQualityRow").hidden = exportControls.format.value !== "jpeg";
  if (!state.showImage) {
    exportControls.includeImage.checked = false;
    exportControls.includeLighting.checked = false;
  }
  exportControls.includeImage.disabled = !state.showImage;
  exportControls.includeLighting.disabled = !state.showImage;
}

async function exportImage() {
  const width = clampValue(exportControls.width.value, 320, 7680);
  const height = clampValue(exportControls.height.value, 320, 7680);
  const format = exportControls.format.value;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = width;
  canvas.height = height;

  exportStatus.textContent = "Generando imagen...";
  drawExportBackground(ctx, width, height, exportControls.includeBackgroundEffects.checked);
  if (exportControls.includeParticles.checked) drawExportParticles(ctx, width, height);
  if (exportControls.includeImage.checked) await drawExportImage(ctx, width, height, exportControls.includeLighting.checked);

  const mimeType = format === "jpeg" ? "image/jpeg" : "image/png";
  const quality = clampValue(exportControls.quality.value, 60, 100) / 100;
  const url = canvas.toDataURL(mimeType, quality);
  const link = document.createElement("a");
  link.href = url;
  link.download = `craftlab-wallpaper-${width}x${height}.${format === "jpeg" ? "jpg" : "png"}`;
  document.body.append(link);
  link.click();
  link.remove();
  exportStatus.textContent = `Exportado ${width} x ${height}`;
}

function buildSceneConfig(assetPath = "") {
  return {
    meta: {
      name: "CraftLab scene",
      exportedAt: new Date().toISOString(),
    },
    background: {
      colorOne: state.bgColorOne,
      colorTwo: state.bgColorTwo,
      gradientType: state.gradientType,
      invertGradient: state.invertGradient,
      intensity: exportControls.includeBackgroundEffects.checked ? state.bgIntensity : 0,
      vignette: exportControls.includeBackgroundEffects.checked ? state.vignette : 0,
    },
    accent: state.accent,
    particles: {
      enabled: exportControls.includeParticles.checked && state.particlesEnabled,
      type: state.particleType,
      amount: state.particleAmount,
      size: state.particleSize,
      opacity: state.particleOpacity,
      speed: state.particleSpeed,
      colorMode: state.particleColorMode,
      customColor: state.particleCustomColor,
    },
    image: {
      enabled: Boolean(state.showImage && exportControls.includeImage.checked && currentImageUrl && assetPath),
      asset: assetPath,
      size: state.imageSize,
      opacity: state.opacity,
      blur: state.blur,
      brightness: state.brightness,
      contrast: state.contrast,
      saturation: state.saturation,
      rotation: state.rotation,
      elevation: state.elevation,
      lighting: exportControls.includeLighting.checked,
      halo: exportControls.includeLighting.checked ? state.halo : 0,
      shadow: exportControls.includeLighting.checked ? state.shadow : 0,
      aura: exportControls.includeLighting.checked ? state.backAura : 0,
      underlight: exportControls.includeLighting.checked ? state.underlight : 0,
    },
  };
}

function buildSceneCss() {
  return `:root {
  --craftlab-scene-content-z: 3;
}

.craftlab-scene {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  color: #f8fafc;
  background: #080a0f;
  isolation: isolate;
}

.craftlab-scene::before,
.craftlab-scene::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.craftlab-scene::before {
  z-index: 0;
  background: var(--craftlab-scene-bg, linear-gradient(180deg, #080a0f, #111827));
}

.craftlab-scene::after {
  z-index: 2;
  background: radial-gradient(circle at 50% 42%, transparent 0%, transparent 58%, rgba(0, 0, 0, var(--craftlab-scene-vignette, 0)));
}

.craftlab-scene-canvas {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.craftlab-scene-image {
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 2;
  width: var(--craftlab-scene-image-width, 42vw);
  max-width: 82vw;
  max-height: 76vh;
  object-fit: contain;
  opacity: var(--craftlab-scene-image-opacity, 1);
  transform: translate(-50%, calc(-50% + var(--craftlab-scene-image-elevation, 0px))) rotate(var(--craftlab-scene-image-rotation, 0deg));
  filter: var(--craftlab-scene-image-filter, none);
  pointer-events: none;
}

.craftlab-scene-content {
  position: relative;
  z-index: var(--craftlab-scene-content-z);
}
`;
}

function buildSceneJs() {
  return `(() => {
  const DEFAULT_CONFIG = "scene-config.json";

  const hexToRgb = (hex) => {
    const clean = hex.replace("#", "");
    return [clean.slice(0, 2), clean.slice(2, 4), clean.slice(4, 6)].map((part) => parseInt(part, 16));
  };

  const rgb = (color) => color.join(", ");
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const scale150 = (value) => (Number(value || 0) * 1.5) / 100;
  const neutral = (value) => {
    const amount = Number(value || 0);
    return amount <= 50 ? amount / 50 : 1 + ((amount - 50) / 50) * .5;
  };
  const centered = (value, range) => ((Number(value || 0) - 50) / 50) * range;
  const mix = (a, b, amount) => a.map((channel, index) => Math.round(channel + (b[index] - channel) * amount));

  function buildBackground(config) {
    const first = config.background.invertGradient ? config.background.colorTwo : config.background.colorOne;
    const second = config.background.invertGradient ? config.background.colorOne : config.background.colorTwo;
    if (config.background.gradientType === "radial") return \`radial-gradient(circle at 50% 42%, \${first} 0%, \${second} 74%)\`;
    if (config.background.gradientType === "diagonal") return \`linear-gradient(135deg, \${first} 0%, \${second} 100%)\`;
    if (config.background.gradientType === "soft") {
      const mid = mix(hexToRgb(first), hexToRgb(second), .52);
      return \`linear-gradient(180deg, \${first} 0%, rgb(\${rgb(mid)}) 52%, \${second} 100%)\`;
    }
    return \`linear-gradient(180deg, \${first} 0%, \${second} 100%)\`;
  }

  function particleColor(config) {
    const map = {
      accent: config.accent,
      bgOne: config.background.colorOne,
      bgTwo: config.background.colorTwo,
      custom: config.particles.customColor,
    };
    return rgb(hexToRgb(map[config.particles.colorMode] || config.accent));
  }

  function particleCount(config, width, height) {
    const areaRatio = clamp((width * height) / (1180 * 760), .16, 1.25);
    const multipliers = { network: .52, smoke: .28, fireflies: .42, shooting: .07, ripples: .11, bokeh: .18, depth: .84 };
    return Math.round((18 + config.particles.amount * 2.1) * areaRatio * (multipliers[config.particles.type] || 1));
  }

  function createShootingParticle(config, width, height, baseSize) {
    const fromInside = Math.random() < .48;
    const angle = (5 + Math.random() * 15) * Math.PI / 180;
    const tail = 95 + Math.random() * 210;
    const fastBurst = Math.random() < .26 ? 1.55 + Math.random() * .85 : 1;
    const speedFactor = (.72 + Math.random() * 1.75) * fastBurst;
    const duration = fromInside ? 38 + Math.random() * 70 : 72 + Math.random() * 118;
    const age = fromInside ? Math.random() * duration * .28 : 0;
    let x;
    let y;

    if (fromInside) {
      x = width * (.02 + Math.random() * .58);
      y = height * (.08 + Math.random() * .78);
    } else {
      x = -tail - Math.random() * width * .24;
      y = height * (.04 + Math.random() * .84);
    }

    return {
      x,
      y,
      size: Math.max(.45, baseSize * (.34 + Math.random() * .75)),
      speed: speedFactor,
      angle,
      alpha: .36 + Math.random() * .64,
      twinkle: Math.random() * Math.PI * 2,
      lineLength: tail,
      life: duration - age,
      age,
      duration,
      phase: Math.random() * Math.PI * 2,
      depth: .25 + Math.random() * .95,
    };
  }

  function createParticle(config, width, height) {
    const type = config.particles.type;
    const baseSize = 1 + (config.particles.size / 100) * 6;
    const sizeFactors = { network: .72, smoke: 4.2, fireflies: .86, shooting: .7, ripples: 3.8, bokeh: 7.2, depth: .82 };
    const sizeFactor = sizeFactors[type] || 1;
    const speedBase = .08 + (config.particles.speed / 100) * .72;
    const depth = .25 + Math.random() * .95;
    if (type === "shooting") return createShootingParticle(config, width, height, baseSize * sizeFactor);
    const smokeDuration = 120 + Math.random() * 155;
    const smokeAge = type === "smoke" ? Math.random() * smokeDuration * .72 : 0;

    return {
      x: Math.random() * width,
      y: type === "smoke"
        ? height * (.82 + Math.random() * .2) - smokeAge * (height * .0022)
        : type === "ripples"
            ? height * (.34 + Math.random() * .52)
            : Math.random() * height,
      size: Math.max(.35, baseSize * sizeFactor * (.45 + Math.random() * 1.15)),
      speed: type === "smoke" ? speedBase * (.12 + Math.random() * .28) : speedBase * (.45 + Math.random() * 1.35),
      drift: type === "smoke" ? (Math.random() - .5) * (.22 + Math.random() * .34) : (Math.random() - .5) * .35,
      vx: (Math.random() - .5) * (.12 + config.particles.speed / 100 * .34),
      vy: (Math.random() - .5) * (.12 + config.particles.speed / 100 * .34),
      alpha: .45 + Math.random() * .55,
      life: type === "smoke" ? smokeDuration - smokeAge : .45 + Math.random() * .55,
      age: type === "smoke" ? smokeAge : 0,
      duration: type === "smoke" ? smokeDuration : 1,
      spread: type === "smoke" ? .78 + Math.random() * 1.22 : 1,
      layer: type === "smoke" ? .55 + Math.random() * .85 : 1,
      rotation: Math.random() * Math.PI,
      angle: 0,
      lineLength: 10 + Math.random() * 26,
      radius: type === "ripples" ? Math.random() * Math.max(width, height) * .18 : 0,
      maxRadius: type === "ripples" ? Math.max(width, height) * (.22 + Math.random() * .32) : 0,
      phase: Math.random() * Math.PI * 2,
      depth,
    };
  }

  function drawParticle(ctx, config, particle, color, opacity) {
    const type = config.particles.type;
    const alpha = opacity * particle.alpha * (.65 + Math.sin(particle.phase) * .35);
    ctx.save();
    ctx.fillStyle = \`rgba(\${color}, \${Math.min(alpha, 1)})\`;
    ctx.strokeStyle = \`rgba(\${color}, \${Math.min(alpha, 1)})\`;
    ctx.shadowColor = \`rgba(\${color}, .65)\`;
    ctx.shadowBlur = type === "smoke" ? 0 : 12;
    if (type === "smoke") {
      const progress = Math.max(0, Math.min(particle.age / particle.duration, 1));
      const fade = Math.sin(progress * Math.PI) * (1 - progress * .12);
      const radius = particle.size * (3.8 + progress * 7.4) * particle.layer;
      const smokeAlpha = opacity * particle.alpha * fade;
      ctx.globalCompositeOperation = "screen";

      for (let layer = 0; layer < 3; layer += 1) {
        const layerScale = 1 + layer * .34;
        const offsetX = Math.sin(particle.phase + layer * 1.7) * radius * (.11 + layer * .04);
        const offsetY = Math.cos(particle.phase * .72 + layer) * radius * (.05 + layer * .035);
        const x = particle.x + offsetX;
        const y = particle.y + offsetY;
        const layerRadius = radius * layerScale;
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, layerRadius);
        gradient.addColorStop(0, \`rgba(\${color}, \${Math.min(smokeAlpha * (.16 - layer * .028), .2)})\`);
        gradient.addColorStop(.34, \`rgba(\${color}, \${Math.min(smokeAlpha * (.08 - layer * .012), .12)})\`);
        gradient.addColorStop(.72, \`rgba(\${color}, \${Math.min(smokeAlpha * .026, .05)})\`);
        gradient.addColorStop(1, \`rgba(\${color}, 0)\`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.ellipse(
          x,
          y,
          layerRadius * (1.28 + particle.spread * .22),
          layerRadius * (.58 + progress * .28),
          particle.rotation + Math.sin(particle.phase + layer) * .38,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    } else if (type === "shooting") {
      const progress = Math.max(0, Math.min(particle.age / particle.duration, 1));
      const fade = Math.sin(progress * Math.PI);
      const shootingAlpha = opacity * particle.alpha * fade;
      const endX = particle.x - Math.cos(particle.angle) * particle.lineLength;
      const endY = particle.y - Math.sin(particle.angle) * particle.lineLength;
      const gradient = ctx.createLinearGradient(particle.x, particle.y, endX, endY);
      gradient.addColorStop(0, \`rgba(\${color}, \${Math.min(shootingAlpha * 1.2, .95)})\`);
      gradient.addColorStop(.24, \`rgba(\${color}, \${Math.min(shootingAlpha * .44, .46)})\`);
      gradient.addColorStop(.68, \`rgba(\${color}, \${Math.min(shootingAlpha * .12, .16)})\`);
      gradient.addColorStop(1, \`rgba(\${color}, 0)\`);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = Math.max(.65, particle.size * .88);
      ctx.shadowBlur = 10 + particle.size * 4;
      ctx.beginPath();
      ctx.moveTo(particle.x, particle.y);
      ctx.lineTo(endX, endY);
      ctx.stroke();
    } else if (type === "ripples") {
      const progress = Math.max(0, Math.min(particle.radius / particle.maxRadius, 1));
      const ringAlpha = opacity * particle.alpha * (1 - progress) * .72;
      ctx.shadowBlur = 0;
      ctx.strokeStyle = \`rgba(\${color}, \${ringAlpha})\`;
      ctx.lineWidth = Math.max(1, particle.size * .32);
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = \`rgba(\${color}, \${ringAlpha * .32})\`;
      ctx.lineWidth = Math.max(.5, particle.size * .18);
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.radius * .68, 0, Math.PI * 2);
      ctx.stroke();
    } else if (type === "bokeh" || type === "fireflies") {
      const radius = type === "bokeh" ? particle.size * (4.5 + Math.sin(particle.phase) * .9) : particle.size * (5 + Math.sin(particle.phase * 1.7) * 3.5);
      const gradient = ctx.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, radius);
      gradient.addColorStop(0, \`rgba(\${color}, \${Math.min(alpha * (type === "bokeh" ? .32 : .84), type === "bokeh" ? .34 : .9)})\`);
      gradient.addColorStop(.36, \`rgba(\${color}, \${Math.min(alpha * .28, .42)})\`);
      gradient.addColorStop(1, \`rgba(\${color}, 0)\`);
      ctx.fillStyle = gradient;
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
      ctx.fill();
      if (type === "fireflies") {
        ctx.fillStyle = \`rgba(\${color}, \${Math.min(alpha, .95)})\`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, Math.max(.75, particle.size * .65), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (type === "depth") {
      ctx.globalAlpha = Math.min(alpha * (.48 + particle.depth * .74), 1);
      ctx.shadowBlur = 6 + particle.depth * 14;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size * (.65 + particle.depth * 1.8), 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  async function initScene(scene) {
    const configUrl = scene.dataset.sceneConfig || DEFAULT_CONFIG;
    const config = await fetch(configUrl).then((response) => response.json());
    scene.style.setProperty("--craftlab-scene-bg", buildBackground(config));
    scene.style.setProperty("--craftlab-scene-vignette", String(Math.min(.12 + scale150(config.background.vignette) * .34, .68)));

    if (config.image.enabled && config.image.asset) {
      const image = document.createElement("img");
      image.className = "craftlab-scene-image";
      image.src = config.image.asset;
      image.alt = "";
      image.style.setProperty("--craftlab-scene-image-width", \`\${38 + scale150(config.image.size) * 26}vw\`);
      image.style.setProperty("--craftlab-scene-image-opacity", String(Math.min(config.image.opacity / 100, 1)));
      image.style.setProperty("--craftlab-scene-image-elevation", \`\${-centered(config.image.elevation, 120)}px\`);
      image.style.setProperty("--craftlab-scene-image-rotation", \`\${centered(config.image.rotation, 180)}deg\`);
      const accent = rgb(hexToRgb(config.accent));
      const halo = scale150(config.image.halo);
      image.style.setProperty("--craftlab-scene-image-filter", \`drop-shadow(0 0 \${10 + halo * 34}px rgba(\${accent}, \${.12 + halo * .38})) blur(\${(config.image.blur / 100) * 10}px) contrast(\${neutral(config.image.contrast)}) brightness(\${neutral(config.image.brightness)}) saturate(\${neutral(config.image.saturation)})\`);
      scene.append(image);
    }

    const canvas = scene.querySelector(".craftlab-scene-canvas");
    if (!canvas || !config.particles.enabled) return;
    const ctx = canvas.getContext("2d");
    let particles = [];
    let lastTime = performance.now();
    const color = particleColor(config);

    const resize = () => {
      const rect = scene.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * ratio));
      canvas.height = Math.max(1, Math.round(rect.height * ratio));
      canvas.style.width = \`\${rect.width}px\`;
      canvas.style.height = \`\${rect.height}px\`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = Array.from({ length: particleCount(config, rect.width, rect.height) }, () => createParticle(config, rect.width, rect.height));
    };

    const drawConnections = (width, height, opacity) => {
      if (config.particles.type !== "network") return;
      const maxDistance = 96 + config.particles.amount * 1.05;
      ctx.save();
      ctx.lineWidth = Math.max(.35, config.particles.size / 100 * 1.25);
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const distance = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
          if (distance > maxDistance) continue;
          ctx.strokeStyle = \`rgba(\${color}, \${(1 - distance / maxDistance) * opacity * .42})\`;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
      ctx.restore();
    };

    const tick = (time) => {
      const rect = scene.getBoundingClientRect();
      const delta = Math.min((time - lastTime) / 16.67, 2.4);
      const opacity = config.particles.opacity / 100;
      lastTime = time;
      ctx.clearRect(0, 0, rect.width, rect.height);
      drawConnections(rect.width, rect.height, opacity);
      particles = particles.map((particle) => {
        particle.phase += .012 * delta;
        if (config.particles.type === "network") {
          particle.x += particle.vx * delta;
          particle.y += particle.vy * delta;
          if (particle.x < 0 || particle.x > rect.width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > rect.height) particle.vy *= -1;
          particle.x = clamp(particle.x, 0, rect.width);
          particle.y = clamp(particle.y, 0, rect.height);
        } else if (config.particles.type === "shooting") {
          const speed = (3.2 + config.particles.speed / 100 * 5.3) * particle.speed * delta;
          particle.x += Math.cos(particle.angle) * speed;
          particle.y += Math.sin(particle.angle) * speed;
          particle.age += delta;
          particle.life = particle.duration - particle.age;
          const margin = particle.lineLength * 1.25;
          if (particle.x > rect.width + margin || particle.x < -margin || particle.y > rect.height + margin || particle.y < -margin || particle.life <= 0) particle = createParticle(config, rect.width, rect.height);
        } else if (config.particles.type === "ripples") {
          particle.radius += (.8 + config.particles.speed / 100 * 2.4) * delta;
          if (particle.radius > particle.maxRadius) particle = createParticle(config, rect.width, rect.height);
        } else if (config.particles.type === "bokeh") {
          particle.x += (particle.drift * .42 + Math.sin(particle.phase) * .045) * delta;
          particle.y += (.035 - particle.speed * .16) * delta;
          if (particle.y < -particle.size * 8 || particle.x < -particle.size * 8 || particle.x > rect.width + particle.size * 8) particle = createParticle(config, rect.width, rect.height);
        } else if (config.particles.type === "fireflies") {
          particle.x += (particle.vx * 1.8 + Math.sin(particle.phase) * .22) * delta;
          particle.y += (particle.vy * 1.8 + Math.cos(particle.phase * .72) * .16) * delta;
          if (particle.x < -28) particle.x = rect.width + 28;
          if (particle.x > rect.width + 28) particle.x = -28;
          if (particle.y < -28) particle.y = rect.height + 28;
          if (particle.y > rect.height + 28) particle.y = -28;
        } else if (config.particles.type === "depth") {
          particle.x += particle.vx * delta * (.6 + particle.depth * 1.5);
          particle.y -= particle.speed * delta * (.25 + particle.depth * 1.6);
          if (particle.y < -24 || particle.x < -32 || particle.x > rect.width + 32) particle = createParticle(config, rect.width, rect.height);
        } else if (config.particles.type === "smoke") {
          const progress = Math.max(0, Math.min(particle.age / particle.duration, 1));
          particle.x += (particle.drift + Math.sin(particle.phase * .8) * (.16 + progress * .28)) * delta;
          particle.y -= particle.speed * delta * (.42 + progress * .8);
          particle.age += delta;
          particle.life = particle.duration - particle.age;
          if (progress >= 1 || particle.y < rect.height * .3 || particle.x < -140 || particle.x > rect.width + 140) particle = createParticle(config, rect.width, rect.height);
        } else {
          particle.x += particle.drift * delta;
          particle.y -= particle.speed * delta;
          if (particle.y < -32 || particle.x < -48 || particle.x > rect.width + 48) particle = createParticle(config, rect.width, rect.height);
        }
        drawParticle(ctx, config, particle, color, opacity);
        return particle;
      });
      requestAnimationFrame(tick);
    };

    new ResizeObserver(resize).observe(scene);
    resize();
    requestAnimationFrame(tick);
  }

  document.querySelectorAll(".craftlab-scene").forEach((scene) => initScene(scene));
})();`;
}

function buildSceneReadme(packageName, config) {
  return `# ${packageName}

Escena exportada desde CraftLab Editor Visual.

## Uso

Incluye los archivos en tu app y usa esta estructura:

\`\`\`html
<link rel="stylesheet" href="./craftlab-scene.css">
<script src="./craftlab-scene.js" defer></script>

<section class="craftlab-scene" data-scene-config="./scene-config.json">
  <canvas class="craftlab-scene-canvas" aria-hidden="true"></canvas>
  <main class="craftlab-scene-content">
    <!-- Aqui va tu aplicacion -->
  </main>
</section>
\`\`\`

## Contenido incluido

- Fondo: ${config.background.gradientType}
- Particulas: ${config.particles.enabled ? config.particles.type : "desactivadas"}
- Imagen central: ${config.image.enabled ? config.image.asset : "no incluida"}
- Efectos de fondo: ${exportControls.includeBackgroundEffects.checked ? "incluidos" : "desactivados"}
- Halo y luces: ${exportControls.includeLighting.checked ? "incluidos" : "desactivados"}
`;
}

function crc32(bytes) {
  if (!crc32.table) {
    crc32.table = Array.from({ length: 256 }, (_, index) => {
      let value = index;
      for (let bit = 0; bit < 8; bit += 1) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
      return value >>> 0;
    });
  }

  let crc = 0xffffffff;
  bytes.forEach((byte) => {
    crc = crc32.table[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  });
  return (crc ^ 0xffffffff) >>> 0;
}

function zipDateTime(date = new Date()) {
  const time = (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2);
  const day = ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  return { time, day };
}

function makeZipHeader(signature, size) {
  const bytes = new Uint8Array(size);
  const view = new DataView(bytes.buffer);
  view.setUint32(0, signature, true);
  return { bytes, view };
}

async function createZip(files) {
  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  const { time, day } = zipDateTime();

  for (const file of files) {
    const nameBytes = encoder.encode(file.name);
    const content = file.content instanceof Uint8Array
      ? file.content
      : new Uint8Array(await file.content.arrayBuffer());
    const crc = crc32(content);

    const local = makeZipHeader(0x04034b50, 30 + nameBytes.length);
    local.view.setUint16(4, 20, true);
    local.view.setUint16(10, time, true);
    local.view.setUint16(12, day, true);
    local.view.setUint32(14, crc, true);
    local.view.setUint32(18, content.length, true);
    local.view.setUint32(22, content.length, true);
    local.view.setUint16(26, nameBytes.length, true);
    local.bytes.set(nameBytes, 30);
    localParts.push(local.bytes, content);

    const central = makeZipHeader(0x02014b50, 46 + nameBytes.length);
    central.view.setUint16(4, 20, true);
    central.view.setUint16(6, 20, true);
    central.view.setUint16(12, time, true);
    central.view.setUint16(14, day, true);
    central.view.setUint32(16, crc, true);
    central.view.setUint32(20, content.length, true);
    central.view.setUint32(24, content.length, true);
    central.view.setUint16(28, nameBytes.length, true);
    central.view.setUint32(42, offset, true);
    central.bytes.set(nameBytes, 46);
    centralParts.push(central.bytes);

    offset += local.bytes.length + content.length;
  }

  const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
  const end = makeZipHeader(0x06054b50, 22);
  end.view.setUint16(8, files.length, true);
  end.view.setUint16(10, files.length, true);
  end.view.setUint32(12, centralSize, true);
  end.view.setUint32(16, offset, true);

  return new Blob([...localParts, ...centralParts, end.bytes], { type: "application/zip" });
}

async function exportSceneZip(packageName) {
  const folderName = sanitizePackageName(packageName);
  if (!folderName) {
    webExportNameInput.setCustomValidity("Indica un nombre para el paquete.");
    webExportNameInput.reportValidity();
    return;
  }

  webExportNameInput.setCustomValidity("");
  exportStatus.textContent = "Generando ZIP...";

  let assetPath = "";
  let assetFile = null;
  if (state.showImage && exportControls.includeImage.checked && currentImageUrl) {
    const imageBlob = await fetch(currentImageUrl).then((response) => response.blob());
    const extension = getImageExtension(imageBlob.type);
    assetPath = `assets/scene-image.${extension}`;
    assetFile = {
      name: `${folderName}/${assetPath}`,
      content: new Uint8Array(await imageBlob.arrayBuffer()),
    };
  }

  const config = buildSceneConfig(assetPath);
  const encoder = new TextEncoder();
  const files = [
    { name: `${folderName}/scene-config.json`, content: encoder.encode(JSON.stringify(config, null, 2)) },
    { name: `${folderName}/craftlab-scene.css`, content: encoder.encode(buildSceneCss()) },
    { name: `${folderName}/craftlab-scene.js`, content: encoder.encode(buildSceneJs()) },
    { name: `${folderName}/README.md`, content: encoder.encode(buildSceneReadme(packageName.trim(), config)) },
  ];
  if (assetFile) files.push(assetFile);

  const zip = await createZip(files);
  const url = URL.createObjectURL(zip);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${folderName}.zip`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  exportStatus.textContent = `ZIP exportado: ${folderName}.zip`;
  closeWebExportModal();
}

const outputFormatters = {
  blur: (value) => `${value}px`,
  rotation: (value) => `${value}°`,
  elevation: (value) => `${value}px`,
};

function updateOutput(input) {
  const output = input.closest(".range-control")?.querySelector(".value-input");
  if (!output) return;
  output.value = input.value;
}

function clampValue(value, min, max) {
  const number = Number.parseInt(value, 10);
  if (Number.isNaN(number)) return Number(min);
  return Math.min(Math.max(number, Number(min)), Number(max));
}

function applyState(nextState, saveHistory = true) {
  if (saveHistory) pushHistory();
  Object.assign(state, { ...state, ...nextState });
  if (state.particleType === "points") state.particleType = "depth";

  document.documentElement.style.setProperty("--canvas-accent", state.accent);
  document.documentElement.style.setProperty("--canvas-accent-rgb", hexToRgb(state.accent));
  controls.accentColor.style.backgroundColor = state.accent;
  document.documentElement.style.setProperty("--image-scale", toScale150(state.imageSize));
  document.documentElement.style.setProperty("--canvas-halo", toScale150(state.halo));
  document.documentElement.style.setProperty("--canvas-shadow", toScale150(state.shadow));
  document.documentElement.style.setProperty("--canvas-shadow-opacity", Math.min(toScale150(state.shadow), 1));
  document.documentElement.style.setProperty("--canvas-brightness", toNeutralEffect(state.brightness));
  document.documentElement.style.setProperty("--canvas-opacity", Math.min(state.opacity / 100, 1));
  document.documentElement.style.setProperty("--canvas-blur", `${(state.blur / 100) * 10}px`);
  document.documentElement.style.setProperty("--canvas-contrast", toNeutralEffect(state.contrast));
  document.documentElement.style.setProperty("--canvas-saturation", toNeutralEffect(state.saturation));
  document.documentElement.style.setProperty("--image-rotation", `${toCenteredRange(state.rotation, 180)}deg`);
  document.documentElement.style.setProperty("--image-elevation", `${-toCenteredRange(state.elevation, 120)}px`);
  document.documentElement.style.setProperty("--back-aura", toScale150(state.backAura));
  document.documentElement.style.setProperty("--back-aura-opacity", Math.min(toScale150(state.backAura), 1));
  document.documentElement.style.setProperty("--underlight", toScale150(state.underlight));
  document.documentElement.style.setProperty("--underlight-opacity", Math.min(toScale150(state.underlight), 1));
  document.documentElement.style.setProperty("--bg-color-one", state.bgColorOne);
  document.documentElement.style.setProperty("--bg-color-two", state.bgColorTwo);
  document.documentElement.style.setProperty("--bg-layer", buildBackgroundLayer());
  document.documentElement.style.setProperty("--bg-intensity", toScale150(state.bgIntensity));
  document.documentElement.style.setProperty("--vignette", toScale150(state.vignette));
  stage.classList.toggle("float-enabled", state.floatMotion);
  stage.classList.toggle("pulse-enabled", state.haloPulse);
  stage.classList.toggle("image-hidden", !state.showImage);
  stage.classList.toggle("bg-motion-breathe", state.bgMotion && state.bgAnimation === "breathe");
  stage.classList.toggle("bg-motion-drift", state.bgMotion && state.bgAnimation === "drift");
  stage.classList.toggle("bg-motion-sweep", state.bgMotion && state.bgAnimation === "sweep");
  syncParticleSystem();

  Object.entries(controls).forEach(([key, input]) => {
    if (input.type === "checkbox") input.checked = Boolean(state[key]);
    else input.value = state[key];
    if (input.type === "range") updateOutput(input);
  });
  updateExportControls();
}

function renderPresets() {
  const presets = readPresets();
  presetList.innerHTML = "";

  presets.forEach((preset) => {
    const item = document.createElement("div");
    item.className = "preset-item";
    item.style.setProperty("--preset-accent", preset.values.accent || "#a2a2d3");
    item.innerHTML = `
      <button class="preset-apply" type="button" aria-label="Aplicar preset ${escapeHtml(preset.name)}">
        <span>
          <strong>${escapeHtml(preset.name)}</strong>
          <small>Halo ${preset.values.halo ?? state.halo}% · Sombra ${preset.values.shadow ?? state.shadow}% · Brillo ${preset.values.brightness ?? state.brightness}%</small>
        </span>
        <span class="preset-swatch" aria-hidden="true"></span>
      </button>
      <span class="preset-actions" aria-label="Gestionar preset">
        <button class="preset-action edit" type="button" aria-label="Editar preset ${escapeHtml(preset.name)}" title="Editar preset">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"/></svg>
        </button>
        <button class="preset-action delete" type="button" aria-label="Eliminar preset ${escapeHtml(preset.name)}" title="Eliminar preset">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v5"/><path d="M14 11v5"/></svg>
        </button>
      </span>
    `;
    item.querySelector(".preset-apply").addEventListener("click", () => applyState(preset.values));
    item.querySelector(".preset-action.edit").addEventListener("click", () => openPresetModal("edit", preset));
    item.querySelector(".preset-action.delete").addEventListener("click", () => {
      writePresets(readPresets().filter((savedPreset) => savedPreset.id !== preset.id));
      renderPresets();
    });
    presetList.append(item);
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function setImage(file) {
  if (!file || !file.type.startsWith("image/") || file.size > 10 * 1024 * 1024) return;
  if (currentImageUrl) URL.revokeObjectURL(currentImageUrl);
  currentImageUrl = URL.createObjectURL(file);
  previewImage.src = currentImageUrl;
  stage.classList.add("has-image");
  imageStatus.textContent = "Imagen cargada";
  imageInput.value = "";
}

function removeImage() {
  if (currentImageUrl) URL.revokeObjectURL(currentImageUrl);
  currentImageUrl = "";
  imageInput.value = "";
  previewImage.removeAttribute("src");
  stage.classList.remove("has-image");
  imageStatus.textContent = "Sin imagen";
}

controls.accentColor.addEventListener("input", (event) => {
  applyState({ accent: event.target.value });
});

["bgColorOne", "bgColorTwo"].forEach((key) => {
  controls[key].addEventListener("input", (event) => {
    applyState({ [key]: event.target.value });
  });
});

controls.particleCustomColor.addEventListener("input", (event) => {
  applyState({ particleCustomColor: event.target.value });
});

["gradientType", "bgAnimation", "particleColorMode", "particleType"].forEach((key) => {
  controls[key].addEventListener("change", (event) => {
    applyState({ [key]: event.target.value });
  });
});

[
  "imageSize",
  "halo",
  "shadow",
  "brightness",
  "opacity",
  "blur",
  "contrast",
  "saturation",
  "rotation",
  "elevation",
  "backAura",
  "underlight",
  "bgIntensity",
  "vignette",
  "particleAmount",
  "particleSize",
  "particleOpacity",
  "particleSpeed",
].forEach((key) => {
  controls[key].addEventListener("input", (event) => {
    applyState({ [key]: Number(event.target.value) });
  });
});

document.querySelectorAll(".range-control .value-input").forEach((input) => {
  const range = input.closest(".range-control").querySelector("input[type='range']");

  input.addEventListener("input", (event) => {
    if (event.target.value === "") return;
    const value = clampValue(event.target.value, range.min, range.max);
    range.value = value;
    if (range.id === "exportQuality") {
      updateOutput(range);
      return;
    }
    applyState({ [range.id]: value });
  });

  input.addEventListener("change", (event) => {
    const value = clampValue(event.target.value, range.min, range.max);
    event.target.value = value;
    range.value = value;
    if (range.id === "exportQuality") {
      updateOutput(range);
      return;
    }
    applyState({ [range.id]: value });
  });
});

["showImage", "invertGradient", "bgMotion", "particlesEnabled", "floatMotion", "parallax", "haloPulse"].forEach((key) => {
  controls[key].addEventListener("change", (event) => {
    applyState({ [key]: event.target.checked });
    if (key === "parallax" && !event.target.checked) {
      document.documentElement.style.setProperty("--parallax-x", "0px");
      document.documentElement.style.setProperty("--parallax-y", "0px");
    }
  });
});

imageInput.addEventListener("change", (event) => {
  setImage(event.target.files[0]);
});

document.querySelector("#removeImage").addEventListener("click", removeImage);

["dragenter", "dragover"].forEach((type) => {
  uploadCard.addEventListener(type, (event) => {
    event.preventDefault();
    uploadCard.classList.add("drag-over");
  });
});

["dragleave", "drop"].forEach((type) => {
  uploadCard.addEventListener(type, (event) => {
    event.preventDefault();
    uploadCard.classList.remove("drag-over");
  });
});

uploadCard.addEventListener("drop", (event) => {
  setImage(event.dataTransfer.files[0]);
});

stage.addEventListener("pointermove", (event) => {
  if (!state.parallax) return;
  const rect = stage.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width - .5) * 24;
  const y = ((event.clientY - rect.top) / rect.height - .5) * 18;
  document.documentElement.style.setProperty("--parallax-x", `${x.toFixed(1)}px`);
  document.documentElement.style.setProperty("--parallax-y", `${y.toFixed(1)}px`);
});

stage.addEventListener("pointerleave", () => {
  document.documentElement.style.setProperty("--parallax-x", "0px");
  document.documentElement.style.setProperty("--parallax-y", "0px");
});

window.addEventListener("resize", () => {
  particleSignature = "";
  syncParticleSystem();
});

const particleResizeObserver = new ResizeObserver(() => {
  particleSignature = "";
  syncParticleSystem();
});

particleResizeObserver.observe(stage);

function setActivePanel(panelName) {
  activePanel = panelName;
  editorPanel.classList.toggle("active-panel", panelName === "editor");
  presetsPanel.classList.toggle("active-panel", panelName === "presets");
  exportPanel.classList.toggle("active-panel", panelName === "export");
  panelToggle.classList.toggle("active", panelName === "editor" && !app.classList.contains("panel-collapsed"));
  presetsNav.classList.toggle("active", panelName === "presets" && !app.classList.contains("panel-collapsed"));
  exportNav.classList.toggle("active", panelName === "export" && !app.classList.contains("panel-collapsed"));
}

function setPanelOpen(isOpen, panelName = activePanel) {
  app.classList.toggle("panel-collapsed", !isOpen);
  if (isOpen) setActivePanel(panelName);
  else {
    panelToggle.classList.remove("active");
    presetsNav.classList.remove("active");
    exportNav.classList.remove("active");
  }
  panelToggle.setAttribute("aria-expanded", String(isOpen && activePanel === "editor"));
  presetsNav.setAttribute("aria-expanded", String(isOpen && activePanel === "presets"));
  exportNav.setAttribute("aria-expanded", String(isOpen && activePanel === "export"));
  panelToggle.setAttribute("aria-label", isOpen && activePanel === "editor" ? "Cerrar panel de editor" : "Abrir panel de editor");
}

panelToggle.addEventListener("click", () => {
  const isCollapsed = app.classList.contains("panel-collapsed");
  const shouldClose = !isCollapsed && activePanel === "editor";
  setPanelOpen(!shouldClose, "editor");
});

document.querySelector("#panelClose").addEventListener("click", () => {
  setPanelOpen(false);
});

presetsNav.addEventListener("click", () => {
  const isCollapsed = app.classList.contains("panel-collapsed");
  const shouldClose = !isCollapsed && activePanel === "presets";
  setPanelOpen(!shouldClose, "presets");
});

document.querySelector("#presetsPanelClose").addEventListener("click", () => {
  setPanelOpen(false);
});

exportNav.addEventListener("click", () => {
  const isCollapsed = app.classList.contains("panel-collapsed");
  const shouldClose = !isCollapsed && activePanel === "export";
  setPanelOpen(!shouldClose, "export");
});

document.querySelector("#exportPanelClose").addEventListener("click", () => {
  setPanelOpen(false);
});

exportControls.preset.addEventListener("change", updateExportControls);
exportControls.format.addEventListener("change", updateExportControls);
exportControls.quality.addEventListener("input", () => updateOutput(exportControls.quality));
document.querySelector("#exportImageButton").addEventListener("click", () => {
  exportImage().catch(() => {
    exportStatus.textContent = "No se pudo exportar";
  });
});

document.querySelector("#exportZipButton").addEventListener("click", openWebExportModal);

document.querySelector("#cancelWebExport").addEventListener("click", () => {
  closeWebExportModal();
});

webExportModal.addEventListener("click", (event) => {
  if (event.target === webExportModal) closeWebExportModal();
});

webExportForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!webExportNameInput.value.trim()) {
    webExportNameInput.setCustomValidity("Indica un nombre para el paquete.");
    webExportNameInput.reportValidity();
    return;
  }
  exportSceneZip(webExportNameInput.value).catch(() => {
    exportStatus.textContent = "No se pudo exportar el ZIP";
  });
});

webExportNameInput.addEventListener("input", () => {
  webExportNameInput.setCustomValidity("");
});

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-view]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    stage.classList.remove("desktop", "mobile");
    stage.classList.add(button.dataset.view);
    document.querySelector("#viewportLabel").textContent =
      button.dataset.view === "desktop" ? "Escritorio" : "Movil";
    window.requestAnimationFrame(() => {
      particleSignature = "";
      syncParticleSystem();
    });
  });
});

document.querySelector("#undoBtn").addEventListener("click", () => {
  const previous = history.pop();
  if (!previous) return;
  future.push({ ...state });
  applyState(previous, false);
});

document.querySelector("#redoBtn").addEventListener("click", () => {
  const next = future.pop();
  if (!next) return;
  history.push({ ...state });
  applyState(next, false);
});

document.querySelector("#savePreset").addEventListener("click", () => {
  openPresetModal("create");
});

document.querySelector("#cancelPreset").addEventListener("click", () => {
  closePresetModal();
});

presetModal.addEventListener("click", (event) => {
  if (event.target === presetModal) closePresetModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePresetModal();
    closeWebExportModal();
  }
});

presetForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const presets = readPresets();
  if (editingPresetId) {
    const preset = presets.find((item) => item.id === editingPresetId);
    const name = presetNameInput.value.trim() || preset?.name || "Preset";
    writePresets(presets.map((item) => item.id === editingPresetId ? { ...item, name } : item));
  } else {
    const fallbackName = `Preset ${String(presets.length + 1).padStart(2, "0")}`;
    const name = presetNameInput.value.trim() || fallbackName;
    presets.unshift({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      name,
      createdAt: new Date().toISOString(),
      values: { ...state },
    });
    writePresets(presets);
  }
  renderPresets();
  closePresetModal();

  const saveButton = document.querySelector("#savePreset");
  saveButton.classList.add("saved");
  window.setTimeout(() => saveButton.classList.remove("saved"), 700);
});

applyState(state, false);
updateExportControls();
setPanelOpen(true, "editor");
renderPresets();
