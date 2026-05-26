// DOT STAR AI Kitchen - Application Logic

'use strict';

// ============================================================
// STATE MANAGEMENT
// ============================================================
const state = {
  currentView: 'landing',
  wizard: {
    step: 1,
    length: 16, width: 12, height: 9,
    shape: 'L',
    features: [],
    style: null,
    budget: 50000,
    priority: 'Quality',
    keepAppliances: []
  },
  layouts: [],
  selectedLayout: null,
  bom: [],
  selectedProducts: {
    countertops: null, cabinets: null, appliances: null,
    flooring: null, lighting: null, backsplash: null, sink_faucet: null
  },
  selectedVendors: {},
  optimized: false,
  optimizationSavings: 0,
  activeBomCategory: 'countertops',
  totalCommission: 0,
  shareLink: ''
};

// ============================================================
// NAVIGATION & ROUTING
// ============================================================
const VIEWS = ['landing', 'wizard', 'loading', 'results', 'bom', 'optimizer', 'vendors', 'shopping'];
const STEP_VIEWS = ['landing', 'wizard', 'results', 'bom', 'optimizer', 'vendors', 'shopping'];
const STEP_LABELS = ['Design', 'Style', 'Results', 'Materials', 'Optimize', 'Vendors', 'Shop'];

function navigate(viewId) {
  const prev = state.currentView;
  state.currentView = viewId;

  VIEWS.forEach(v => {
    const el = document.getElementById(`view-${v}`);
    if (el) {
      if (v === viewId) {
        el.classList.add('active');
        el.classList.remove('hidden');
      } else {
        el.classList.remove('active');
        el.classList.add('hidden');
      }
    }
  });

  updateNavbar(viewId);
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // View-specific init
  const inits = {
    results: initResults,
    bom: initBOM,
    optimizer: initOptimizer,
    vendors: initVendors,
    shopping: initShopping
  };
  if (inits[viewId]) inits[viewId]();
}

function updateNavbar(viewId) {
  const stepIndex = STEP_VIEWS.indexOf(viewId);
  const progress = stepIndex < 0 ? 0 : Math.round((stepIndex / (STEP_VIEWS.length - 1)) * 100);

  const bar = document.getElementById('navbar-progress');
  if (bar) bar.style.width = progress + '%';

  document.querySelectorAll('.step-item').forEach((el, i) => {
    el.classList.remove('active', 'completed');
    if (i === stepIndex) el.classList.add('active');
    else if (i < stepIndex) el.classList.add('completed');
  });

  const logo = document.getElementById('navbar-logo');
  if (logo) logo.style.display = viewId === 'landing' ? 'flex' : 'flex';
}

