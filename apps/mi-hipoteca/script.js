// ===== Fondo neuronal =====
(function(){
  const c=document.getElementById('bg-net'),ctx=c.getContext('2d');
  function sizeToPage(){
    const w = Math.max(document.documentElement.clientWidth, window.innerWidth||0);
    const h = Math.max(document.documentElement.clientHeight, window.innerHeight||0);
    c.width = w; c.height = h;
  }
  let to=null; const schedule=()=>{ clearTimeout(to); to=setTimeout(sizeToPage, 120); };
  sizeToPage();
  window.addEventListener('resize', schedule);
  new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,attributes:true});

  const pts=[]; const R=(a,b)=>a+Math.random()*(b-a); const make=()=>({x:R(0,c.width),y:R(0,c.height),vx:R(-.5,.5),vy:R(-.5,.5)});
  for(let i=0;i<90;i++) pts.push(make());
  function step(){
    ctx.clearRect(0,0,c.width,c.height);
    const accent='#a2a2d3';
    for(const p of pts){ p.x+=p.vx; p.y+=p.vy; if(p.x<0||p.x>c.width||p.y<0||p.y>c.height){ p.x=R(0,c.width); p.y=R(0,c.height);} ctx.beginPath(); ctx.arc(p.x,p.y,2,0,6.283); ctx.fillStyle=accent; ctx.fill(); }
    for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){ const a=pts[i], b=pts[j]; const dx=a.x-b.x, dy=a.y-b.y, d=Math.hypot(dx,dy); if(d<145){ const alpha=1-d/145; ctx.strokeStyle=`rgba(162,162,211,${0.3*alpha})`; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); } }
    requestAnimationFrame(step);
  }
  step();
})();

// ===== Entradas/sync =====
const precioEl=document.getElementById('precio');
const ltvEl=document.getElementById('ltv');
const principalEl=document.getElementById('principal');
const anosEl=document.getElementById('anos');
const tinEl=document.getElementById('tin');
const seguroHogarEl=document.getElementById('seguroHogar');
const seguroVidaEl=document.getElementById('seguroVida');
const themeSwitch=document.getElementById('themeSwitch');
const copyMortgageBtn=document.getElementById('copyMortgageBtn');
const exportPdfBtn=document.getElementById('exportPdfBtn');
const resetBtn=document.getElementById('resetBtn');
const loanDonut=document.getElementById('loanDonut');
const donutTotal=document.getElementById('donutTotal');
const donutLegend=document.getElementById('donutLegend');

const DEFAULTS = {
  precio: 250000,
  ltv: 80,
  anos: 30,
  tin: 3,
  seguroHogar: 20,
  seguroVida: 25
};

const OTHER_COST_RANGES = {
  notaria: { min: 600, max: 1200, ratio: 0.0035 },
  registro: { min: 300, max: 700, ratio: 0.002 },
  gestoria: 400,
  tasacion: { low: 280, mid: 350, high: 450 }
};

const fmt=v=> new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(v||0);
let lastMortgageSummary = null;
let donutDisplayedSegments = [];
let donutAnimationFrame = null;
let donutHasRenderedOnce = false;

const DONUT_META = [
  { key:'principal', label:'Capital', color:'#22c55e' },
  { key:'entrada', label:'Entrada', color:'#94a3b8' },
  { key:'interesesTotales', label:'Intereses', color:'#2784ae' },
  { key:'segurosTotales', label:'Seguros', color:'#f59e0b' },
  { key:'itpImporte', label:'ITP', color:'#ef4444' },
  { key:'otros', label:'Otros', color:'#facc15' }
];

