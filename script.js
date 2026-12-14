/* ==========================================================================
   ORÉE — Interactive Storefront, Olfactory Ritual & Ambient Mist
   Pure Static JS (Zero Dependencies)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. CATALOG & BOTANICAL DATA
     ------------------------------------------------------------------------ */
  const FRAGRANCES = [
    {
      id: 'hinoki-brume',
      number: '01',
      name: 'Hinoki Brume',
      family: 'woody',
      familyLabel: 'Woody · Smoked Cypress',
      batch: 'BATCH NO. 014-H · 24% EXTRAIT',
      concentration: '24% Extrait',
      price50: 195,
      price100: 290,
      image: 'assets/images/scent-hinoki.jpg',
      summary: 'Wet Kiso cypress, mountain temple smoke, and crushed cedar leaf.',
      story:
        'Inspired by dawn inside a rain-soaked timber pavilion in Kyoto. Cold-distilled Kiso Hinoki bark meets green cypress needles and a quiet veil of smoked vetiver root.',
      pyramid: {
        top: { time: '0–15 MIN', notes: 'Crushed Cypress Needle, Yuzu Zest, Cold Dew' },
        heart: { time: '15 MIN–4 HR', notes: 'Kiso Hinoki Bark, Frankincense Smoke, Orris Concrete' },
        base: { time: '4–14 HR', notes: 'Haitian Vetiver, Damp Oakmoss, White Cedarwood' },
      },
      longevity: 88,
      longevityLabel: '10–12 Hours',
      sillage: 68,
      sillageLabel: 'Architectural Aura',
    },
    {
      id: 'figue-noire',
      number: '02',
      name: 'Figue Noire',
      family: 'resinous',
      familyLabel: 'Resinous · Dark Botanical',
      batch: 'BATCH NO. 014-F · 22% EXTRAIT',
      concentration: '22% Extrait',
      price50: 185,
      price100: 275,
      image: 'assets/images/scent-figue.jpg',
      summary: 'Split black Provence fig, bitter green sap, and sun-baked travertine.',
      story:
        'An unsweetened portrait of the entire fig tree at dusk — from the snapped green stem and milky sap to the dark skin of ripe fruit warmed over pale limestone and suede.',
      pyramid: {
        top: { time: '0–15 MIN', notes: 'Green Fig Leaf, Galbanum Sap, Crushed Blackcurrant Bud' },
        heart: { time: '15 MIN–4 HR', notes: 'Noire de Caromb Fig, Iris Pallida, Black Tea' },
        base: { time: '4–12 HR', notes: 'Warm Suede, Atlas Cedar, Roasted Tonka Husk' },
      },
      longevity: 82,
      longevityLabel: '9–11 Hours',
      sillage: 74,
      sillageLabel: 'Velvet Trail',
    },
    {
      id: 'ambre-fume',
      number: '03',
      name: 'Ambre Fumé',
      family: 'woody',
      familyLabel: 'Woody · Smoked Amber',
      batch: 'BATCH NO. 014-A · 28% EXTRAIT',
      concentration: '28% Extrait',
      price50: 220,
      price100: 325,
      image: 'assets/images/scent-ambre.jpg',
      summary: 'Molten labdanum resin, charred cedar embers, and dark saffron.',
      story:
        'Our highest concentration extrait. Golden Hojari frankincense and Andalusian labdanum are aged ninety days with charred birch and black cardamom for a luminous, nocturnal dry-down.',
      pyramid: {
        top: { time: '0–15 MIN', notes: 'Black Cardamom, Red Saffron Thread, Bitter Orange Peel' },
        heart: { time: '15 MIN–5 HR', notes: 'Hojari Frankincense, Labdanum Absolute, Smoked Cade' },
        base: { time: '5–16 HR', notes: 'Aged Benzoin, Charred Cedar, Dark Vanilla Pod' },
      },
      longevity: 96,
      longevityLabel: '14+ Hours',
      sillage: 92,
      sillageLabel: 'Nocturnal Sillage',
    },
    {
      id: 'sel-mineral',
      number: '04',
      name: 'Sel Minéral',
      family: 'mineral',
      familyLabel: 'Mineral · Coastal Citrus',
      batch: 'BATCH NO. 014-S · 22% EXTRAIT',
      concentration: '22% Extrait',
      price50: 180,
      price100: 265,
      image: 'assets/images/scent-sel.jpg',
      summary: 'Calabrian green bergamot, sea salt crust, wet basalt, and wild rosemary.',
      story:
        'A crystalline study of wind over dark volcanic stone. Cold-pressed green bergamot rind and coastal rosemary dissolve into saline ambrox and crisp mineral linen.',
      pyramid: {
        top: { time: '0–15 MIN', notes: 'Calabrian Green Bergamot, Sea Salt Mist, Crushed Juniper' },
        heart: { time: '15 MIN–4 HR', notes: 'Coastal Rosemary, Wet Basalt Accord, Angelica Root' },
        base: { time: '4–10 HR', notes: 'Driftwood, Mineral Musk, Botanical Ambrette Seed' },
      },
      longevity: 76,
      longevityLabel: '8–10 Hours',
      sillage: 60,
      sillageLabel: 'Crisp & Intimate',
    },
  ];

  const SPECIMENS = {
    hinoki: {
      origin: 'Kiso Valley, Nagano · 1,200m',
      harvest: 'Winter Fallen Timber',
      method: 'Low-Pressure Steam Distillation',
      notes:
        'Sourced exclusively from wind-felled cypress branches in protected Kiso forests. Yields a cool, balsamic wood oil with natural lemon-pine facets and zero synthetic camphor.',
    },
    fig: {
      origin: 'Caromb, Provence · France',
      harvest: 'Late August Dusk',
      method: 'CO₂ Supercritical Extraction',
      notes:
        'Captured both as crushed leaf and dark fruit skin. Supercritical CO₂ preserves the razor-sharp green sap note that gives Figue Noire its architectural dryness.',
    },
    frankincense: {
      origin: 'Dhofar Mountains · Oman',
      harvest: 'First-Tear Royal Hojari',
      method: 'Hydro-Distillation & Resinoid',
      notes:
        'Pale green-gold tears hand-sorted for clarity. Delivers a luminous, citrus-incense lift in the opening before settling into a deeply meditative smoky amber.',
    },
    bergamot: {
      origin: 'Reggio Calabria · Southern Italy',
      harvest: 'Early November Green Rind',
      method: 'Cold Sponge Expression',
      notes:
        'Pressed from unripe green fruit at the start of the season to maximize crisp bitterness and aromatic sparkle, avoiding the cloying sweetness of late-harvest oils.',
    },
  };

  /* ------------------------------------------------------------------------
     2. STATE MANAGEMENT (CART + RITUAL)
     ------------------------------------------------------------------------ */
  const CART_KEY = 'oree_parfums_bag_v1';
  let cart = loadCart();
  let currentFilter = 'all';
  const ritualAnswers = { atmosphere: null, texture: null, sillage: null };

  function loadCart() {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors in restricted environments
    }
  }

  /* ------------------------------------------------------------------------
     3. DOM ELEMENTS
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const productGrid = document.getElementById('productGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');

  // Dossier Drawer
  const dossierBackdrop = document.getElementById('dossierBackdrop');
  const dossierDrawer = document.getElementById('dossierDrawer');
  const dossierBatch = document.getElementById('dossierBatch');
  const dossierBody = document.getElementById('dossierBody');
  const closeDossierBtn = document.getElementById('closeDossierBtn');

  // Cart Drawer
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartDrawer = document.getElementById('cartDrawer');
  const openCartBtn = document.getElementById('openCartBtn');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartItemsEl = document.getElementById('cartItems');
  const cartCountEl = document.getElementById('cartCount');
  const cartSubtotalEl = document.getElementById('cartSubtotal');
  const checkoutBtn = document.getElementById('checkoutBtn');

  // Mobile Menu
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  // Toast
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  /* ------------------------------------------------------------------------
     4. RENDER COLLECTION GRID
     ------------------------------------------------------------------------ */
  function renderProducts(filter = 'all') {
    const items =
      filter === 'all' ? FRAGRANCES : FRAGRANCES.filter((f) => f.family === filter);

    productGrid.innerHTML = items
      .map(
        (scent) => `
      <article class="product-card" data-id="${scent.id}">
        <div class="product-media">
          <img src="${scent.image}" alt="${scent.name} extrait de parfum flacon" loading="lazy" />
          <span class="product-badge">NO. ${scent.number} · ${scent.concentration}</span>
        </div>
        <div class="product-body">
          <div class="product-top-row">
            <h3 class="product-name">${scent.name}</h3>
            <span class="product-price">$${scent.price50}</span>
          </div>
          <p class="product-family">${scent.familyLabel}</p>
          <p class="product-notes">${scent.summary}</p>
          <div class="product-actions">
            <button class="card-btn" data-action="dossier" data-id="${scent.id}">Olfactory Dossier</button>
            <button class="card-btn card-btn-add" data-action="quick-add" data-id="${scent.id}">+ Bag</button>
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      currentFilter = btn.dataset.filter;
      renderProducts(currentFilter);
    });
  });

  productGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, id } = btn.dataset;
    const scent = FRAGRANCES.find((f) => f.id === id);
    if (!scent) return;

    if (action === 'dossier') {
      openDossier(scent);
    } else if (action === 'quick-add') {
      addToCart({
        key: `${scent.id}-50ml`,
        name: scent.name,
        size: '50ml Extrait',
        price: scent.price50,
        image: scent.image,
      });
    }
  });

  /* ------------------------------------------------------------------------
     5. SCENT DOSSIER DRAWER (PYRAMID + METERS + SIZE SELECTOR)
     ------------------------------------------------------------------------ */
  function openDossier(scent) {
    let selectedSize = '50ml';
    dossierBatch.textContent = scent.batch;

    const renderBody = () => {
      const activePrice = selectedSize === '50ml' ? scent.price50 : scent.price100;
      dossierBody.innerHTML = `
        <div class="dossier-hero">
          <img src="${scent.image}" alt="${scent.name}" />
          <div>
            <p class="mono-label">${scent.familyLabel}</p>
            <h3 class="dossier-name" id="dossierTitle">${scent.name}</h3>
            <p class="product-price" style="margin-top:0.4rem;">$${activePrice} USD · ${selectedSize}</p>
          </div>
        </div>

        <p class="dossier-story">${scent.story}</p>

        <div class="pyramid-block">
          <p class="mono-label" style="margin-bottom:0.5rem;">OLFACTORY ARCHITECTURE &amp; DRY-DOWN</p>
          <div class="pyramid-row">
            <div><span class="mono-label">TOP</span><span class="pyramid-time">${scent.pyramid.top.time}</span></div>
            <div class="pyramid-notes">${scent.pyramid.top.notes}</div>
          </div>
          <div class="pyramid-row">
            <div><span class="mono-label">HEART</span><span class="pyramid-time">${scent.pyramid.heart.time}</span></div>
            <div class="pyramid-notes">${scent.pyramid.heart.notes}</div>
          </div>
          <div class="pyramid-row">
            <div><span class="mono-label">BASE</span><span class="pyramid-time">${scent.pyramid.base.time}</span></div>
            <div class="pyramid-notes">${scent.pyramid.base.notes}</div>
          </div>
        </div>

        <div class="metrics-grid">
          <div class="metric-box">
            <span class="mono-label">LONGEVITY</span>
            <div style="font-size:0.86rem;margin-top:0.2rem;">${scent.longevityLabel}</div>
            <div class="meter-bar"><div class="meter-fill" style="width:${scent.longevity}%"></div></div>
          </div>
          <div class="metric-box">
            <span class="mono-label">SILLAGE</span>
            <div style="font-size:0.86rem;margin-top:0.2rem;">${scent.sillageLabel}</div>
            <div class="meter-bar"><div class="meter-fill" style="width:${scent.sillage}%"></div></div>
          </div>
        </div>

        <p class="mono-label" style="margin-bottom:0.6rem;">SELECT FLACON VOLUME</p>
        <div class="size-selector">
          <button type="button" class="size-option ${selectedSize === '50ml' ? 'active' : ''}" data-size="50ml">
            <span>50ml Flacon</span>
            <strong>$${scent.price50}</strong>
          </button>
          <button type="button" class="size-option ${selectedSize === '100ml' ? 'active' : ''}" data-size="100ml">
            <span>100ml Flacon</span>
            <strong>$${scent.price100}</strong>
          </button>
        </div>

        <button type="button" class="btn btn-primary btn-full" id="dossierAddBtn">
          Add ${scent.name} (${selectedSize}) — $${activePrice}
        </button>
      `;

      dossierBody.querySelectorAll('.size-option').forEach((opt) => {
        opt.addEventListener('click', () => {
          selectedSize = opt.dataset.size;
          renderBody();
        });
      });

      dossierBody.querySelector('#dossierAddBtn').addEventListener('click', () => {
        addToCart({
          key: `${scent.id}-${selectedSize}`,
          name: scent.name,
          size: `${selectedSize} Extrait`,
          price: activePrice,
          image: scent.image,
        });
        closeDossier();
        openCart();
      });
    };

    renderBody();
    dossierBackdrop.classList.add('open');
    dossierDrawer.classList.add('open');
    dossierDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDossier() {
    dossierBackdrop.classList.remove('open');
    dossierDrawer.classList.remove('open');
    dossierDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  closeDossierBtn.addEventListener('click', closeDossier);
  dossierBackdrop.addEventListener('click', closeDossier);

  /* ------------------------------------------------------------------------
     6. INTERACTIVE OLFACTORY RITUAL (SCENT FINDER)
     ------------------------------------------------------------------------ */
  const consultationStage = document.getElementById('consultationStage');
  const progressSteps = document.querySelectorAll('.progress-step');
  const ritualResultEl = document.getElementById('ritualResult');

  function setRitualStep(step) {
    consultationStage.querySelectorAll('.ritual-panel').forEach((p) => {
      p.classList.toggle('active', p.dataset.panel === String(step));
    });

    progressSteps.forEach((el) => {
      const s = Number(el.dataset.step);
      el.classList.remove('active', 'completed');
      if (step === 'result') {
        el.classList.add('completed');
      } else if (s < step) {
        el.classList.add('completed');
      } else if (s === step) {
        el.classList.add('active');
      }
    });
  }

  function computeRecommendation() {
    const scores = {
      'hinoki-brume': 0,
      'figue-noire': 0,
      'ambre-fume': 0,
      'sel-mineral': 0,
    };

    if (ritualAnswers.atmosphere === 'mist') scores['hinoki-brume'] += 3;
    if (ritualAnswers.atmosphere === 'dusk') scores['figue-noire'] += 3;
    if (ritualAnswers.atmosphere === 'midnight') scores['ambre-fume'] += 3;
    if (ritualAnswers.atmosphere === 'coast') scores['sel-mineral'] += 3;

    if (ritualAnswers.texture === 'wood') scores['hinoki-brume'] += 2;
    if (ritualAnswers.texture === 'velvet') scores['figue-noire'] += 2;
    if (ritualAnswers.texture === 'resin') scores['ambre-fume'] += 2;
    if (ritualAnswers.texture === 'stone') scores['sel-mineral'] += 2;

    if (ritualAnswers.sillage === 'intimate') {
      scores['sel-mineral'] += 1.5;
      scores['hinoki-brume'] += 1;
    } else if (ritualAnswers.sillage === 'moderate') {
      scores['figue-noire'] += 1.5;
      scores['hinoki-brume'] += 1.5;
    } else if (ritualAnswers.sillage === 'bold') {
      scores['ambre-fume'] += 2.5;
    }

    const bestId = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
    return FRAGRANCES.find((f) => f.id === bestId) || FRAGRANCES[0];
  }

  consultationStage.addEventListener('click', (e) => {
    const card = e.target.closest('.ritual-card');
    if (!card) return;

    const { key, value } = card.dataset;
    ritualAnswers[key] = value;

    if (key === 'atmosphere') {
      setRitualStep(2);
    } else if (key === 'texture') {
      setRitualStep(3);
    } else if (key === 'sillage') {
      const match = computeRecommendation();
      ritualResultEl.innerHTML = `
        <p class="mono-label" style="margin-bottom:0.9rem;">YOUR PERSONAL COMPOSITION</p>
        <div class="result-card">
          <img src="${match.image}" alt="${match.name}" class="result-img" />
          <div>
            <span class="mono-label">NO. ${match.number} · ${match.concentration}</span>
            <h3 class="result-title">${match.name}</h3>
            <p class="result-note">${match.story}</p>
            <div class="result-actions">
              <button type="button" class="btn btn-primary" id="ritualAddBtn">Add 50ml — $${match.price50}</button>
              <button type="button" class="btn btn-ghost" id="ritualDossierBtn">View Notes</button>
              <button type="button" class="card-btn" id="ritualResetBtn">Restart</button>
            </div>
          </div>
        </div>
      `;

      ritualResultEl.querySelector('#ritualAddBtn').addEventListener('click', () => {
        addToCart({
          key: `${match.id}-50ml`,
          name: match.name,
          size: '50ml Extrait',
          price: match.price50,
          image: match.image,
        });
        openCart();
      });

      ritualResultEl.querySelector('#ritualDossierBtn').addEventListener('click', () => {
        openDossier(match);
      });

      ritualResultEl.querySelector('#ritualResetBtn').addEventListener('click', () => {
        ritualAnswers.atmosphere = null;
        ritualAnswers.texture = null;
        ritualAnswers.sillage = null;
        setRitualStep(1);
      });

      setRitualStep('result');
    }
  });

  /* ------------------------------------------------------------------------
     7. RAW MATERIALS / SPECIMEN INSPECTOR
     ------------------------------------------------------------------------ */
  const ingredientBtns = document.querySelectorAll('.ingredient-item');
  const specimenCard = document.getElementById('specimenCard');

  function renderSpecimen(key) {
    const data = SPECIMENS[key];
    if (!data) return;
    specimenCard.innerHTML = `
      <div class="specimen-meta">
        <div><span class="mono-label">PROVENANCE</span><div style="font-size:0.84rem;">${data.origin}</div></div>
        <div><span class="mono-label">HARVEST</span><div style="font-size:0.84rem;">${data.harvest}</div></div>
        <div><span class="mono-label">EXTRACTION</span><div style="font-size:0.84rem;">${data.method}</div></div>
      </div>
      <p class="specimen-text">${data.notes}</p>
    `;
  }

  ingredientBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      ingredientBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderSpecimen(btn.dataset.ingredient);
    });
  });

  /* ------------------------------------------------------------------------
     8. SHOPPING BAG DRAWER & DISCOVERY COFFRET
     ------------------------------------------------------------------------ */
  function addToCart(item) {
    const existing = cart.find((c) => c.key === item.key);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...item, qty: 1 });
    }
    saveCart();
    renderCart();
    showToast(`Added ${item.name} (${item.size}) to your bag.`);
  }

  function updateQty(key, delta) {
    const idx = cart.findIndex((c) => c.key === key);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart();
    renderCart();
  }

  function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartCountEl.textContent = String(totalCount);
    cartSubtotalEl.textContent = `$${subtotal}`;

    if (cart.length === 0) {
      cartItemsEl.innerHTML = `
        <div class="cart-empty">
          <p class="mono-label">YOUR BAG IS EMPTY</p>
          <p style="margin-top:0.6rem;font-size:0.9rem;">Explore our signature extraits or begin with the 4 × 2ml Discovery Coffret.</p>
        </div>
      `;
      checkoutBtn.disabled = true;
      checkoutBtn.style.opacity = '0.45';
      return;
    }

    checkoutBtn.disabled = false;
    checkoutBtn.style.opacity = '1';

    cartItemsEl.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-thumb" />
        <div>
          <h4 class="cart-item-title">${item.name}</h4>
          <p class="cart-item-meta">${item.size}</p>
          <div class="qty-controls">
            <button type="button" data-qty="${item.key}" data-delta="-1" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button type="button" data-qty="${item.key}" data-delta="1" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div style="text-align:right;">
          <span class="product-price">$${item.price * item.qty}</span>
        </div>
      </div>
    `
      )
      .join('');
  }

  cartItemsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-qty]');
    if (!btn) return;
    updateQty(btn.dataset.qty, Number(btn.dataset.delta));
  });

  function openCart() {
    cartBackdrop.classList.add('open');
    cartDrawer.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    cartBackdrop.classList.remove('open');
    cartDrawer.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  openCartBtn.addEventListener('click', openCart);
  closeCartBtn.addEventListener('click', closeCart);
  cartBackdrop.addEventListener('click', closeCart);

  document.getElementById('addCoffretBtn').addEventListener('click', () => {
    addToCart({
      key: 'discovery-coffret',
      name: 'Discovery Coffret',
      size: '4 × 2ml Atomizers',
      price: 45,
      image: 'assets/images/atelier-botanicals.jpg',
    });
    openCart();
  });

  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return;
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    cart = [];
    saveCart();
    renderCart();
    closeCart();
    showToast(`Sample order confirmed ($${total}). Thank you for visiting ORÉE.`);
  });

  /* ------------------------------------------------------------------------
     9. PRIVATE LEDGER FORM & MOBILE MENU
     ------------------------------------------------------------------------ */
  const ledgerForm = document.getElementById('ledgerForm');
  const ledgerEmail = document.getElementById('ledgerEmail');
  const ledgerFeedback = document.getElementById('ledgerFeedback');

  ledgerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = ledgerEmail.value.trim();
    if (!email) return;
    ledgerFeedback.textContent = `Recorded in Ledger — Batch 015 dispatch reserved for ${email}.`;
    ledgerEmail.value = '';
  });

  function toggleMobileMenu(forceClose = false) {
    const isOpen = forceClose ? false : !mobileNav.classList.contains('open');
    mobileNav.classList.toggle('open', isOpen);
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  menuToggle.addEventListener('click', () => toggleMobileMenu());
  mobileLinks.forEach((link) => link.addEventListener('click', () => toggleMobileMenu(true)));

  // Escape key closes drawers & mobile menu
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDossier();
      closeCart();
      toggleMobileMenu(true);
    }
  });

  /* ------------------------------------------------------------------------
     10. SCROLL EFFECTS, REVEAL OBSERVER & AMBIENT MIST CANVAS
     ------------------------------------------------------------------------ */
  window.addEventListener(
    'scroll',
    () => {
      siteHeader.classList.toggle('scrolled', window.scrollY > 30);
    },
    { passive: true }
  );

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Subtle custom cursor on fine pointers
  const cursorRing = document.getElementById('cursorRing');
  const cursorDot = document.getElementById('cursorDot');
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && cursorRing && cursorDot) {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
      cursorDot.classList.add('visible');
      cursorRing.classList.add('visible');
    });

    document.addEventListener('mouseover', (e) => {
      const interactive = e.target.closest('a, button, .product-card, .ritual-card');
      cursorRing.classList.toggle('active', Boolean(interactive));
    });

    const animateCursor = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateCursor);
    };
    requestAnimationFrame(animateCursor);
  }

  // Ambient floating golden-smoke particles in the hero
  const canvas = document.getElementById('mistCanvas');
  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    const particles = [];

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    for (let i = 0; i < 28; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.2 + 0.6,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -(Math.random() * 0.35 + 0.08),
        alpha: Math.random() * 0.35 + 0.08,
      });
    }

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(222, 192, 130, ${p.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     11. INITIALIZE
     ------------------------------------------------------------------------ */
  renderProducts('all');
  renderSpecimen('hinoki');
  renderCart();
})();