// ============================================================
// PARTICLE SYSTEM
// ============================================================
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  const particles = Array.from({ length: 55 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    r: Math.random() * 2.5 + 0.5,
    alpha: Math.random() * 0.4 + 0.1,
    pulse: Math.random() * Math.PI * 2
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = Date.now() * 0.001;

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.pulse += 0.02;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      const alpha = p.alpha * (0.6 + 0.4 * Math.sin(p.pulse));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200, 134, 10, ${alpha})`;
      ctx.fill();
    });

    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(46, 117, 182, ${0.12 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }
  draw();
}

// ============================================================
// LANDING PAGE
// ============================================================
function initLanding() {
  // Animated stat counters
  const counters = [
    { id: 'stat-market', target: 450, suffix: 'B+', prefix: '$' },
    { id: 'stat-competitors', target: 0, suffix: ' Competitors', prefix: '' },
    { id: 'stat-growth', target: 37, suffix: 'x', prefix: '' }
  ];

  counters.forEach(({ id, target, suffix, prefix }) => {
    const el = document.getElementById(id);
    if (!el) return;
    let current = 0;
    const duration = 1800;
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      current = Math.round(target * eased);
      el.textContent = prefix + current + suffix;
      if (progress < 1) requestAnimationFrame(animate);
    };
    setTimeout(() => animate(), 400);
  });

  // Render competitor matrix
  renderCompetitorMatrix();
}

function renderCompetitorMatrix() {
  const tbody = document.getElementById('competitor-tbody');
  if (!tbody || typeof COMPETITOR_DATA === 'undefined') return;

  tbody.innerHTML = COMPETITOR_DATA.map(row => `
    <tr>
      <td>${row.feature}</td>
      <td class="dotstar-col">${row.dotstar ? '<span class="check-yes">✓</span>' : '<span class="check-no">✕</span>'}</td>
      <td>${row.houzz ? '<span class="check-yes">✓</span>' : '<span class="check-no">✕</span>'}</td>
      <td>${row.ikea ? '<span class="check-yes">✓</span>' : '<span class="check-no">✕</span>'}</td>
      <td>${row.planner5d ? '<span class="check-yes">✓</span>' : '<span class="check-no">✕</span>'}</td>
    </tr>
  `).join('');
}

// ============================================================
// WIZARD
// ============================================================
function initWizard() {
  setWizardStep(1);
  renderStyleGrid();
  updateBudgetDisplay();
  bindWizardEvents();
}

function setWizardStep(step) {
  state.wizard.step = step;

  document.querySelectorAll('.wizard-step-panel').forEach(panel => {
    panel.classList.remove('active');
  });
  const active = document.getElementById(`wiz-step-${step}`);
  if (active) active.classList.add('active');

  document.querySelectorAll('.wiz-step').forEach((el, i) => {
    el.classList.remove('active', 'done');
    if (i + 1 === step) el.classList.add('active');
    else if (i + 1 < step) el.classList.add('done');
  });

  document.querySelectorAll('.wiz-connector').forEach((el, i) => {
    el.classList.toggle('done', i + 1 < step);
  });

  const prevBtn = document.getElementById('wiz-prev');
  const nextBtn = document.getElementById('wiz-next');
  if (prevBtn) prevBtn.style.display = step > 1 ? 'inline-flex' : 'none';
  if (nextBtn) {
    nextBtn.querySelector('.btn-text').textContent = step === 3 ? 'Generate AI Design' : 'Continue';
  }
}

function renderStyleGrid() {
  const grid = document.getElementById('style-grid');
  if (!grid || typeof KITCHEN_STYLES === 'undefined') return;

  grid.innerHTML = KITCHEN_STYLES.map(style => `
    <div class="style-card ${state.wizard.style === style.id ? 'selected' : ''}"
         data-style="${style.id}" onclick="selectStyle('${style.id}')">
      <div class="style-card-bg" style="background: ${style.gradient}"></div>
      <div class="style-card-content">
        <div class="style-card-emoji">${style.emoji}</div>
        <div class="style-card-name">${style.name}</div>
      </div>
      <div class="style-checkmark">✓</div>
    </div>
  `).join('');
}

function selectStyle(styleId) {
  state.wizard.style = styleId;
  document.querySelectorAll('.style-card').forEach(card => {
    card.classList.toggle('selected', card.dataset.style === styleId);
  });
  showToast(`Style selected: ${styleId.charAt(0).toUpperCase() + styleId.slice(1)}`, 'success');
}

function updateBudgetDisplay() {
  const display = document.getElementById('budget-display');
  const input = document.getElementById('budget-slider');
  if (display) display.textContent = formatCurrency(state.wizard.budget);
  if (input) input.value = state.wizard.budget;
}

let _wizardBound = false;
function bindWizardEvents() {
  if (_wizardBound) return;
  _wizardBound = true;

  // Room shape radio cards
  document.querySelectorAll('[data-shape]').forEach(card => {
    card.addEventListener('click', () => {
      state.wizard.shape = card.dataset.shape;
      document.querySelectorAll('[data-shape]').forEach(c => c.classList.toggle('selected', c === card));
    });
  });

  // Special features checkboxes
  document.querySelectorAll('[data-feature]').forEach(item => {
    item.addEventListener('click', () => {
      const feat = item.dataset.feature;
      item.classList.toggle('checked');
      const mark = item.querySelector('.checkbox-mark');
      if (item.classList.contains('checked')) {
        if (!state.wizard.features.includes(feat)) state.wizard.features.push(feat);
        if (mark) mark.textContent = '✓';
      } else {
        state.wizard.features = state.wizard.features.filter(f => f !== feat);
        if (mark) mark.textContent = '';
      }
    });
  });

  // Priority buttons
  document.querySelectorAll('.priority-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.wizard.priority = btn.dataset.priority;
      document.querySelectorAll('.priority-btn').forEach(b => b.classList.toggle('selected', b === btn));
    });
  });

  // Keep appliances
  document.querySelectorAll('[data-appliance]').forEach(item => {
    item.addEventListener('click', () => {
      const app = item.dataset.appliance;
      item.classList.toggle('checked');
      const mark = item.querySelector('.checkbox-mark');
      if (item.classList.contains('checked')) {
        if (!state.wizard.keepAppliances.includes(app)) state.wizard.keepAppliances.push(app);
        if (mark) mark.textContent = '✓';
      } else {
        state.wizard.keepAppliances = state.wizard.keepAppliances.filter(a => a !== app);
        if (mark) mark.textContent = '';
      }
    });
  });
}

function wizardNext() {
  const step = state.wizard.step;

  if (step === 1) {
    const length = parseFloat(document.getElementById('room-length')?.value || 16);
    const width = parseFloat(document.getElementById('room-width')?.value || 12);
    const height = parseFloat(document.getElementById('room-height')?.value || 9);
    if (length < 6 || width < 6) { showToast('Room must be at least 6 ft in each direction', 'error'); return; }
    state.wizard.length = length;
    state.wizard.width = width;
    state.wizard.height = height;
    setWizardStep(2);
  } else if (step === 2) {
    if (!state.wizard.style) { showToast('Please select a kitchen style', 'warning'); return; }
    setWizardStep(3);
  } else if (step === 3) {
    startGeneration();
  }
}

function wizardPrev() {
  if (state.wizard.step > 1) setWizardStep(state.wizard.step - 1);
  else navigate('landing');
}

// ============================================================
// AI GENERATION LOADING
// ============================================================
function startGeneration() {
  navigate('loading');

  const steps = [
    { text: 'Analyzing room dimensions...', delay: 0 },
    { text: 'Generating 3 optimal layouts...', delay: 1800 },
    { text: 'Calculating materials & quantities...', delay: 3400 },
    { text: 'Optimizing for your budget...', delay: 5000 },
    { text: 'Finalizing AI recommendations...', delay: 6400 }
  ];

  const stepEls = document.querySelectorAll('.loading-step');
  stepEls.forEach(el => { el.classList.remove('active', 'done'); });

  steps.forEach(({ text, delay }, i) => {
    setTimeout(() => {
      stepEls.forEach(el => el.classList.remove('active'));
      if (stepEls[i]) {
        if (i > 0 && stepEls[i - 1]) stepEls[i - 1].classList.add('done');
        stepEls[i].classList.add('active');
        stepEls[i].querySelector('span').textContent = text;
      }
    }, delay);
  });

  setTimeout(() => {
    generateLayouts();
    navigate('results');
  }, 8000);
}

// ============================================================
// LAYOUT GENERATION
// ============================================================
function generateLayouts() {
  const { length, width, budget } = state.wizard;
  const sqFt = length * width;

  state.layouts = [
    {
      id: 'L', name: 'L-Shape Layout',
      description: 'Efficient corner design maximizing workspace flow',
      ergonomicScore: 8.5,
      estimatedCost: Math.round(sqFt * 210 * 1.0),
      countertopSqFt: Math.round(sqFt * 0.28),
      cabinetLinFt: Math.round(length * 1.6),
      workTriangle: 'Excellent',
      capacity: 'Medium'
    },
    {
      id: 'U', name: 'U-Shape Layout',
      description: 'Maximum storage with three-wall counter configuration',
      ergonomicScore: 9.2,
      estimatedCost: Math.round(sqFt * 210 * 1.3),
      countertopSqFt: Math.round(sqFt * 0.42),
      cabinetLinFt: Math.round(length * 2.2),
      workTriangle: 'Perfect',
      capacity: 'High'
    },
    {
      id: 'G', name: 'Galley Layout',
      description: 'Two parallel counters for streamlined cooking workflow',
      ergonomicScore: 7.8,
      estimatedCost: Math.round(sqFt * 210 * 0.85),
      countertopSqFt: Math.round(sqFt * 0.22),
      cabinetLinFt: Math.round(length * 1.3),
      workTriangle: 'Good',
      capacity: 'Low'
    }
  ];

  // Set default selection
  if (!state.selectedLayout) state.selectedLayout = state.layouts[0];
}

// ============================================================
// RESULTS VIEW
// ============================================================
function initResults() {
  if (!state.layouts.length) generateLayouts();
  renderLayoutCards();
}

function renderLayoutCards() {
  const container = document.getElementById('results-grid');
  if (!container) return;

  container.innerHTML = state.layouts.map(layout => `
    <div class="layout-result-card ${state.selectedLayout?.id === layout.id ? 'selected' : ''}"
         onclick="selectLayout('${layout.id}')" data-layout="${layout.id}">
      <div class="selected-badge">✓ Selected</div>
      <div class="floor-plan-container" id="fp-${layout.id}"></div>
      <div class="layout-card-body">
        <div class="layout-badges">
          <span class="badge badge-accent">${layout.id === 'L' ? 'L-Shape' : layout.id === 'U' ? 'U-Shape' : 'Galley'}</span>
          <span class="badge badge-${layout.ergonomicScore >= 9 ? 'success' : layout.ergonomicScore >= 8 ? 'primary' : 'muted'}">
            Score: ${layout.ergonomicScore}
          </span>
        </div>
        <div class="layout-name">${layout.name}</div>
        <div class="layout-desc">${layout.description}</div>
        <div class="layout-metrics">
          <div class="metric-item">
            <div class="metric-value">${formatCurrency(layout.estimatedCost)}</div>
            <div class="metric-label">Est. Cost</div>
          </div>
          <div class="metric-item">
            <div class="metric-value">${layout.ergonomicScore}/10</div>
            <div class="metric-label">Ergonomics</div>
            <div class="score-bar">
              <div class="score-fill" style="width: ${layout.ergonomicScore * 10}%"></div>
            </div>
          </div>
          <div class="metric-item">
            <div class="metric-value">${layout.countertopSqFt} ft²</div>
            <div class="metric-label">Countertop</div>
          </div>
          <div class="metric-item">
            <div class="metric-value">${layout.workTriangle}</div>
            <div class="metric-label">Work Triangle</div>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Render floor plans after DOM update
  requestAnimationFrame(() => {
    state.layouts.forEach(layout => {
      const container = document.getElementById(`fp-${layout.id}`);
      if (container && typeof KitchenRenderer !== 'undefined') {
        KitchenRenderer.renderToContainer(container, layout.id, {
          length: state.wizard.length,
          width: state.wizard.width
        }, state.wizard.style);
      }
    });
  });
}