function setTheme(theme){
  const isLight = theme === 'light';
  document.body.classList.toggle('light', isLight);
  themeSwitch?.classList.toggle('active', !isLight);
  themeSwitch?.setAttribute('aria-pressed', String(!isLight));
  themeSwitch?.setAttribute('aria-label', isLight ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro');
  try { localStorage.setItem('mi_hipoteca_theme', theme); } catch(error) {}
}

function initTheme(){
  let saved = null;
  try { saved = localStorage.getItem('mi_hipoteca_theme'); } catch(error) {}
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  setTheme(saved || (prefersLight ? 'light' : 'dark'));
}

function clampLTV(){ let v=parseFloat(ltvEl.value||0); if(!isFinite(v)) v=0; if(v<0) v=0; if(v>100) v=100; ltvEl.value=v; }
function syncPrincipal(){
  clampLTV();
  const precio=parseFloat(precioEl.value||0); const ltv=parseFloat(ltvEl.value||0);
  const valor = Math.round((isFinite(precio)?precio:0) * (isFinite(ltv)?ltv:0) / 100);
  principalEl.value = isFinite(valor)? valor: 0;
  updateITPInfo();
}

[precioEl, ltvEl].forEach(el=> el.addEventListener('input', ()=>{ syncPrincipal(); calcular(); }));

// ===== Mapa ITP =====
let currentITP = null; let currentCCAA='—';
const ccaaSpan=document.getElementById('ccaaSel');
const itpSpan=document.getElementById('itpSel');
const itpImporteSpan=document.getElementById('itpImporte');

function updateITPInfo(){
  const precio=parseFloat(precioEl.value||0);
  const importe = (isFinite(currentITP)? precio*currentITP/100 : 0);
  ccaaSpan.textContent = currentCCAA;
  itpSpan.textContent = isFinite(currentITP)? currentITP: '—';
  itpImporteSpan.textContent = new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(importe||0);
}

document.querySelectorAll('#mapa .tile').forEach(tile=>{
  tile.addEventListener('click',()=>{
    document.querySelectorAll('#mapa .tile').forEach(t=>t.classList.remove('active'));
    tile.classList.add('active');
    currentCCAA = tile.dataset.ccaa; currentITP = parseFloat(tile.dataset.itp);
    updateITPInfo();
    calcular();
  });
});
// Selección por defecto (Madrid si existe)
const def = document.querySelector('#mapa .tile[data-ccaa="Comunidad de Madrid"]') || document.querySelector('#mapa .tile');
if(def){ def.click(); }

// ===== Cálculo hipoteca =====
function cuotaMensual(P, r, n){ return r>0? P*r/(1-Math.pow(1+r,-n)) : (n>0? P/n:0); }

function clamp(value, min, max){
  return Math.min(Math.max(value, min), max);
}

function estimateOtherCosts(precio){
  const safePrice = isFinite(precio) ? precio : 0;
  const notaria = Math.round(clamp(safePrice * OTHER_COST_RANGES.notaria.ratio, OTHER_COST_RANGES.notaria.min, OTHER_COST_RANGES.notaria.max));
  const registro = Math.round(clamp(safePrice * OTHER_COST_RANGES.registro.ratio, OTHER_COST_RANGES.registro.min, OTHER_COST_RANGES.registro.max));
  const gestoria = OTHER_COST_RANGES.gestoria;
  const tasacion = safePrice >= 300000 ? OTHER_COST_RANGES.tasacion.high : safePrice >= 200000 ? OTHER_COST_RANGES.tasacion.mid : OTHER_COST_RANGES.tasacion.low;
  return {
    notaria,
    registro,
    gestoria,
    tasacion,
    total: notaria + registro + gestoria + tasacion
  };
}

function renderDonut(summary){
  if(!loanDonut || !donutTotal || !donutLegend) return;

  if(!summary){
    if(donutAnimationFrame) cancelAnimationFrame(donutAnimationFrame);
    donutDisplayedSegments = [];
    donutHasRenderedOnce = false;
    drawDonutSegments([]);
    donutTotal.textContent = '—';
    donutLegend.innerHTML = '';
    return;
  }

  const segments = summaryToDonutSegments(summary);
  animateDonutTo(segments);

  donutTotal.textContent = fmt(summary.costeTotalCompra);
  renderDonutLegend(segments);
}

function summaryToDonutSegments(summary){
  return DONUT_META.map(meta => ({
    ...meta,
    value: meta.key === 'otros' ? summary.otrosGastos.total : summary[meta.key]
  })).filter(item => item.value > 0);
}

function renderDonutLegend(segments){
  donutLegend.innerHTML = segments.map(item => `
    <div class="legend-row">
      <span class="legend-name"><span class="legend-dot" style="background:${item.color}"></span>${item.label}</span>
      <strong>${fmt(item.value)}</strong>
    </div>
  `).join('');
}

function getDonutValue(segments, key){
  return segments.find(item => item.key === key)?.value || 0;
}

function normalizeDonutSegments(segments, includeZero = false){
  return DONUT_META.map(meta => ({
    ...meta,
    value: getDonutValue(segments, meta.key)
  })).filter(item => includeZero || item.value > 0.001);
}

function sameDonutSegments(a, b){
  return DONUT_META.every(meta => Math.abs(getDonutValue(a, meta.key) - getDonutValue(b, meta.key)) < 0.001);
}

function drawDonutTrack(ctx, cx, cy, radius, lineWidth){
  ctx.beginPath();
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(162,162,211,.18)';
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();
}

function drawDonutSegments(segments, sweepProgress = 1, appearingKeys = new Set()){
  const ctx = loanDonut.getContext('2d');
  const cx = loanDonut.width / 2;
  const cy = loanDonut.height / 2;
  const radius = 112;
  const lineWidth = 28;
  const visibleSegments = normalizeDonutSegments(segments).filter(item => item.value > 0.001);
  const total = visibleSegments.reduce((sum,item)=>sum+item.value,0);
  const stroke = getComputedStyle(document.body).getPropertyValue('--stroke').trim() || '#0f172a';

  ctx.clearRect(0,0,loanDonut.width,loanDonut.height);
  drawDonutTrack(ctx, cx, cy, radius, lineWidth);

  if(total <= 0) return;

  let start = -Math.PI / 2;
  const sweepLimit = -Math.PI / 2 + Math.PI * 2 * Math.max(0, Math.min(sweepProgress, 1));

  for(const item of visibleSegments){
    const angle = (item.value / total) * Math.PI * 2;
    const end = start + angle;
    const visibleEnd = Math.min(end, sweepLimit);
    if(visibleEnd > start){
      const isAppearing = appearingKeys.has(item.key);
      ctx.save();
      ctx.globalAlpha = isAppearing ? 0.84 : 1;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth + 3;
      ctx.arc(cx, cy, radius, start, visibleEnd);
      ctx.stroke();

      ctx.beginPath();
      ctx.strokeStyle = item.color;
      ctx.lineWidth = lineWidth;
      ctx.arc(cx, cy, radius, start, visibleEnd);
      ctx.stroke();
      ctx.restore();
    }
    start = end;
  }
}

function animateDonutTo(segments){
  const targetSegments = normalizeDonutSegments(segments, true);
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if(donutAnimationFrame) cancelAnimationFrame(donutAnimationFrame);

  if(!targetSegments.some(item => item.value > 0.001)){
    donutDisplayedSegments = [];
    donutHasRenderedOnce = false;
    drawDonutSegments([]);
    return;
  }

  if(reduceMotion){
    donutDisplayedSegments = targetSegments;
    donutHasRenderedOnce = true;
    drawDonutSegments(targetSegments);
    return;
  }

  const previousSegments = normalizeDonutSegments(donutDisplayedSegments, true);
  const previousKeys = new Set(previousSegments.filter(item => item.value > 0.001).map(item => item.key));
  const appearingKeys = new Set(targetSegments.filter(item => !previousKeys.has(item.key) && item.value > 0.001).map(item => item.key));

  if(!donutHasRenderedOnce){
    donutHasRenderedOnce = true;
    const startTime = performance.now();
    const duration = 900;

    function firstSweep(now){
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      drawDonutSegments(targetSegments, eased, new Set(targetSegments.filter(item => item.value > 0.001).map(item => item.key)));

      if(progress < 1){
        donutAnimationFrame = requestAnimationFrame(firstSweep);
      }else{
        donutDisplayedSegments = targetSegments;
        drawDonutSegments(donutDisplayedSegments);
        donutAnimationFrame = null;
      }
    }

    donutAnimationFrame = requestAnimationFrame(firstSweep);
    return;
  }

  if(sameDonutSegments(previousSegments, targetSegments)){
    donutDisplayedSegments = targetSegments;
    drawDonutSegments(targetSegments);
    return;
  }

  const startTime = performance.now();
  const duration = appearingKeys.size ? 760 : 560;

  function tick(now){
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);

    donutDisplayedSegments = DONUT_META.map(meta => {
      const startValue = getDonutValue(previousSegments, meta.key);
      const endValue = getDonutValue(targetSegments, meta.key);
      return {
        ...meta,
        value:startValue + (endValue - startValue) * eased
      };
    });

    drawDonutSegments(donutDisplayedSegments, 1, appearingKeys);

    if(progress < 1){
      donutAnimationFrame = requestAnimationFrame(tick);
    }else{
      donutDisplayedSegments = targetSegments;
      drawDonutSegments(donutDisplayedSegments);
      donutAnimationFrame = null;
    }
  }

  donutAnimationFrame = requestAnimationFrame(tick);
}

