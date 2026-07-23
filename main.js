const defaultApps = [];
    const APP_DATA_URL = './apps.json'; // Archivo público desde el que se cargan las tarjetas.
    const ROADMAP_DATA_URL = './roadmap.json';
    const APP_VIEW_VERSION = '20260511-3d-neutral-actions';
    const THEME_STORAGE_KEY = 'craftlab_theme';
    const LEGACY_DATA_STORAGE_KEYS = ['craftlab_apps', 'craftlab_roadmap'];
    const ADMIN_SESSION_KEY = 'craftlab_admin_unlocked';
    const ADMIN_PASSWORD = 'craftlab'; // Cambia esta contraseña por la que quieras usar.
    const safeClone = (value) => JSON.parse(JSON.stringify(value));

    let apps = [];
    let roadmapItems = [];
    let draggedIndex = null;
    let adminPointerDown = null;
    let didDragAdminItem = false;
    let activeFilter = 'Todas';
    let selectedAdminIndex = null;

    const grid = document.getElementById('appsGrid');
    const searchInput = document.getElementById('searchInput');
    const filters = document.getElementById('filters');


    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let revealObserver = null;

    function initMotionSystem() {
      document.body.classList.add('anim-ready');

      if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        revealObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          });
        }, { threshold: 0.10, rootMargin: '0px 0px -12% 0px' });
      }

      refreshMotion();
    }

    function refreshMotion(root = document) {
      const revealTargets = root.querySelectorAll([
        '#apps',
        '#lab > .card',
        '#about',
        '.featured-app',
        '.app-card',
        '.os-stat',
        '.mini-item',
        '.os-chart'
      ].join(','));

      revealTargets.forEach((element, index) => {
        element.classList.add('reveal-on-scroll');
        element.style.setProperty('--stagger', String(index % 9));

        if (prefersReducedMotion || !revealObserver) {
          element.classList.add('is-visible');
        } else if (!element.classList.contains('is-visible')) {
          revealObserver.observe(element);
        }
      });

      animateOsBars(root);
    }

    function animateOsBars(root = document) {
      const bars = root.querySelectorAll('.os-bar-fill');
      bars.forEach((bar) => {
        const targetWidth = bar.dataset.targetWidth || bar.style.width || '0%';
        bar.dataset.targetWidth = targetWidth;
        bar.style.width = '0%';

        if (prefersReducedMotion) {
          bar.style.width = targetWidth;
          return;
        }

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            bar.style.width = bar.dataset.targetWidth || targetWidth;
          });
        });
      });
    }
    const manageAppsBtn = document.getElementById('manageAppsBtn');
    const adminModal = document.getElementById('adminModal');
    const closeAdminBtn = document.getElementById('closeAdminBtn');
    const appForm = document.getElementById('appForm');
    const appEditIndex = document.getElementById('appEditIndex');
    const appsAdminList = document.getElementById('appsAdminList');
    const newAppBtn = document.getElementById('newAppBtn');
    const resetAppsBtn = document.getElementById('resetAppsBtn');
    const exportAppsJsonBtn = document.getElementById('exportAppsJsonBtn');
    const appFeatured = document.getElementById('appFeatured');
    const adminNotice = document.getElementById('adminNotice');
    const roadmapList = document.getElementById('roadmapList');
    const roadmapQuickAdd = document.getElementById('roadmapQuickAdd');
    const saveRoadmapBtn = document.getElementById('saveRoadmapBtn');
    const roadmapEditModal = document.getElementById('roadmapEditModal');
    const roadmapEditIndex = document.getElementById('roadmapEditIndex');
    const roadmapEditText = document.getElementById('roadmapEditText');
    const roadmapEditStatus = document.getElementById('roadmapEditStatus');
    const closeRoadmapEditBtn = document.getElementById('closeRoadmapEditBtn');
    const cancelRoadmapEditBtn = document.getElementById('cancelRoadmapEditBtn');
    const saveRoadmapEditBtn = document.getElementById('saveRoadmapEditBtn');
    const manageRoadmapBtn = document.getElementById('manageRoadmapBtn');
    const exportRoadmapJsonBtn = document.getElementById('exportRoadmapJsonBtn');
    const adminLoginModal = document.getElementById('adminLoginModal');
    const adminLoginForm = document.getElementById('adminLoginForm');
    const adminPasswordInput = document.getElementById('adminPasswordInput');
    const adminLoginNotice = document.getElementById('adminLoginNotice');
    const closeAdminLoginBtn = document.getElementById('closeAdminLoginBtn');
    const cancelAdminLoginBtn = document.getElementById('cancelAdminLoginBtn');
    const themeToggle = document.getElementById('themeToggle');
    const brandLink = document.querySelector('.brand');
    const appPopupModal = document.getElementById('appPopupModal');
    const appPopupFrame = document.getElementById('appPopupFrame');
    const appPopupTitle = document.getElementById('appPopupTitle');
    const appPopupUrl = document.getElementById('appPopupUrl');
    const closeAppPopupBtn = document.getElementById('closeAppPopupBtn');

    function setTheme(isDark, instant = false) {
      if (!instant) document.body.classList.add('theme-switching');

      document.body.classList.toggle('dark', isDark);
      setStoredValue(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');

      if (themeToggle) {
        themeToggle.classList.toggle('active', isDark);
        themeToggle.setAttribute('aria-pressed', String(isDark));
        themeToggle.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
      }

      if (!instant) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => document.body.classList.remove('theme-switching'));
        });
      }
    }

    function initTheme() {
      const savedTheme = getStoredValue(THEME_STORAGE_KEY);
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(savedTheme ? savedTheme === 'dark' : prefersDark, true);
    }

    function clearLegacyLocalData() {
      LEGACY_DATA_STORAGE_KEYS.forEach(removeStoredValue);
    }

    function getStoredValue(key) {
      try {
        return window.localStorage?.getItem(key) || null;
      } catch (error) {
        return null;
      }
    }

    function setStoredValue(key, value) {
      try {
        window.localStorage?.setItem(key, value);
      } catch (error) {
        // Si el navegador bloquea localStorage, el tema funciona sólo durante la sesión.
      }
    }

    function removeStoredValue(key) {
      try {
        window.localStorage?.removeItem(key);
      } catch (error) {
        // Las apps y el roadmap siguen cargando desde JSON aunque no se pueda limpiar el legado.
      }
    }

    function isAdminUnlocked() {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
    }

    let pendingAdminAction = null;

    function setAdminUnlocked() {
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      updateAdminVisibility();
    }

    function requestAdminAccess(action) {
      if (isAdminUnlocked()) {
        action?.();
        return true;
      }

      pendingAdminAction = action;
      openAdminLogin();
      return false;
    }

    function openAdminLogin() {
      adminLoginNotice?.classList.remove('show');
      if (adminPasswordInput) adminPasswordInput.value = '';
      adminLoginModal?.classList.add('open');
      document.body.classList.add('modal-open');
      setTimeout(() => adminPasswordInput?.focus(), 0);
    }

    function closeAdminLogin() {
      pendingAdminAction = null;
      adminLoginModal?.classList.remove('open');
      if (!adminModal?.classList.contains('open') && !roadmapEditModal?.classList.contains('open') && !appPopupModal?.classList.contains('open')) {
        document.body.classList.remove('modal-open');
      }
    }

    async function loadAppsFromJson() {
      let jsonApps = [];

      try {
        const response = await fetch(`${APP_DATA_URL}?v=${Date.now()}`, { cache: 'no-store' });
        if (!response.ok) throw new Error(`No se pudo cargar apps.json: ${response.status}`);
        const loadedApps = await response.json();
        jsonApps = Array.isArray(loadedApps) ? migrateApps(loadedApps) : [];
      } catch (error) {
        console.error(error);
      }

      apps = jsonApps;
    }

    function migrateApps(list) {
      return list.map((app, index) => {
        const { icon, ...appData } = app;

        return {
          ...appData,
          id: appData.id || appData.slug || `app-${index + 1}`,
          url: appData.url || `./apps/${appData.id || appData.slug || `app-${index + 1}`}/`,
          description: appData.description || 'Sin descripción todavía.',
          tag: appData.tag || getTagFromStatus(appData.status || 'Idea')
        };
      });
    }

    async function loadRoadmapFromJson() {
      let jsonRoadmap = getDefaultRoadmap();

      try {
        const response = await fetch(`${ROADMAP_DATA_URL}?v=${Date.now()}`, { cache: 'no-store' });
        if (!response.ok) throw new Error(`No se pudo cargar roadmap.json: ${response.status}`);
        const loadedRoadmap = await response.json();
        jsonRoadmap = Array.isArray(loadedRoadmap) ? migrateRoadmap(loadedRoadmap) : jsonRoadmap;
      } catch (error) {
        console.warn(error);
      }

      roadmapItems = jsonRoadmap;
    }

    function getDefaultRoadmap() {
      return [
        { text: 'Calculadora 3D', status: 'Completado' },
        { text: 'Exportación avanzada PDF', status: 'En progreso' },
        { text: 'Gestor de lotes', status: 'Testing' },
        { text: 'Simulador de materiales', status: 'Idea' }
      ];
    }

    function migrateRoadmap(list) {
      return list.map((item) => ({
        text: item.text || item.title || 'Nueva idea',
        status: item.status || 'Idea'
      }));
    }

    function saveRoadmap() {
      // Sin persistencia local: exporta roadmap.json para publicar cambios.
    }

    function saveApps() {
      // Sin persistencia local: exporta apps.json para publicar cambios.
    }

    function exportAppsJson() {
      const payload = `${JSON.stringify(getSerializableApps(), null, 2)}\n`;
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');

      link.href = url;
      link.download = 'apps.json';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    }

    function getSerializableApps() {
      return normalizeFeatured(apps).map((app) => {
        const { icon, ...appData } = app;
        return appData;
      });
    }

    function getSerializableRoadmap() {
      return migrateRoadmap(roadmapItems);
    }

    function exportRoadmapJson() {
      const payload = `${JSON.stringify(getSerializableRoadmap(), null, 2)}\n`;
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');

      link.href = url;
      link.download = 'roadmap.json';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    }

    function getTagFromStatus(status = 'Idea') {
      const normalized = status.toLowerCase();
      if (normalized.includes('activa')) return 'live';
      if (normalized.includes('beta')) return 'beta';
      if (normalized.includes('experimental')) return 'lab';
      if (normalized.includes('desarrollo')) return 'beta';
      return 'idea';
    }

    function normalizeFeatured(list) {
      let kept = 0;
      list.forEach((app) => {
        if (app.featured) {
          kept += 1;
          if (kept > 1) app.featured = false;
        }
      });
      return list;
    }

    function getFeaturedApps() {
      return apps.filter((app) => app.featured).slice(0, 1);
    }

    function preview(app = {}) {
      const safeUrl = resolvePreviewUrl(app.url || '#');
      const isExternal = /^https?:\/\//i.test(app.url || '') && !safeUrl.startsWith(window.location.origin);
      const host = getUrlHost(safeUrl);
      const faviconUrl = host ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64` : '';

      const previewContent = isExternal ? `
        <div class="external-preview">
          <div class="external-preview-icon">
            ${faviconUrl ? `<img src="${escapeAttr(faviconUrl)}" alt="" loading="lazy">` : '🌐'}
          </div>
          <div class="external-preview-text">
            <strong>${escapeHtml(host || app.title || 'Web externa')}</strong>
            <span>Vista embebida bloqueada por la web</span>
          </div>
        </div>
      ` : `
        <div class="preview-fallback">
          <div>
            <strong>Vista previa no disponible</strong>
            <span>${escapeHtml(safeUrl)}</span>
          </div>
        </div>
        <div class="preview-iframe-wrapper">
          <iframe
            class="preview-iframe"
            title="Vista previa de ${escapeAttr(app.title || 'aplicación')}"
            src="${escapeAttr(withAppViewVersion(safeUrl))}"
            loading="lazy"
            sandbox="allow-scripts allow-forms allow-same-origin allow-downloads allow-popups"
            tabindex="-1"
            aria-hidden="true"
            onload="this.closest('.preview-window')?.classList.add('has-frame')"
            onerror="this.closest('.preview-window')?.classList.remove('has-frame')">
          </iframe>
        </div>
      `;

      return `
        <button class="preview-window clickable-preview" type="button" data-popup-url="${escapeAttr(safeUrl)}" data-popup-title="${escapeAttr(app.title || 'Aplicación')}" aria-label="Abrir vista previa de ${escapeAttr(app.title || 'aplicación')}">
          ${previewContent}
        </button>
      `;
    }

    function createMockWindow() {
      return `
        <div class="mock-window" aria-hidden="true">
          <div class="mock-dots"><span></span><span></span><span></span></div>
          <div class="mock-content">
            <div class="mock-side"></div>
            <div class="mock-main">
              <div class="mock-row"></div>
              <div class="mock-row"></div>
              <div class="mock-row"></div>
            </div>
          </div>
        </div>
      `;
    }

    function renderFeaturedApp() {
      const featuredContainer = document.querySelector('.hero-preview');
      if (!featuredContainer) return;

      const featuredApps = getFeaturedApps();

      if (!featuredApps.length) {
        featuredContainer.innerHTML = `
          <div class="featured-app">
            <div class="featured-top">
              <div>
                <div class="eyebrow">Apps destacadas</div>
                <h2>Sin apps destacadas</h2>
              </div>
              <span class="tag idea">Sin fijar</span>
            </div>
            <p class="lead" style="font-size:.96rem;margin:0;">Edita una aplicación y activa “Destacada” para mostrarla aquí.</p>
          </div>
        `;
        return;
      }

      featuredContainer.innerHTML = featuredApps.map((app) => `
        <div class="featured-app">
          <div class="featured-top">
            <div>
              <div class="eyebrow">App destacada</div>
              <h2>${escapeHtml(app.title)}</h2>
            </div>
            <span class="tag ${app.tag || getTagFromStatus(app.status)}">${escapeHtml(app.status)}</span>
          </div>
          ${preview(app)}
          <p class="lead" style="font-size:.96rem;margin:18px 0 0;">${escapeHtml(app.description || 'Sin descripción todavía.')}</p>
        </div>
      `).join('');
    }

    function getCategories() {
      return [...new Set(apps.map((app) => app.category).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' }));
    }

    function renderFilters() {
      const categories = getCategories();
      if (activeFilter !== 'Todas' && !categories.includes(activeFilter)) activeFilter = 'Todas';

      filters.innerHTML = ['Todas', ...categories].map((category) => `
        <button class="chip ${activeFilter === category ? 'active' : ''}" data-filter="${escapeAttr(category)}">${escapeHtml(category)}</button>
      `).join('');
    }

    function renderRoadmap() {
      if (!roadmapList) return;
      const canManageRoadmap = isAdminUnlocked();

      roadmapList.innerHTML = roadmapItems.map((item, index) => `
        <div class="mini-item" style="--stagger:${index}">
          <div class="mini-item-left">
            <span class="roadmap-item-icon" aria-hidden="true">${getRoadmapIcon(item.status)}</span>
            <span class="roadmap-item-text">${escapeHtml(item.text)}</span>
          </div>
          <div class="roadmap-item-actions">
            <strong>${escapeHtml(item.status)}</strong>
            ${canManageRoadmap ? `
              <button class="roadmap-icon-btn roadmap-edit-btn" data-roadmap-edit="${index}" type="button" aria-label="Editar idea"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg></button>
              <button class="roadmap-icon-btn roadmap-delete-btn" data-roadmap-delete="${index}" type="button" aria-label="Eliminar idea"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></button>
            ` : ''}
          </div>
        </div>
      `).join('');
      refreshMotion(roadmapList);
    }

    function getRoadmapEmoji(status) {
      const normalized = status.toLowerCase();
      if (normalized.includes('completado')) return '✅';
      if (normalized.includes('progreso')) return '🔄';
      if (normalized.includes('testing')) return '🔍';
      return '💡';
    }

    function getRoadmapIcon(status) {
      const normalized = String(status || '').toLowerCase();
      if (normalized.includes('completado')) {
        return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
      }
      if (normalized.includes('progreso')) {
        return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>';
      }
      if (normalized.includes('testing')) {
        return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
      }
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M8 14c-1.2-1.1-2-2.8-2-4.5A6 6 0 0 1 18 9.5c0 1.7-.8 3.4-2 4.5-.7.6-1 1.5-1 2H9c0-.5-.3-1.4-1-2z"/></svg>';
    }

    function renderWorkspace() {
      const osGrid = document.getElementById('osGrid');
      const osBars = document.getElementById('osBars');
      if (!osGrid) return;

      const totalApps = apps.length;
      const totalCategories = getCategories().length;
      const featuredCount = getFeaturedApps().length;
      const inDevelopment = apps.filter((app) => app.status.toLowerCase().includes('desarrollo')).length;

      osGrid.innerHTML = `
        <div class="os-stat" style="--stagger:0"><strong>${totalApps}</strong><span>Apps cargadas</span></div>
        <div class="os-stat" style="--stagger:1"><strong>${totalCategories}</strong><span>Categorías activas</span></div>
        <div class="os-stat" style="--stagger:2"><strong>${featuredCount}</strong><span>Apps destacadas</span></div>
        <div class="os-stat" style="--stagger:3"><strong>${inDevelopment}</strong><span>En desarrollo</span></div>
      `;

      const stats = [
        { label: 'Ideas', value: roadmapItems.filter((item) => item.status === 'Idea').length },
        { label: 'En progreso', value: roadmapItems.filter((item) => item.status === 'En progreso').length },
        { label: 'Testing', value: roadmapItems.filter((item) => item.status === 'Testing').length },
        { label: 'Completado', value: roadmapItems.filter((item) => item.status === 'Completado').length }
      ];

      const maxValue = Math.max(...stats.map((stat) => stat.value), 1);

      if (osBars) {
        osBars.innerHTML = stats.map((stat) => `
          <div class="os-bar-row">
            <div class="os-bar-label">${escapeHtml(stat.label)}</div>
            <div class="os-bar-track">
              <div class="os-bar-fill" style="width:${(stat.value / maxValue) * 100}%"></div>
            </div>
            <div class="os-bar-value">${stat.value}</div>
          </div>
        `).join('');
      }

      refreshMotion(osGrid?.closest('#lab') || document);
    }

    function updateSummaryMetrics() {
      // Métricas superiores eliminadas a nivel visual.
    }

    function updateAdminVisibility() {
      const canManage = isAdminUnlocked();

      document.body.classList.toggle('admin-unlocked', canManage);
      roadmapQuickAdd?.classList.toggle('open', canManage);
      roadmapQuickAdd?.setAttribute('aria-hidden', String(!canManage));

      if (manageRoadmapBtn) {
        manageRoadmapBtn.textContent = canManage ? 'Roadmap desbloqueado' : 'Gestionar roadmap';
        manageRoadmapBtn.setAttribute('aria-pressed', String(canManage));
      }

      if (exportRoadmapJsonBtn) {
        exportRoadmapJsonBtn.toggleAttribute('hidden', !canManage);
        exportRoadmapJsonBtn.disabled = !canManage;
        exportRoadmapJsonBtn.title = 'Descargar roadmap.json actualizado';
        exportRoadmapJsonBtn.setAttribute('aria-disabled', String(!canManage));
      }

      renderRoadmap();
    }

    function renderApps(options = {}) {
      const { appsOnly = false } = options;
      normalizeFeatured(apps);
      renderFilters();

      if (!appsOnly) {
        renderFeaturedApp();
        renderWorkspace();
        renderRoadmap();
        updateSummaryMetrics();
      }

      const term = searchInput.value.trim().toLowerCase();
      const filtered = apps.filter((app) => {
        const matchesFilter = activeFilter === 'Todas' || app.category === activeFilter;
        const matchesSearch = [app.title, app.category, app.description, app.id].join(' ').toLowerCase().includes(term);
        return matchesFilter && matchesSearch;
      });

      grid.innerHTML = filtered.map((app, index) => `
        <article class="card app-card" style="--stagger:${index}" data-index="${apps.indexOf(app)}" data-title="${escapeHtml(app.title)}">
          <div>
            <div class="card-topline">
              <span class="tag ${app.tag || getTagFromStatus(app.status)}">${escapeHtml(app.status)}</span>
              <span class="version">${escapeHtml(app.version || 'v1.0')}</span>
            </div>
            ${preview(app)}
            <h3>${escapeHtml(app.title)}</h3>
            <p>${escapeHtml(app.description || 'Sin descripción todavía.')}</p>
          </div>
          <div class="card-footer">
            <span class="meta">${escapeHtml(app.category)}</span>
            <a class="open-app" href="${escapeAttr(resolvePreviewUrl(app.url))}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${escapeAttr(app.title)}">Abrir en pestaña</a>
          </div>
        </article>
      `).join('');
      refreshMotion(appsOnly ? grid : document);
    }

    function renderAdminList() {
      normalizeFeatured(apps);
      appsAdminList.innerHTML = apps.map((app, index) => `
        <div class="admin-item ${app.featured ? 'featured-admin' : ''} ${selectedAdminIndex === index ? 'editing-admin' : ''}" draggable="true" data-drag-index="${index}">
          <div class="admin-item-main">
            <strong>${selectedAdminIndex === index ? '✏️ ' : ''}${app.featured ? '📌 ' : ''}${escapeHtml(app.title)}</strong>
            <span>${escapeHtml(app.category)} · ${escapeHtml(app.status)} · ${escapeHtml(app.version || 'sin versión')}</span>
            <div class="item-actions">
              <button class="admin-btn" type="button" data-edit="${index}">Editar</button>
              <button class="admin-btn" type="button" data-duplicate="${index}">Duplicar</button>
              <button class="admin-btn danger" type="button" data-delete="${index}">Eliminar</button>
            </div>
          </div>
          <div class="admin-reorder-actions" aria-label="Reordenar aplicación">
            <button class="admin-reorder-btn" type="button" data-move-up="${index}" title="Subir posición" aria-label="Subir ${escapeAttr(app.title)}" ${index === 0 ? 'disabled' : ''}>↑</button>
            <button class="admin-reorder-btn" type="button" data-move-down="${index}" title="Bajar posición" aria-label="Bajar ${escapeAttr(app.title)}" ${index === apps.length - 1 ? 'disabled' : ''}>↓</button>
          </div>
        </div>
      `).join('');
    }

    function persistAndRefresh() {
      normalizeFeatured(apps);
      saveApps();
  
    ['appTitle', 'appSlug', 'appCategory', 'appUrl'].forEach((fieldId) => {
      const field = document.getElementById(fieldId);
      field?.addEventListener('input', () => {
        field.closest('.field')?.classList.remove('invalid');
        adminNotice?.classList.remove('show');
      });
    });



    const roadmapStatusSelect = document.getElementById('roadmapStatus');
    const roadmapStatusIcon = document.getElementById('roadmapStatusIcon');

    function updateRoadmapStatusIcon() {
      if (!roadmapStatusSelect || !roadmapStatusIcon) return;
      roadmapStatusIcon.innerHTML = getRoadmapIcon(roadmapStatusSelect.value);
    }

    roadmapStatusSelect?.addEventListener('change', updateRoadmapStatusIcon);
    updateRoadmapStatusIcon();


    renderApps();
      renderAdminList();
    }

    function clearValidation() {
      document.querySelectorAll('#appForm .field.invalid').forEach((field) => field.classList.remove('invalid'));
      adminNotice?.classList.remove('show');
    }

    function validateRequiredFields(requiredIds) {
      clearValidation();
      const missing = requiredIds.filter((id) => !document.getElementById(id).value.trim());
      missing.forEach((id) => document.getElementById(id).closest('.field')?.classList.add('invalid'));
      if (missing.length) adminNotice?.classList.add('show');
      return missing.length === 0;
    }

    function setNewButtonMode(isAdding) {
      newAppBtn.classList.toggle('add-mode', isAdding);
      newAppBtn.textContent = isAdding ? 'Añadir' : 'Nuevo';
      newAppBtn.title = isAdding ? 'Añadir nueva app' : 'Nuevo';
      newAppBtn.setAttribute('aria-label', isAdding ? 'Añadir nueva app' : 'Nuevo');
    }

    function resetForm(renderList = true, prepareNew = false) {
      selectedAdminIndex = null;
      appForm.reset();
      appEditIndex.value = '';
      document.getElementById('appTitle').value = '';
      document.getElementById('appSlug').value = '';
      document.getElementById('appCategory').value = '';
      document.getElementById('appStatus').value = 'Activa';
      document.getElementById('appVersion').value = 'v1.0';
      document.getElementById('appUrl').value = '';
      document.getElementById('appDescription').value = '';
      appFeatured.checked = false;
      clearValidation();
      setNewButtonMode(prepareNew);
      if (renderList && appsAdminList) renderAdminList();
    }

    function fillForm(app, index) {
      setNewButtonMode(false);
      clearValidation();
      selectedAdminIndex = Number(index);
      appEditIndex.value = index;
      document.getElementById('appTitle').value = app.title || '';
      document.getElementById('appSlug').value = app.id || '';
      document.getElementById('appCategory').value = app.category || '';
      document.getElementById('appStatus').value = app.status || 'Activa';
      document.getElementById('appVersion').value = app.version || '';
      document.getElementById('appUrl').value = app.url || '';
      document.getElementById('appDescription').value = app.description || '';
      appFeatured.checked = Boolean(app.featured);
    }

    function getFormApp() {
      const status = document.getElementById('appStatus').value;
      let id = document.getElementById('appSlug').value.trim();
      const title = document.getElementById('appTitle').value.trim();

      if (!id) {
        id = generateUniqueId(title || 'tu-app');
      } else {
        id = generateUniqueId(id, appEditIndex.value !== '' ? Number(appEditIndex.value) : null);
      }

      const url = document.getElementById('appUrl').value.trim() || `./apps/${id}/`;
      const description = document.getElementById('appDescription').value.trim() || 'Sin descripción todavía.';

      return {
        title,
        id,
        category: document.getElementById('appCategory').value.trim(),
        status,
        tag: getTagFromStatus(status),
        version: document.getElementById('appVersion').value.trim() || 'v1.0',
        url,
        description,
        featured: appFeatured.checked
      };
    }

    function slugify(value = '') {
      return value
        .toString()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'tu-app';
    }

    function generateUniqueId(base, excludeIndex = null) {
      const normalizedBase = slugify(base);
      let candidate = normalizedBase;
      let counter = 2;

      while (apps.some((app, index) => index !== excludeIndex && app.id === candidate)) {
        candidate = `${normalizedBase}-${counter}`;
        counter += 1;
      }

      return candidate;
    }

    function setOnlyFeatured(activeIndex) {
      apps.forEach((item, index) => {
        item.featured = index === activeIndex;
      });
    }

    function saveFormApp() {
      if (!validateRequiredFields(['appTitle', 'appSlug', 'appCategory', 'appUrl'])) return false;

      const app = getFormApp();
      const index = appEditIndex.value;

      if (index === '') {
        apps.push(app);
        if (app.featured) setOnlyFeatured(apps.length - 1);
      } else {
        apps[Number(index)] = app;
        if (app.featured) setOnlyFeatured(Number(index));
      }

      persistAndRefresh();
      resetForm(true, false);
      return true;
    }

    function closeAdmin() {
      normalizeFeatured(apps);
      saveApps();
      renderApps();
      selectedAdminIndex = null;
      appEditIndex.value = '';
      adminModal.classList.remove('open');
      document.body.classList.remove('modal-open');
    }

    function escapeHtml(value = '') {
      return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }

    function escapeAttr(value = '') {
      return escapeHtml(value);
    }

    function resolvePreviewUrl(url = '') {
      if (!url || url === '#') return '#';
      if (/^https?:\/\//i.test(url)) return url;
      try {
        return new URL(url, window.location.href).href;
      } catch (error) {
        return url;
      }
    }

    function withAppViewVersion(url = '') {
      if (!url || url === '#') return url;
      const [base, hash = ''] = url.split('#');
      const separator = base.includes('?') ? '&' : '?';
      return `${base}${separator}v=${APP_VIEW_VERSION}${hash ? `#${hash}` : ''}`;
    }

    function getUrlHost(url = '') {
      try {
        return new URL(url, window.location.href).hostname.replace(/^www\./, '');
      } catch (error) {
        return '';
      }
    }

    function openAppPopup(url, title = 'Aplicación') {
      if (!url || url === '#') return;
      appPopupTitle.textContent = title;
      appPopupUrl.textContent = url;
      appPopupFrame.src = withAppViewVersion(url);
      appPopupModal.classList.add('open');
      document.body.classList.add('modal-open');
    }

    function closeAppPopup() {
      appPopupModal.classList.remove('open');
      appPopupFrame.src = 'about:blank';
      document.body.classList.remove('modal-open');
    }

    document.addEventListener('click', (event) => {
      const previewButton = event.target.closest('[data-popup-url]');
      if (!previewButton) return;
      event.preventDefault();
      openAppPopup(previewButton.dataset.popupUrl, previewButton.dataset.popupTitle);
    });

    closeAppPopupBtn?.addEventListener('click', closeAppPopup);

    brandLink?.addEventListener('click', (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (window.location.hash) {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
      }
    });

    filters.addEventListener('click', (event) => {
      const chip = event.target.closest('.chip');
      if (!chip) return;
      activeFilter = chip.dataset.filter;
      renderApps({ appsOnly: true });
    });

    searchInput.addEventListener('input', () => renderApps({ appsOnly: true }));

    
    function openAdminPanel() {
      document.body.classList.add('modal-open');
      adminModal.classList.add('open');
      resetForm(false);
      requestAnimationFrame(renderAdminList);
    }

    manageAppsBtn.addEventListener('click', () => {
      requestAdminAccess(openAdminPanel);
    });


    closeAdminBtn.addEventListener('click', closeAdmin);

    appForm.addEventListener('submit', (event) => {
      event.preventDefault();
      saveFormApp();
    });

    appFeatured?.addEventListener('change', () => {
      const index = appEditIndex.value;

      // En modo edición, el estado “Destacada” se guarda al instante.
      // En modo nueva app, se conserva el comportamiento normal y se guardará al añadir.
      if (index === '') return;

      const numericIndex = Number(index);
      const app = apps[numericIndex];
      if (!app) return;

      const wantsFeatured = appFeatured.checked;

      if (wantsFeatured) {
        setOnlyFeatured(numericIndex);
      } else {
        app.featured = false;
      }

      saveApps();
      renderApps();
      renderAdminList();
    });

    newAppBtn.addEventListener('click', () => {
      clearValidation();

      const requiredFields = ['appTitle', 'appSlug', 'appCategory', 'appUrl'];

      if (!validateRequiredFields(requiredFields)) {
        return;
      }

      const data = {
        title: document.getElementById('appTitle').value.trim(),
        id: document.getElementById('appSlug').value.trim(),
        category: document.getElementById('appCategory').value.trim(),
        status: document.getElementById('appStatus').value,
        tag: getTagFromStatus(document.getElementById('appStatus').value),
        version: document.getElementById('appVersion').value.trim() || 'v1.0',
        url: document.getElementById('appUrl').value.trim(),
        description: document.getElementById('appDescription').value.trim() || 'Sin descripción todavía.',
        featured: document.getElementById('appFeatured').checked
      };

      const baseId = data.id;
      let uniqueId = baseId;
      let iteration = 2;

      while (apps.some((app) => app.id === uniqueId)) {
        uniqueId = `${baseId}-${iteration}`;
        iteration++;
      }

      data.id = uniqueId;
      document.getElementById('appSlug').value = uniqueId;

      apps.push(data);

      const newIndex = apps.length - 1;
      appEditIndex.value = String(newIndex);
      selectedAdminIndex = newIndex;

      if (data.featured) setOnlyFeatured(newIndex);

      persistAndRefresh();
      fillForm(apps[newIndex], newIndex);
      renderAdminList();
    });



    resetAppsBtn.addEventListener('click', () => {
      resetForm(true, false);
    });

    exportAppsJsonBtn?.addEventListener('click', exportAppsJson);
    exportRoadmapJsonBtn?.addEventListener('click', exportRoadmapJson);

    manageRoadmapBtn?.addEventListener('click', () => {
      requestAdminAccess(() => {
        updateAdminVisibility();
        document.getElementById('roadmapInput')?.focus();
      });
    });

    appsAdminList.addEventListener('pointerdown', (event) => {
      const item = event.target.closest('.admin-item');
      if (!item || event.target.closest('button')) return;
      adminPointerDown = {
        index: Number(item.dataset.dragIndex),
        x: event.clientX,
        y: event.clientY
      };
      didDragAdminItem = false;
    });

    appsAdminList.addEventListener('pointerup', (event) => {
      const item = event.target.closest('.admin-item');
      if (!item || event.target.closest('button') || !adminPointerDown || didDragAdminItem) return;

      const deltaX = Math.abs(event.clientX - adminPointerDown.x);
      const deltaY = Math.abs(event.clientY - adminPointerDown.y);
      const releasedIndex = Number(item.dataset.dragIndex);

      if (releasedIndex === adminPointerDown.index && deltaX < 6 && deltaY < 6) {
        fillForm(apps[releasedIndex], releasedIndex);
        renderAdminList();
      }

      adminPointerDown = null;
    });

    appsAdminList.addEventListener('dragstart', (event) => {
      const item = event.target.closest('.admin-item');
      if (!item) return;
      didDragAdminItem = true;
      draggedIndex = Number(item.dataset.dragIndex);
      item.classList.add('dragging');
      event.dataTransfer.effectAllowed = 'move';
    });

    appsAdminList.addEventListener('dragend', (event) => {
      event.target.closest('.admin-item')?.classList.remove('dragging');
      draggedIndex = null;
      adminPointerDown = null;
      setTimeout(() => {
        didDragAdminItem = false;
      }, 0);
    });

    appsAdminList.addEventListener('dragover', (event) => {
      event.preventDefault();
      const target = event.target.closest('.admin-item');
      if (!target || draggedIndex === null) return;

      const targetIndex = Number(target.dataset.dragIndex);
      if (targetIndex === draggedIndex) return;

      const moved = apps.splice(draggedIndex, 1)[0];
      apps.splice(targetIndex, 0, moved);
      draggedIndex = targetIndex;
      persistAndRefresh();
    });

    appsAdminList.addEventListener('click', (event) => {
      const editIndex = event.target.dataset.edit;
      const duplicateIndex = event.target.dataset.duplicate;
      const deleteIndex = event.target.dataset.delete;
      const moveUpIndex = event.target.dataset.moveUp;
      const moveDownIndex = event.target.dataset.moveDown;

      if (moveUpIndex !== undefined) {
        const index = Number(moveUpIndex);
        if (index > 0) {
          [apps[index - 1], apps[index]] = [apps[index], apps[index - 1]];
          selectedAdminIndex = selectedAdminIndex === index ? index - 1 : selectedAdminIndex === index - 1 ? index : selectedAdminIndex;
          persistAndRefresh();
        }
        return;
      }

      if (moveDownIndex !== undefined) {
        const index = Number(moveDownIndex);
        if (index < apps.length - 1) {
          [apps[index], apps[index + 1]] = [apps[index + 1], apps[index]];
          selectedAdminIndex = selectedAdminIndex === index ? index + 1 : selectedAdminIndex === index + 1 ? index : selectedAdminIndex;
          persistAndRefresh();
        }
        return;
      }

      if (editIndex !== undefined) {
        fillForm(apps[Number(editIndex)], Number(editIndex));
        renderAdminList();
        return;
      }

      if (duplicateIndex !== undefined) {
        const copy = { ...apps[Number(duplicateIndex)] };
        copy.title = `${copy.title} copia`;
        copy.id = generateUniqueId(`${copy.id}-copia`);
        copy.url = `./apps/${copy.id}/`;
        copy.featured = false;
        apps.push(copy);
        persistAndRefresh();
        return;
      }

      if (deleteIndex !== undefined) {
        apps.splice(Number(deleteIndex), 1);
        persistAndRefresh();
        resetForm();
      }
    });

    saveRoadmapBtn?.addEventListener('click', () => {
      if (!isAdminUnlocked()) {
        requestAdminAccess(() => document.getElementById('roadmapInput')?.focus());
        return;
      }

      const input = document.getElementById('roadmapInput');
      const status = document.getElementById('roadmapStatus');
      if (!input.value.trim()) return;

      roadmapItems.unshift({
        text: input.value.trim(),
        status: status.value
      });

      input.value = '';
      status.value = 'Idea';
      saveRoadmap();
      renderWorkspace();
      renderRoadmap();
    });


    function openRoadmapEditor(index) {
      if (!isAdminUnlocked()) {
        requestAdminAccess(() => openRoadmapEditor(index));
        return;
      }

      const item = roadmapItems[Number(index)];
      if (!item || !roadmapEditModal) return;
      roadmapEditIndex.value = String(index);
      roadmapEditText.value = item.text || '';
      roadmapEditStatus.value = item.status || 'Idea';
      roadmapEditModal.classList.add('open');
      document.body.classList.add('modal-open');
      setTimeout(() => roadmapEditText.focus(), 0);
    }

    function closeRoadmapEditor() {
      roadmapEditModal?.classList.remove('open');
      if (!adminModal?.classList.contains('open') && !appPopupModal?.classList.contains('open')) {
        document.body.classList.remove('modal-open');
      }
    }

    function saveRoadmapEditor() {
      const index = Number(roadmapEditIndex?.value);
      const item = roadmapItems[index];
      if (!item) return;
      const nextText = roadmapEditText.value.trim();
      if (!nextText) return;
      item.text = nextText;
      item.status = roadmapEditStatus.value;
      saveRoadmap();
      renderWorkspace();
      renderRoadmap();
      closeRoadmapEditor();
    }

    roadmapList?.addEventListener('click', (event) => {
      const actionButton = event.target.closest('[data-roadmap-delete], [data-roadmap-edit]');
      if (!actionButton) return;

      if (!isAdminUnlocked()) {
        requestAdminAccess(() => renderRoadmap());
        return;
      }

      const deleteIndex = actionButton.dataset.roadmapDelete;
      const editIndex = actionButton.dataset.roadmapEdit;

      if (deleteIndex !== undefined) {
        roadmapItems.splice(Number(deleteIndex), 1);
        saveRoadmap();
        renderWorkspace();
        renderRoadmap();
      }

      if (editIndex !== undefined) {
        openRoadmapEditor(editIndex);
      }
    });

    closeRoadmapEditBtn?.addEventListener('click', closeRoadmapEditor);
    cancelRoadmapEditBtn?.addEventListener('click', closeRoadmapEditor);
    saveRoadmapEditBtn?.addEventListener('click', saveRoadmapEditor);
    roadmapEditModal?.addEventListener('click', (event) => {
      if (event.target === roadmapEditModal) closeRoadmapEditor();
    });

    adminLoginForm?.addEventListener('submit', (event) => {
      event.preventDefault();

      if (adminPasswordInput?.value === ADMIN_PASSWORD) {
        const action = pendingAdminAction;
        pendingAdminAction = null;
        setAdminUnlocked();
        adminLoginModal?.classList.remove('open');
        document.body.classList.remove('modal-open');
        action?.();
        return;
      }

      adminLoginNotice?.classList.add('show');
      adminPasswordInput?.select();
    });

    closeAdminLoginBtn?.addEventListener('click', closeAdminLogin);
    cancelAdminLoginBtn?.addEventListener('click', closeAdminLogin);
    adminLoginModal?.addEventListener('click', (event) => {
      if (event.target === adminLoginModal) closeAdminLogin();
    });

    themeToggle?.addEventListener('click', () => {
      setTheme(!document.body.classList.contains('dark'));
    });
    function runCraftLabTests() {
      console.assert(getTagFromStatus('Activa') === 'live', 'Estado Activa debe mapear a live');
      console.assert(getTagFromStatus('En desarrollo') === 'beta', 'Estado En desarrollo debe mapear a beta');
      const sample = [{ featured: true }, { featured: true }, { featured: true }];
      normalizeFeatured(sample);
      console.assert(sample.filter((app) => app.featured).length <= 1, 'Máximo 1 app destacada');
      console.assert(Array.isArray(apps), 'apps debe ser un array');
      console.assert(getCategories().every(Boolean), 'Los filtros deben usar categorías reales');
      console.assert([...getCategories()].join('|') === [...getCategories()].sort((a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' })).join('|'), 'Los filtros deben estar ordenados ascendentemente');
      console.assert(generateUniqueId('Calculadora 3D') !== 'calculadora-3d' || apps.filter((app) => app.id === 'calculadora-3d').length === 1, 'El ID debe ser único');
      console.assert(getRoadmapEmoji('En progreso') === '🔄', 'En progreso debe usar el icono correcto');
      console.assert(slugify('Mi App Ñ') === 'mi-app-n', 'slugify debe normalizar texto con acentos y ñ');
    }
    async function initCraftLab() {
      clearLegacyLocalData();
      await Promise.all([
        loadAppsFromJson(),
        loadRoadmapFromJson()
      ]);
      normalizeFeatured(apps);
      initMotionSystem();
      updateAdminVisibility();
      renderApps();
      runCraftLabTests();
    }

    initCraftLab();


    function updateViewportHeight() {
      const height = window.visualViewport ? window.visualViewport.height : window.innerHeight;
      document.documentElement.style.setProperty('--app-vh', `${height}px`);
    }

    updateViewportHeight();
    window.addEventListener('resize', updateViewportHeight);
    window.visualViewport?.addEventListener('resize', updateViewportHeight);

    initTheme();


  
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;

      if (adminModal.classList.contains('open')) {
        closeAdmin();
      }

      if (appPopupModal.classList.contains('open')) {
        closeAppPopup();
      }

      if (adminLoginModal?.classList.contains('open')) {
        closeAdminLogin();
      }
    });