function selectLayout(layoutId) {
  state.selectedLayout = state.layouts.find(l => l.id === layoutId);
  document.querySelectorAll('.layout-result-card').forEach(card => {
    card.classList.toggle('selected', card.dataset.layout === layoutId);
  });
  showToast(`${state.selectedLayout.name} selected`, 'success');
}

function proceedWithLayout() {
  if (!state.selectedLayout) {
    showToast('Please select a layout first', 'warning');
    return;
  }
  initDefaultBOM();
  navigate('bom');
}

// ============================================================
// BOM - BILL OF MATERIALS
// ============================================================
function initDefaultBOM() {
  const { length, width } = state.wizard;
  const sqFt = length * width;
  const layout = state.selectedLayout || state.layouts[0];

  const quantities = {
    countertops: layout.countertopSqFt || Math.round(sqFt * 0.28),
    cabinets: layout.cabinetLinFt || Math.round(length * 1.6),
    appliances: 1,
    flooring: Math.round(sqFt * 0.95),
    lighting: 1,
    backsplash: Math.round(layout.countertopSqFt * 0.6) || 28,
    sink_faucet: 1
  };

  // Set default products (first option in each category)
  Object.keys(PRODUCTS).forEach(cat => {
    if (!state.selectedProducts[cat] && PRODUCTS[cat].length > 0) {
      state.selectedProducts[cat] = PRODUCTS[cat][0];
    }
  });

  rebuildBOM(quantities);
}