function calcular(){
  const P=parseFloat(principalEl.value||0);
  const A=parseInt(anosEl.value||0,10);
  let i=parseFloat(tinEl.value||0); if(!isFinite(i) || i<0) i=0;
  if(!(P>0 && A>0)) { document.querySelector('#tabla tbody').innerHTML=''; document.getElementById('resultados').textContent=''; renderDonut(null); return; }
  const n=A*12; const r=i/100/12; const cuota = cuotaMensual(P,r,n);

  const segH = parseFloat(seguroHogarEl.value||0); const segV = parseFloat(seguroVidaEl.value||0);
  const cuotaTotal = cuota + (isFinite(segH)?segH:0) + (isFinite(segV)?segV:0);

  let restante=P; const tbody=document.querySelector('#tabla tbody'); tbody.innerHTML='';
  let interesesTotales = 0;
  const rows=[]
  for(let mes=1; mes<=n; mes++){
    const interes = restante*r; let amort = cuota - interes; if(amort>restante) amort=restante; restante -= amort;
    interesesTotales += interes;
    rows.push({mes, cuota, interes, amort, restante: Math.max(restante,0)});
    if(restante<=0) break;
  }
  const frag=document.createDocumentFragment();
  for(const r of rows){
    const tr=document.createElement('tr');
    tr.innerHTML=`<td>${r.mes}</td><td>${r.cuota.toFixed(2)}</td><td>${r.interes.toFixed(2)}</td><td>${r.amort.toFixed(2)}</td><td>${r.restante.toFixed(2)}</td>`;
    frag.appendChild(tr);
  }
  tbody.appendChild(frag);

  const segurosTotales = ((isFinite(segH)?segH:0) + (isFinite(segV)?segV:0)) * rows.length;
  const precio = parseFloat(precioEl.value||0);
  const entrada = Math.max((isFinite(precio)?precio:0) - P, 0);
  const itpImporte = isFinite(currentITP) ? (isFinite(precio)?precio:0) * currentITP / 100 : 0;
  const otrosGastos = estimateOtherCosts(precio);
  const totalPagado = P + interesesTotales + segurosTotales;
  const costeTotalCompra = P + entrada + interesesTotales + segurosTotales + itpImporte + otrosGastos.total;
  lastMortgageSummary = {
    precio,
    principal:P,
    entrada,
    anos:A,
    tin:i,
    ltv:parseFloat(ltvEl.value||0),
    cuota,
    cuotaTotal,
    interesesTotales,
    segurosTotales,
    totalPagado,
    costeTotalCompra,
    itpImporte,
    otrosGastos,
    ccaa:currentCCAA,
    itp:currentITP
  };

  document.getElementById('resultados').innerHTML = `
    <span class="result-pair"><strong>Cuota mensual:</strong> ${fmt(cuota)}</span>
    <span class="result-pair"><strong>Cuota + seguros:</strong> ${fmt(cuotaTotal)}</span>
  `;
  renderDonut(lastMortgageSummary);
}