function rebuildBOM(quantities) {
  const { length, width } = state.wizard;
  const sqFt = length * width;

  const defaultQtys = {
    countertops: state.selectedLayout?.countertopSqFt || Math.round(sqFt * 0.28),
    cabinets: state.selectedLayout?.cabinetLinFt || Math.round(length * 1.6),
    appliances: 1,
    flooring: Math.round(sqFt * 0.95),
    lighting: 1,
    backsplash: 28,
    sink_faucet: 1
  };

  const qtys = quantities || defaultQtys;

  state.bom = Object.keys(state.selectedProducts)
    .filter(cat => state.selectedProducts[cat])
    .map(cat => {
      const product = state.selectedProducts[cat];
      const qty = qtys[cat] || 1;
      return {
        id: product.id,
        name: product.name,
        category: cat,
        categoryLabel: formatCategoryLabel(cat),
        qty,
        unitPrice: product.price,
        total: Math.round(product.price * qty),
        vendor: product.vendor,
        vendorName: getVendorName(product.vendor),
        commissionRate: product.commissionRate,
        sku: product.sku,
        product
      };
    });
}

function formatCategoryLabel(cat) {
  const labels = {
    countertops: 'Countertops', cabinets: 'Cabinets', appliances: 'Appliances',
    flooring: 'Flooring', lighting: 'Lighting', backsplash: 'Backsplash',
    sink_faucet: 'Sink & Faucet'
  };
  return labels[cat] || cat;
}

function getVendorName(vendorId) {
  if (typeof VENDORS === 'undefined') return vendorId;
  const v = VENDORS.find(v => v.id === vendorId);
  return v ? v.name : vendorId;
}

function getVendorData(vendorId) {
  if (typeof VENDORS === 'undefined') return null;
  return VENDORS.find(v => v.id === vendorId);
}

function initBOM() {
  if (!state.bom.length) initDefaultBOM();
  renderBOMCategories();
  renderBOMTable();
  renderBudgetBar();
}

function renderBOMCategories() {
  const tabs = document.getElementById('cat-tabs');
  if (!tabs) return;

  const categories = Object.keys(PRODUCTS);
  tabs.innerHTML = categories.map(cat => `
    <button class="cat-tab ${cat === state.activeBomCategory ? 'active' : ''}"
            onclick="switchBOMCategory('${cat}')">
      ${formatCategoryLabel(cat)}
    </button>
  `).join('');

  renderProductOptions(state.activeBomCategory);
}

function switchBOMCategory(cat) {
  state.activeBomCategory = cat;
  document.querySelectorAll('.cat-tab').forEach(tab => {
    tab.classList.toggle('active', tab.textContent.trim() === formatCategoryLabel(cat));
  });
  renderProductOptions(cat);
}

function renderProductOptions(cat) {
  const panel = document.getElementById('products-panel');
  if (!panel || !PRODUCTS[cat]) return;

  panel.innerHTML = PRODUCTS[cat].map(product => {
    const vendor = getVendorData(product.vendor);
    const isSelected = state.selectedProducts[cat]?.id === product.id;
    return `
      <div class="product-option ${isSelected ? 'selected' : ''}"
           onclick="selectProduct('${cat}', '${product.id}')">
        <div class="product-texture ${product.textureClass}"></div>
        <div class="product-info">
          <div class="product-name">${product.name}</div>
          <div class="product-meta">⭐ ${product.rating} · ${product.deliveryDays}d delivery</div>
          ${vendor ? `<div class="product-vendor-badge" style="background:${vendor.color}20;color:${vendor.color};border:1px solid ${vendor.color}40">${vendor.name}</div>` : ''}
        </div>
        <div class="product-price">
          ${formatCurrency(product.price)}<span style="font-size:10px;color:var(--text-muted)">/${product.unit}</span>
        </div>
      </div>
    `;
  }).join('');
}

function selectProduct(cat, productId) {
  const product = PRODUCTS[cat].find(p => p.id === productId);
  if (!product) return;

  state.selectedProducts[cat] = product;
  renderProductOptions(cat);
  rebuildBOM();
  renderBOMTable();
  renderBudgetBar();
  showToast(`${product.name} selected`, 'success');
}