// Recalcular al teclear
;[precioEl, ltvEl, anosEl, tinEl, seguroHogarEl, seguroVidaEl].forEach(el=> el.addEventListener('input', ()=>{ syncPrincipal(); calcular(); }));

// === Igualar alturas entre columnas relacionadas ===
(function syncHeights(){
  const datos = document.getElementById('card-datos');
  const mapa = document.getElementById('card-mapa');
  const tabla = document.getElementById('card-tabla');
  const grafica = document.getElementById('card-grafica');
  const wrap = document.querySelector('#card-tabla .table-wrap');
  if(!datos || !mapa || !tabla || !grafica || !wrap) return;
  function apply(){
    if (window.matchMedia('(min-width: 981px)').matches) {
      const hDatos = datos.offsetHeight;
      tabla.style.height = hDatos + 'px';
      tabla.style.minHeight = hDatos + 'px';
      grafica.style.minHeight = '';
      const st = getComputedStyle(tabla);
      const padV = (parseFloat(st.paddingTop)||0) + (parseFloat(st.paddingBottom)||0);
      const title = tabla.querySelector('h2');
      const hTitle = title ? title.offsetHeight : 0;
      wrap.style.maxHeight = Math.max(240, hDatos - padV - hTitle - 24) + 'px';
      return;
    }
    const hDatos = datos.offsetHeight;
    const hMapa = mapa.offsetHeight;
    tabla.style.height = '';
    tabla.style.minHeight = hDatos + 'px';
    grafica.style.minHeight = hMapa + 'px';
    const st = getComputedStyle(tabla);
    const padV = (parseFloat(st.paddingTop)||0) + (parseFloat(st.paddingBottom)||0);
    const title = tabla.querySelector('h2'); const hTitle = title? title.offsetHeight : 0;
    const available = hDatos - padV - hTitle - 12;
    wrap.style.maxHeight = Math.max(300, available) + 'px';
  }
  const ro = new ResizeObserver(apply); ro.observe(datos); ro.observe(mapa); ro.observe(tabla); ro.observe(grafica);
  window.addEventListener('load', apply); window.addEventListener('resize', apply);
  setTimeout(apply, 150);
})();