function renderBOMTable() {
  const tbody = document.getElementById('bom-tbody');
  const totalEl = document.getElementById('bom-total');
  if (!tbody) return;

  const total = getBOMTotal();

  tbody.innerHTML = state.bom.map(item => `
    <tr data-item-id="${item.id}">
      <td><span style="font-weight:600;color:var(--text-primary)">${item.name}</span></td>
      <td><span class="badge badge-muted">${item.categoryLabel}</span></td>
      <td>
        <input type="number" class="qty-input" value="${item.qty}" min="1"
               onchange="updateBOMQty('${item.category}', this.value)">
      </td>
      <td>${formatCurrency(item.unitPrice)}</td>
      <td style="font-weight:700;color:var(--text-primary)">${formatCurrency(item.total)}</td>
      <td>${renderVendorBadge(item.vendor, item.vendorName)}</td>
      <td>
        <button class="btn btn-sm btn-ghost" onclick="switchBOMCategory('${item.category}');navigate('bom')">Change</button>
      </td>
    </tr>
  `).join('');

  if (totalEl) totalEl.textContent = formatCurrency(total);
}

function renderVendorBadge(vendorId, vendorName) {
  const v = getVendorData(vendorId);
  if (!v) return vendorName;
  return `<span class="product-vendor-badge" style="background:${v.color}20;color:${v.color};border:1px solid ${v.color}40">${v.badge}</span>`;
}

function updateBOMQty(cat, newQty) {
  const qty = Math.max(1, parseInt(newQty) || 1);
  const item = state.bom.find(b => b.category === cat);
  if (item) {
    item.qty = qty;
    item.total = Math.round(item.unitPrice * qty);
  }
  renderBOMTable();
  renderBudgetBar();
}

function getBOMTotal() {
  return state.bom.reduce((sum, item) => sum + item.total, 0);
}

function renderBudgetBar() {
  const total = getBOMTotal();
  const budget = state.wizard.budget;
  const pct = Math.min((total / budget) * 100, 120);

  const bar = document.getElementById('budget-bar-fill');
  const spent = document.getElementById('budget-spent');
  const remaining = document.getElementById('budget-remaining');
  const pctEl = document.getElementById('budget-pct');
  const limitLabel = document.getElementById('budget-limit-label');
  const maxLabel = document.getElementById('budget-max-label');

  if (bar) {
    bar.style.width = Math.min(pct, 100) + '%';
    bar.className = 'budget-bar-fill ' + (pct > 100 ? 'danger' : pct > 80 ? 'warning' : 'safe');
  }
  if (spent) spent.textContent = formatCurrency(total);
  if (remaining) {
    const rem = budget - total;
    remaining.textContent = rem < 0 ? `-${formatCurrency(Math.abs(rem))}` : formatCurrency(rem);
    remaining.style.color = rem < 0 ? 'var(--danger)' : 'var(--success)';
  }
  if (pctEl) pctEl.textContent = Math.round(pct) + '%';
  if (limitLabel) limitLabel.textContent = formatCurrency(budget);
  if (maxLabel) maxLabel.textContent = formatCurrency(Math.round(budget * 1.2));
}

function exportBOMPDF() {
  showToast('Opening print dialog...', 'info');
  setTimeout(() => window.print(), 300);
}

// ============================================================
// BUDGET OPTIMIZER
// ============================================================
function initOptimizer() {
  renderAgentCircle();
}

function renderAgentCircle() {
  const svg = document.getElementById('agent-svg');
  if (!svg) return;

  const cx = 150, cy = 150, r = 110;
  const nodes = [
    { label: 'PERCEIVE', angle: -90, color: '#2E75B6' },
    { label: 'PLAN', angle: -18, color: '#C8860A' },
    { label: 'ACT', angle: 54, color: '#10B981' },
    { label: 'EVALUATE', angle: 126, color: '#F59E0B' },
    { label: 'DECIDE', angle: 198, color: '#8B5CF6' }
  ];

  let svgContent = `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(46,117,182,0.2)" stroke-width="1" stroke-dasharray="8,6"/>
    <circle cx="${cx}" cy="${cy}" r="${r - 30}" fill="none" stroke="rgba(200,134,10,0.1)" stroke-width="1"/>
  `;

  // Connecting arcs
  nodes.forEach((node, i) => {
    const next = nodes[(i + 1) % nodes.length];
    const a1 = (node.angle * Math.PI) / 180;
    const a2 = (next.angle * Math.PI) / 180;
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    svgContent += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${node.color}" stroke-width="1.5" stroke-opacity="0.4" stroke-dasharray="4,4"/>`;
  });

  // Node circles
  nodes.forEach(node => {
    const a = (node.angle * Math.PI) / 180;
    const nx = cx + r * Math.cos(a), ny = cy + r * Math.sin(a);
    const lx = cx + (r + 28) * Math.cos(a), ly = cy + (r + 28) * Math.sin(a);
    svgContent += `
      <circle cx="${nx}" cy="${ny}" r="18" fill="${node.color}22" stroke="${node.color}" stroke-width="2"/>
      <text x="${lx}" y="${ly + 4}" text-anchor="middle" fill="${node.color}" font-size="9" font-weight="700" font-family="Inter,sans-serif" class="agent-node-label">${node.label}</text>
    `;
  });

  // Center
  svgContent += `<circle cx="${cx}" cy="${cy}" r="28" fill="rgba(27,58,107,0.6)" stroke="rgba(200,134,10,0.4)" stroke-width="2"/>`;

  svg.innerHTML = svgContent;
}