function getSummaryText(){
  const s = lastMortgageSummary;
  if(!s) return 'No hay datos calculados.';
  return [
    'Resumen hipoteca',
    `Precio vivienda: ${fmt(s.precio)}`,
    `Importe hipoteca: ${fmt(s.principal)}`,
    `LTV: ${s.ltv}%`,
    `TIN anual: ${s.tin}%`,
    `Plazo: ${s.anos} años`,
    `Cuota mensual: ${fmt(s.cuota)}`,
    `Cuota + seguros: ${fmt(s.cuotaTotal)}`,
    `Intereses totales: ${fmt(s.interesesTotales)}`,
    `Seguros totales: ${fmt(s.segurosTotales)}`,
    `Entrada: ${fmt(s.entrada)}`,
    `ITP estimado: ${fmt(s.itpImporte)}`,
    `Otros gastos estimados: ${fmt(s.otrosGastos.total)} (notaría ${fmt(s.otrosGastos.notaria)}, registro ${fmt(s.otrosGastos.registro)}, gestoría ${fmt(s.otrosGastos.gestoria)}, tasación ${fmt(s.otrosGastos.tasacion)})`,
    `Total préstamo pagado: ${fmt(s.totalPagado)}`,
    `Coste total estimado: ${fmt(s.costeTotalCompra)}`,
    `CCAA: ${s.ccaa} · ITP: ${isFinite(s.itp)?s.itp:'—'}%`
  ].join('\n');
}

async function copyMortgageDetails(){
  const text = getSummaryText();
  const originalText = copyMortgageBtn.textContent;
  const markCopied = () => {
    copyMortgageBtn.textContent = '✓ Copiado';
    copyMortgageBtn.classList.add('copied');
    setTimeout(()=>{
      copyMortgageBtn.textContent = originalText;
      copyMortgageBtn.classList.remove('copied');
    }, 1400);
  };
  try{
    await navigator.clipboard.writeText(text);
    markCopied();
  }catch(error){
    window.prompt('Copia los detalles de la hipoteca:', text);
    markCopied();
  }
}

function exportMortgagePdf(){
  const s = lastMortgageSummary;
  if(!s) return;
  const originalPdfText = exportPdfBtn.textContent;
  exportPdfBtn.classList.add('exporting');
  exportPdfBtn.textContent = '⇩ Generando PDF';
  window.setTimeout(() => {
    exportPdfBtn.classList.remove('exporting');
    exportPdfBtn.textContent = originalPdfText;
  }, 1200);
  const win = window.open('', '_blank');
  if(!win) return;
  win.document.write(`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Resumen hipoteca</title><style>body{font-family:Arial,sans-serif;padding:32px;color:#111827}h1{margin-top:0}.row{display:flex;justify-content:space-between;border-bottom:1px solid #e5e7eb;padding:10px 0}strong{font-weight:800}</style></head><body><h1>Resumen hipoteca</h1>${getSummaryText().split('\n').slice(1).map(line=>{const [label,...rest]=line.split(': ');return `<div class="row"><span>${label}</span><strong>${rest.join(': ')}</strong></div>`}).join('')}<script>window.print();<\/script></body></html>`);
  win.document.close();
}

function resetMortgage(){
  precioEl.value = DEFAULTS.precio;
  ltvEl.value = DEFAULTS.ltv;
  anosEl.value = DEFAULTS.anos;
  tinEl.value = DEFAULTS.tin;
  seguroHogarEl.value = DEFAULTS.seguroHogar;
  seguroVidaEl.value = DEFAULTS.seguroVida;
  syncPrincipal();
  calcular();
}

themeSwitch?.addEventListener('click',()=> setTheme(document.body.classList.contains('light') ? 'dark' : 'light'));
copyMortgageBtn?.addEventListener('click',copyMortgageDetails);
exportPdfBtn?.addEventListener('click',exportMortgagePdf);
resetBtn?.addEventListener('click',resetMortgage);

// Cálculo inicial
initTheme();
syncPrincipal();
calcular();