function runAgentOptimization() {
  const logPanel = document.getElementById('agent-log');
  if (!logPanel) return;

  logPanel.innerHTML = '';
  state.optimized = false;

  const total = getBOMTotal();
  const budget = state.wizard.budget;
  const overBudget = total > budget;
  const overage = total - budget;

  const logs = [
    { text: `🔍 Scanning ${state.bom.length} BOM line items...`, type: 'info', delay: 300 },
    { text: `📊 Total cost: ${formatCurrency(total)} | Budget: ${formatCurrency(budget)}`, type: overBudget ? 'danger' : 'success', delay: 1000 },
    { text: overBudget ? `⚠️  Over budget by ${formatCurrency(overage)} (${Math.round((overage / budget) * 100)}%)` : `✅ Within budget! ${formatCurrency(budget - total)} remaining`, type: overBudget ? 'danger' : 'success', delay: 1700 },
    { text: `🧠 PERCEIVE: Mapping cost distribution across categories...`, type: 'info', delay: 2400 },
    { text: `🎯 Top spend: Appliances (${formatCurrency(getTopCategory())})`, type: 'accent', delay: 3100 },
    { text: `🔄 PLAN: Identifying substitution opportunities...`, type: 'info', delay: 3800 },
    { text: `💡 ACT: Checking 47 alternative products from 8 vendors...`, type: 'info', delay: 4500 },
    { text: `✅ Found: Quartz countertop → saves ${formatCurrency(2100)} | quality ≥ 8.5`, type: 'success', delay: 5200 },
    { text: `✅ Found: LVP flooring swap → saves ${formatCurrency(1800)} | quality: 8.0`, type: 'success', delay: 5900 },
    { text: `✅ Found: Amazon lighting → saves ${formatCurrency(340)} | same specs`, type: 'success', delay: 6400 },
    { text: `📈 EVALUATE: Scoring 12 optimization scenarios...`, type: 'info', delay: 7100 },
    { text: `🏆 DECIDE: Best plan saves ${formatCurrency(4240)} with quality score 8.6/10`, type: 'accent', delay: 7800 },
    { text: `✨ Optimization complete. Ready to apply changes.`, type: 'success', delay: 8500 }
  ];

  logs.forEach(({ text, type, delay }) => {
    setTimeout(() => {
      const line = document.createElement('div');
      line.className = `log-line ${type}`;
      line.textContent = text;
      logPanel.appendChild(line);
      requestAnimationFrame(() => line.classList.add('visible'));
      logPanel.scrollTop = logPanel.scrollHeight;
    }, delay);
  });

  setTimeout(() => {
    state.optimized = true;
    state.optimizationSavings = 4240;
    updateSavingsCard(4240);

    const applyBtn = document.getElementById('apply-optimizations-btn');
    if (applyBtn) applyBtn.disabled = false;

    const optSavings = document.getElementById('opt-savings-display');
    const optQuality = document.getElementById('opt-quality-display');
    if (optSavings) optSavings.textContent = '$4,240';
    if (optQuality) optQuality.textContent = '8.6 / 10';
  }, 9000);
}

function getTopCategory() {
  if (!state.bom.length) return 0;
  return Math.max(...state.bom.map(i => i.total));
}

function updateSavingsCard(savings) {
  const el = document.getElementById('savings-amount');
  if (!el) return;

  let current = 0;
  const target = savings;
  const dur = 1500;
  const start = Date.now();
  const animate = () => {
    const p = Math.min((Date.now() - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    current = Math.round(target * eased);
    el.textContent = formatCurrency(current);
    if (p < 1) requestAnimationFrame(animate);
  };
  animate();

  const card = document.getElementById('savings-card');
  if (card) card.style.display = 'block';
}

function applyOptimizations() {
  if (!state.optimized) { showToast('Run optimization first', 'warning'); return; }

  // Apply sample optimizations
  if (PRODUCTS.countertops[2]) state.selectedProducts.countertops = PRODUCTS.countertops[2]; // Quartz
  if (PRODUCTS.flooring[2]) state.selectedProducts.flooring = PRODUCTS.flooring[2]; // LVP
  if (PRODUCTS.lighting[1]) state.selectedProducts.lighting = PRODUCTS.lighting[1]; // Recessed LED

  rebuildBOM();
  showToast('Optimizations applied! Savings: ' + formatCurrency(state.optimizationSavings), 'success');
  navigate('vendors');
}

// ============================================================
// VENDOR COMPARISON
// ============================================================
function initVendors() {
  renderVendorLegend();
  renderVendorTables();
}

function renderVendorLegend() {
  const legendEl = document.getElementById('vendor-legend');
  if (!legendEl || typeof VENDORS === 'undefined') return;
  legendEl.innerHTML = VENDORS.map(v => `
    <div style="display:flex;align-items:center;gap:6px;background:rgba(27,58,107,0.2);border:1px solid var(--border);border-radius:100px;padding:4px 12px;">
      <span style="width:8px;height:8px;border-radius:50%;background:${v.color};display:inline-block"></span>
      <span style="font-size:12px;font-weight:600;color:var(--text-secondary)">${v.name}</span>
    </div>
  `).join('');
}

function renderVendorTables() {
  const container = document.getElementById('vendor-tables');
  if (!container || !state.bom.length) return;

  const topItems = state.bom.slice(0, 5);

  container.innerHTML = topItems.map(item => {
    const competingVendors = getCompetingVendors(item);
    return `
      <div class="vendor-section">
        <div class="vendor-section-title">
          <span class="badge badge-accent">${item.categoryLabel}</span>
          ${item.name}
        </div>
        <div class="vendor-table-wrapper">
          <table class="vendor-table">
            <thead>
              <tr>
                <th>Vendor</th>
                <th>Product</th>
                <th>Price / ${item.product.unit}</th>
                <th>Delivery</th>
                <th>Rating</th>
                <th>Commission</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${competingVendors.map((v, i) => `
                <tr class="${i === 0 ? 'best-value' : ''}">
                  <td>
                    ${renderVendorLogoBadge(v.vendorId)}
                    <span style="margin-left:8px;font-size:12px;color:var(--text-secondary)">${v.vendorName}</span>
                  </td>
                  <td style="font-weight:600;color:var(--text-primary);font-size:12px">${v.productName}</td>
                  <td style="font-weight:700;color:var(--accent)">${formatCurrency(v.price)}</td>
                  <td>${v.deliveryDays}d</td>
                  <td class="stars">${getStars(v.rating)}</td>
                  <td><span class="commission-pill">${(v.commissionRate * 100).toFixed(0)}%</span></td>
                  <td>
                    ${i === 0 ? '<span class="best-badge">Best Value</span> ' : ''}
                    <button class="btn btn-sm btn-secondary" onclick="selectVendorForItem('${item.category}', '${v.vendorId}', '${v.productId}')">Select</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }).join('');
}

function renderVendorLogoBadge(vendorId) {
  const v = getVendorData(vendorId);
  if (!v) return `<span class="vendor-logo-badge">${vendorId.toUpperCase().slice(0,2)}</span>`;
  return `<span class="vendor-logo-badge" style="background:${v.color}22;color:${v.color};border:1px solid ${v.color}44">${v.badge}</span>`;
}

function getCompetingVendors(item) {
  const allProducts = PRODUCTS[item.category] || [];
  const vendors = allProducts.map(p => ({
    productId: p.id,
    productName: p.name,
    vendorId: p.vendor,
    vendorName: getVendorName(p.vendor),
    price: p.price,
    deliveryDays: p.deliveryDays,
    rating: p.rating,
    commissionRate: p.commissionRate
  }));
  return vendors.sort((a, b) => a.price - b.price);
}

function selectVendorForItem(cat, vendorId, productId) {
  const product = PRODUCTS[cat]?.find(p => p.id === productId);
  if (!product) return;
  state.selectedProducts[cat] = product;
  state.selectedVendors[cat] = vendorId;
  rebuildBOM();
  renderVendorTables();
  showToast(`Updated ${formatCategoryLabel(cat)} to ${getVendorName(vendorId)}`, 'success');
}

function getStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  return '★'.repeat(full) + (half ? '☆' : '') + '☆'.repeat(5 - full - half);
}

// ============================================================
// SHOPPING PLAN
// ============================================================
function initShopping() {
  if (!state.bom.length) initDefaultBOM();
  renderShoppingSummary();
  renderShoppingTable();
  renderCommissionTracker();
  renderBudgetDonut();
  generateShareLink();
}

function renderShoppingSummary() {
  const total = getBOMTotal();
  const vendors = new Set(state.bom.map(i => i.vendor)).size;
  const items = state.bom.length;
  const maxDelivery = Math.max(...state.bom.map(i => i.product?.deliveryDays || 14));

  const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setEl('summary-total', formatCurrency(total));
  setEl('summary-vendors', vendors);
  setEl('summary-items', items);
  setEl('summary-delivery', `${maxDelivery}d`);
}

function renderShoppingTable() {
  const tbody = document.getElementById('shopping-tbody');
  if (!tbody) return;

  tbody.innerHTML = state.bom.map(item => `
    <tr>
      <td>
        <div style="font-weight:600;color:var(--text-primary);font-size:13px">${item.name}</div>
        <div style="font-size:11px;color:var(--text-muted)">${item.sku || item.product?.sku || ''}</div>
      </td>
      <td><span class="badge badge-muted">${item.categoryLabel}</span></td>
      <td style="font-weight:600">${item.qty} ${item.product?.unit || ''}</td>
      <td>${formatCurrency(item.unitPrice)}</td>
      <td style="font-weight:700;color:var(--accent)">${formatCurrency(item.total)}</td>
      <td>${renderVendorBadge(item.vendor, item.vendorName)}</td>
      <td>${item.product?.deliveryDays || 14}d</td>
      <td>
        <button class="buy-btn" onclick="handleBuyNow('${item.id}', '${item.name}')">Buy Now →</button>
      </td>
    </tr>
  `).join('');

  const total = getBOMTotal();
  const totalEl = document.getElementById('shopping-total');
  if (totalEl) totalEl.textContent = formatCurrency(total);
}

function handleBuyNow(itemId, itemName) {
  showToast(`Opening affiliate link for ${itemName}...`, 'success');
  // In production, this would open an affiliate-tracked link
}

function renderCommissionTracker() {
  const ul = document.getElementById('commission-list');
  const totalEl = document.getElementById('commission-total');
  if (!ul) return;

  let total = 0;
  const items = state.bom.map(item => {
    const commission = Math.round(item.total * item.commissionRate);
    total += commission;
    return { name: item.name.slice(0, 22) + (item.name.length > 22 ? '...' : ''), commission };
  });

  state.totalCommission = total;

  ul.innerHTML = items.map(item => `
    <li class="commission-item">
      <span>${item.name}</span>
      <span style="color:var(--success);font-weight:600">+${formatCurrency(item.commission)}</span>
    </li>
  `).join('');

  if (totalEl) totalEl.textContent = formatCurrency(total);
}

function renderBudgetDonut() {
  const canvas = document.getElementById('budget-donut-chart');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const total = getBOMTotal();
  const budget = state.wizard.budget;

  // Category breakdown
  const categories = state.bom.map(item => ({
    label: item.categoryLabel,
    value: item.total,
    pct: total > 0 ? item.total / total : 0
  }));

  const colors = ['#2E75B6', '#C8860A', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#06B6D4'];

  if (typeof Chart !== 'undefined') {
    if (window.donutChart) window.donutChart.destroy();
    window.donutChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: categories.map(c => c.label),
        datasets: [{
          data: categories.map(c => c.value),
          backgroundColor: colors.slice(0, categories.length),
          borderColor: 'rgba(10,14,26,0.8)',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        cutout: '65%',
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => ` ${ctx.label}: ${formatCurrency(ctx.raw)} (${Math.round((ctx.raw / total) * 100)}%)`
            }
          }
        }
      }
    });
  } else {
    // Fallback canvas pie
    drawSimpleDonut(ctx, canvas.width, canvas.height, categories, colors);
  }

  // Render legend
  const legend = document.getElementById('chart-legend');
  if (legend) {
    legend.innerHTML = categories.map((c, i) => `
      <li class="chart-legend-item">
        <span class="legend-dot" style="background:${colors[i % colors.length]}"></span>
        <span>${c.label}</span>
        <span style="margin-left:auto;color:var(--accent);font-weight:600">${formatCurrency(c.value)}</span>
      </li>
    `).join('');
  }
}

function drawSimpleDonut(ctx, w, h, data, colors) {
  const cx = w / 2, cy = h / 2, r = Math.min(cx, cy) - 10, inner = r * 0.62;
  const total = data.reduce((s, d) => s + d.value, 0);
  let startAngle = -Math.PI / 2;
  ctx.clearRect(0, 0, w, h);

  data.forEach((seg, i) => {
    const slice = (seg.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, startAngle, startAngle + slice);
    ctx.closePath();
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();
    startAngle += slice;
  });

  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#0A0E1A';
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#C8860A';
  ctx.font = 'bold 13px Inter,sans-serif';
  ctx.fillText(formatCurrency(total), cx, cy + 5);
}

function generateShareLink() {
  const encoded = btoa(JSON.stringify({
    style: state.wizard.style,
    layout: state.selectedLayout?.id,
    budget: state.wizard.budget,
    timestamp: Date.now()
  })).slice(0, 32);
  state.shareLink = `https://dotstar.ai/kitchen/${encoded}`;

  const input = document.getElementById('share-link-input');
  if (input) input.value = state.shareLink;
}

function copyShareLink() {
  const input = document.getElementById('share-link-input');
  if (!input) return;
  input.select();
  navigator.clipboard.writeText(input.value).then(() => {
    showToast('Share link copied to clipboard!', 'success');
  }).catch(() => {
    document.execCommand('copy');
    showToast('Link copied!', 'success');
  });
}

// ============================================================
// UTILITY FUNCTIONS
// ============================================================
function formatCurrency(amount) {
  if (typeof amount !== 'number') amount = Number(amount) || 0;
  if (amount >= 1000) {
    return '$' + amount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  }
  return '$' + amount.toFixed(0);
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span style="font-size:16px">${icons[type] || 'ℹ'}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideOutToast 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ============================================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================================
function initScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.section-fade').forEach(el => observer.observe(el));
}

// ============================================================
// INITIALIZATION
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // Init particles
  initParticles();

  // Navigate to landing
  navigate('landing');
  initLanding();

  // Scroll animations
  initScrollAnimations();

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 10);
  });

  // Navbar logo click
  const logo = document.getElementById('navbar-logo');
  if (logo) logo.addEventListener('click', () => navigate('landing'));

  // Budget slider
  const budgetSlider = document.getElementById('budget-slider');
  if (budgetSlider) {
    budgetSlider.addEventListener('input', (e) => {
      state.wizard.budget = parseInt(e.target.value);
      updateBudgetDisplay();
    });
  }

  // Wizard dimension inputs
  ['room-length', 'room-width', 'room-height'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('change', () => {
        state.wizard[id.replace('room-', '')] = parseFloat(el.value) || 12;
      });
    }
  });

  console.log('🏠 DOT STAR AI Kitchen initialized');
  console.log('📐 Navigate to http://localhost:3000 to use the application');
});
