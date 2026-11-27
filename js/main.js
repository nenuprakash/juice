/* ==========================================================
   SOLÉA Cold-Pressed Juicery — jQuery & Bootstrap Interactions
   ========================================================== */

$(function () {
  'use strict';

  // -----------------------------
  // Product Catalog Data
  // -----------------------------
  const JUICES = [
    {
      id: 'emerald-canopy',
      name: 'Emerald Canopy',
      category: 'greens',
      categoryLabel: 'Detox Greens',
      tag: 'Bestseller',
      price: 8.50,
      calories: 95,
      vitC: '140%',
      sugar: '6g',
      color: '#2A7B4F',
      image: 'assets/images/juice-green.jpg',
      ingredients: ['Organic Kale', 'Crisp Green Apple', 'English Cucumber', 'Celery', 'Fresh Mint', 'Lemon'],
      description: 'Crisp, deeply alkalizing green elixir balanced with tart orchard green apple and cooling garden mint.'
    },
    {
      id: 'blood-orange-zing',
      name: 'Blood Orange Zing',
      category: 'citrus',
      categoryLabel: 'Citrus Boost',
      tag: 'Immunity Pick',
      price: 8.50,
      calories: 115,
      vitC: '240%',
      sugar: '11g',
      color: '#FF6B2C',
      image: 'assets/images/juice-citrus.jpg',
      ingredients: ['Blood Orange', 'Heirloom Carrot', 'Peruvian Ginger', 'Turmeric Root', 'Cayenne Pinch'],
      description: 'Bright Sicilian blood orange meets warming Peruvian ginger and raw turmeric root for a brisk morning lift.'
    },
    {
      id: 'ruby-hibiscus',
      name: 'Ruby Hibiscus',
      category: 'berry',
      categoryLabel: 'Berry Glow',
      tag: 'Antioxidant Rich',
      price: 9.00,
      calories: 120,
      vitC: '185%',
      sugar: '12g',
      color: '#B8294B',
      image: 'assets/images/juice-berry.jpg',
      ingredients: ['Pomegranate', 'Wild Raspberry', 'Steeped Hibiscus', 'Acai Berry', 'Red Beet'],
      description: 'Velvety ruby pomegranate and tart wild raspberries steeped with organic hibiscus petals for skin radiance.'
    },
    {
      id: 'golden-tropic',
      name: 'Golden Tropic',
      category: 'tropical',
      categoryLabel: 'Tropical',
      tag: 'Zero Jitters',
      price: 8.75,
      calories: 130,
      vitC: '210%',
      sugar: '14g',
      color: '#F4A922',
      image: 'assets/images/juice-tropical.jpg',
      ingredients: ['Sugarloaf Pineapple', 'Alphonso Mango', 'Yuzu Citrus', 'Raw Turmeric', 'Coconut Water'],
      description: 'Sun-ripened Alphonso mango and sweet pineapple brightened with aromatic Japanese yuzu and raw turmeric.'
    },
    {
      id: 'daily-reset-pack',
      name: 'The Daily Reset (4-Pack)',
      category: 'bundles',
      categoryLabel: 'Cleanse Pack',
      tag: 'Save 12%',
      price: 31.00,
      calories: 115,
      vitC: '190%',
      sugar: '10g',
      color: '#13251B',
      image: 'assets/images/hero-juice.jpg',
      ingredients: ['Emerald Canopy', 'Blood Orange Zing', 'Ruby Hibiscus', 'Golden Tropic'],
      description: 'One-day curated tasting flight featuring all four signature cold-pressed bottles from dawn to dusk.'
    },
    {
      id: 'orchard-vitality-pack',
      name: 'Orchard Vitality (6-Pack)',
      category: 'bundles',
      categoryLabel: 'Cleanse Pack',
      tag: 'Most Popular Pack',
      price: 44.00,
      calories: 110,
      vitC: '195%',
      sugar: '10g',
      color: '#1E3A2B',
      image: 'assets/images/hero-juice.jpg',
      ingredients: ['2x Emerald Canopy', '2x Blood Orange Zing', '1x Ruby Hibiscus', '1x Golden Tropic'],
      description: 'Six chilled 250ml glass bottles designed to fuel your whole workweek with raw enzymes and zero added sugar.'
    }
  ];

  // Mood Finder Recommendations
  const MOOD_PROFILES = {
    focus: {
      juiceId: 'blood-orange-zing',
      headline: 'Clean Focus Without the Coffee Crash',
      benefit: 'Natural vitamin C, gingerol, and potassium elevate alertness while keeping blood sugar steady.',
      timing: 'Best enjoyed chilled at 8:00 AM'
    },
    detox: {
      juiceId: 'emerald-canopy',
      headline: 'Chlorophyll-Rich Cellular Reset',
      benefit: '1.8 kg of organic kale, cucumber, and celery hydrate and gently alkalize after heavy meals.',
      timing: 'Best enjoyed before lunch or post-yoga'
    },
    glow: {
      juiceId: 'ruby-hibiscus',
      headline: 'Polyphenol Boost for Skin & Recovery',
      benefit: 'Pomegranate punicalagins and wild raspberries fight oxidative stress and support collagen.',
      timing: 'Best enjoyed mid-afternoon'
    },
    immunity: {
      juiceId: 'golden-tropic',
      headline: 'Golden Anti-Inflammatory Defense',
      benefit: 'Bromelain from pineapple pairs with raw curcumin from turmeric root for resilient daily immunity.',
      timing: 'Best enjoyed post-workout or at brunch'
    }
  };

  // -----------------------------
  // Application State
  // -----------------------------
  const CART_STORAGE_KEY = 'solea_juicery_cart_v1';
  let activeFilter = 'all';
  let searchQuery = '';
  let sortMode = 'featured';
  let cart = loadCart();
  let promoCode = '';
  let customBox = []; // holds up to 6 juice IDs
  let currentModalJuiceId = null;
  let currentModalQty = 1;

  const FREE_SHIPPING_THRESHOLD = 45.0;
  const SHIPPING_FEE = 5.0;
  const PROMO_CODES = {
    FRESH15: 0.15,
    ORCHARD10: 0.10
  };

  // Bootstrap Instances
  const juiceModalEl = document.getElementById('juiceModal');
  const juiceModal = juiceModalEl ? new bootstrap.Modal(juiceModalEl) : null;
  const checkoutModalEl = document.getElementById('checkoutModal');
  const checkoutModal = checkoutModalEl ? new bootstrap.Modal(checkoutModalEl) : null;
  const cartOffcanvasEl = document.getElementById('cartOffcanvas');
  const cartOffcanvas = cartOffcanvasEl ? new bootstrap.Offcanvas(cartOffcanvasEl) : null;
  const toastEl = document.getElementById('liveToast');
  const toastInstance = toastEl ? new bootstrap.Toast(toastEl, { delay: 2600 }) : null;

  // -----------------------------
  // Helper Functions
  // -----------------------------
  function formatCurrency(val) {
    return '$' + Number(val).toFixed(2);
  }

  function showToast(message) {
    $('#toastMessage span').text(message);
    if (toastInstance) {
      toastInstance.show();
    }
  }

  function loadCart() {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      // ignore storage errors in restricted environments
    }
  }

  function getJuiceById(id) {
    return JUICES.find(j => j.id === id);
  }

  // -----------------------------
  // Menu Rendering & Filtering
  // -----------------------------
  function renderJuiceGrid() {
    let filtered = JUICES.filter(item => {
      const matchesCat = activeFilter === 'all' || item.category === activeFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.ingredients.some(ing => ing.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });

    if (sortMode === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortMode === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortMode === 'cal-asc') {
      filtered.sort((a, b) => a.calories - b.calories);
    }

    const $grid = $('#juiceGrid');
    const $empty = $('#emptyMenuState');

    if (filtered.length === 0) {
      $grid.empty();
      $empty.removeClass('d-none');
      return;
    }

    $empty.addClass('d-none');
    const html = filtered
      .map(juice => {
        const chips = juice.ingredients
          .slice(0, 3)
          .map(ing => `<span class="ingredient-chip">${ing}</span>`)
          .join('');
        return `
          <div class="col-md-6 col-lg-4">
            <article class="juice-card">
              <div class="juice-img-wrap">
                <img src="${juice.image}" alt="${juice.name}" loading="lazy" />
                <span class="juice-tag-badge">${juice.tag}</span>
                <span class="juice-cal-badge">${juice.calories} kcal</span>
                <button type="button" class="quick-view-overlay" data-id="${juice.id}" title="Quick View &amp; Nutrition" aria-label="Quick view ${juice.name}">
                  <i class="bi bi-eye"></i>
                </button>
              </div>
              <div class="p-4 d-flex flex-column flex-grow-1">
                <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
                  <span class="extra-small text-uppercase fw-bold text-citrus">${juice.categoryLabel}</span>
                  <span class="fw-bold fs-5">${formatCurrency(juice.price)}</span>
                </div>
                <h5 class="fw-bold mb-2">${juice.name}</h5>
                <p class="text-muted small mb-3">${juice.description}</p>
                <div class="d-flex flex-wrap gap-1 mb-4">${chips}</div>
                <div class="mt-auto d-flex gap-2">
                  <button type="button" class="btn btn-add-card flex-grow-1 add-direct-btn" data-id="${juice.id}">
                    <i class="bi bi-plus-lg me-1"></i> Add to Bag
                  </button>
                  <button type="button" class="btn btn-outline-dark rounded-pill px-3 quick-view-btn" data-id="${juice.id}">
                    Details
                  </button>
                </div>
              </div>
            </article>
          </div>
        `;
      })
      .join('');

    $grid.hide().html(html).fadeIn(220);
  }

  // Filter Pills Click
  $('#categoryFilters').on('click', '.filter-pill', function () {
    $('#categoryFilters .filter-pill').removeClass('active');
    $(this).addClass('active');
    activeFilter = $(this).data('filter');
    renderJuiceGrid();
  });

  // Live Search Input
  $('#juiceSearch').on('input', function () {
    searchQuery = $(this).val();
    renderJuiceGrid();
  });

  // Sort Dropdown
  $('#juiceSort').on('change', function () {
    sortMode = $(this).val();
    renderJuiceGrid();
  });

  // Reset Filters
  $('#resetFiltersBtn').on('click', function () {
    activeFilter = 'all';
    searchQuery = '';
    sortMode = 'featured';
    $('#juiceSearch').val('');
    $('#juiceSort').val('featured');
    $('#categoryFilters .filter-pill').removeClass('active').first().addClass('active');
    renderJuiceGrid();
  });

  // -----------------------------
  // Quick View Modal Logic
  // -----------------------------
  function openQuickView(id) {
    const juice = getJuiceById(id);
    if (!juice || !juiceModal) return;

    currentModalJuiceId = id;
    currentModalQty = 1;

    $('#modalJuiceImg').attr({ src: juice.image, alt: juice.name });
    $('#modalJuiceCategory')
      .text(juice.categoryLabel)
      .css({ backgroundColor: juice.color, color: '#fff' });
    $('#modalJuiceName').text(juice.name);
    $('#modalJuiceDesc').text(juice.description);
    $('#modalCalories').text(juice.calories);
    $('#modalVitC').text(juice.vitC);
    $('#modalSugar').text(juice.sugar);
    $('#modalQtyVal').text(1);
    $('#size250').prop('checked', true);

    const ingHtml = juice.ingredients
      .map(i => `<span class="ingredient-chip">${i}</span>`)
      .join('');
    $('#modalJuiceIngredients').html(ingHtml);

    // Hide size selector for multi-bottle packs
    if (juice.category === 'bundles') {
      $('#modalSizeGroup').closest('.mb-4').addClass('d-none');
    } else {
      $('#modalSizeGroup').closest('.mb-4').removeClass('d-none');
    }

    updateModalPrice();
    juiceModal.show();
  }

  function updateModalPrice() {
    const juice = getJuiceById(currentModalJuiceId);
    if (!juice) return;
    const is500 = juice.category !== 'bundles' && $('#size500').is(':checked');
    const unitPrice = juice.price + (is500 ? 3.5 : 0);
    $('#modalPriceDisplay').text(formatCurrency(unitPrice * currentModalQty));
  }

  $(document).on('click', '.quick-view-overlay, .quick-view-btn', function () {
    openQuickView($(this).data('id'));
  });

  $('input[name="modalSize"]').on('change', updateModalPrice);

  $('#modalQtyPlus').on('click', function () {
    if (currentModalQty < 12) {
      currentModalQty++;
      $('#modalQtyVal').text(currentModalQty);
      updateModalPrice();
    }
  });

  $('#modalQtyMinus').on('click', function () {
    if (currentModalQty > 1) {
      currentModalQty--;
      $('#modalQtyVal').text(currentModalQty);
      updateModalPrice();
    }
  });

  $('#modalAddToCartBtn').on('click', function () {
    const juice = getJuiceById(currentModalJuiceId);
    if (!juice) return;
    const is500 = juice.category !== 'bundles' && $('#size500').is(':checked');
    const sizeLabel = juice.category === 'bundles' ? 'Curated Pack' : is500 ? '500ml' : '250ml';
    const unitPrice = juice.price + (is500 ? 3.5 : 0);

    addToCart({
      key: `${juice.id}-${sizeLabel}`,
      id: juice.id,
      name: juice.name,
      variant: sizeLabel,
      price: unitPrice,
      image: juice.image,
      qty: currentModalQty
    });

    if (juiceModal) juiceModal.hide();
    showToast(`Added ${currentModalQty}x ${juice.name} to your bag`);
  });

  // -----------------------------
  // Shopping Cart Drawer Logic
  // -----------------------------
  function addToCart(item) {
    const existing = cart.find(c => c.key === item.key);
    if (existing) {
      existing.qty += item.qty;
    } else {
      cart.push({ ...item });
    }
    saveCart();
    renderCart();
  }

  $(document).on('click', '.add-direct-btn', function () {
    const juice = getJuiceById($(this).data('id'));
    if (!juice) return;
    const sizeLabel = juice.category === 'bundles' ? 'Curated Pack' : '250ml';
    addToCart({
      key: `${juice.id}-${sizeLabel}`,
      id: juice.id,
      name: juice.name,
      variant: sizeLabel,
      price: juice.price,
      image: juice.image,
      qty: 1
    });

    // Subtle button feedback
    const $btn = $(this);
    const orig = $btn.html();
    $btn.html('<i class="bi bi-check2 me-1"></i> Added!').prop('disabled', true);
    setTimeout(() => {
      $btn.html(orig).prop('disabled', false);
    }, 900);

    showToast(`Added ${juice.name} to your chilled bag`);
  });

  function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    $('#cartCount').text(totalCount);

    const $container = $('#cartItemsContainer');
    const $footer = $('#cartFooter');

    if (cart.length === 0) {
      $container.html(`
        <div class="text-center py-5 my-4">
          <div class="empty-icon mx-auto mb-3"><i class="bi bi-bag"></i></div>
          <h6 class="fw-bold">Your chilled bag is empty</h6>
          <p class="small text-muted mb-3">Pick a cold-pressed blend or build a custom 6-pack to get started.</p>
          <a href="#menu" class="btn btn-sm btn-outline-dark rounded-pill px-4" data-bs-dismiss="offcanvas">Browse Menu</a>
        </div>
      `);
      $footer.addClass('d-none');
      $('#shippingText').text(`Add ${formatCurrency(FREE_SHIPPING_THRESHOLD)} for free chilled delivery`);
      $('#shippingProgress').css('width', '0%');
      return;
    }

    $footer.removeClass('d-none');

    const itemsHtml = cart
      .map(
        (item, index) => `
        <div class="cart-item-row d-flex align-items-center gap-3 mb-2">
          <img src="${item.image}" alt="${item.name}" class="cart-item-thumb" />
          <div class="flex-grow-1 min-w-0">
            <div class="fw-bold small text-truncate">${item.name}</div>
            <div class="extra-small text-muted">${item.variant} &middot; ${formatCurrency(item.price)}</div>
            <div class="d-inline-flex align-items-center gap-2 mt-1">
              <button type="button" class="btn btn-sm btn-outline-secondary py-0 px-2 rounded-pill cart-qty-btn" data-index="${index}" data-delta="-1">-</button>
              <span class="small fw-bold">${item.qty}</span>
              <button type="button" class="btn btn-sm btn-outline-secondary py-0 px-2 rounded-pill cart-qty-btn" data-index="${index}" data-delta="1">+</button>
            </div>
          </div>
          <div class="text-end">
            <div class="fw-bold small">${formatCurrency(item.price * item.qty)}</div>
            <button type="button" class="btn btn-link btn-sm text-danger p-0 extra-small text-decoration-none cart-remove-btn" data-index="${index}">Remove</button>
          </div>
        </div>
      `
      )
      .join('');

    $container.html(itemsHtml);

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discountRate = PROMO_CODES[promoCode] || 0;
    const discountAmount = subtotal * discountRate;
    const afterDiscount = subtotal - discountAmount;
    const shipping = afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const total = afterDiscount + shipping;

    // Free shipping progress meter
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
    const pct = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);
    $('#shippingProgress').css('width', `${pct}%`);
    if (remaining === 0) {
      $('#shippingText').html('<i class="bi bi-check-circle-fill text-success me-1"></i> You unlocked <strong>FREE chilled delivery!</strong>');
    } else {
      $('#shippingText').html(`Add <strong>${formatCurrency(remaining)}</strong> more for free chilled delivery`);
    }

    $('#cartSubtotal').text(formatCurrency(subtotal));
    if (discountAmount > 0) {
      $('#cartDiscountRow').removeClass('d-none');
      $('#appliedPromoLabel').text(promoCode);
      $('#cartDiscount').text('-' + formatCurrency(discountAmount));
    } else {
      $('#cartDiscountRow').addClass('d-none');
    }
    $('#cartShipping').text(shipping === 0 ? 'FREE' : formatCurrency(shipping));
    $('#cartTotal').text(formatCurrency(total));
  }

  $(document).on('click', '.cart-qty-btn', function () {
    const idx = Number($(this).data('index'));
    const delta = Number($(this).data('delta'));
    if (!cart[idx]) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart();
    renderCart();
  });

  $(document).on('click', '.cart-remove-btn', function () {
    const idx = Number($(this).data('index'));
    cart.splice(idx, 1);
    saveCart();
    renderCart();
  });

  $('#applyPromoBtn').on('click', function () {
    const code = $('#promoCodeInput').val().trim().toUpperCase();
    if (PROMO_CODES[code]) {
      promoCode = code;
      renderCart();
      showToast(`Promo code ${code} applied (${PROMO_CODES[code] * 100}% off)!`);
    } else {
      showToast('Invalid promo code. Try FRESH15.');
    }
  });

  $('#checkoutBtn').on('click', function () {
    if (cart.length === 0) return;
    const randomOrder = '#SL-' + Math.floor(1000 + Math.random() * 9000);
    $('#orderNumberDisplay').text(randomOrder);
    cart = [];
    promoCode = '';
    $('#promoCodeInput').val('');
    saveCart();
    renderCart();
    if (cartOffcanvas) cartOffcanvas.hide();
    if (checkoutModal) checkoutModal.show();
  });

  // -----------------------------
  // Custom 6-Pack Builder
  // -----------------------------
  const SINGLE_JUICES = JUICES.filter(j => j.category !== 'bundles');

  function renderBoxBuilder() {
    // Flavor picker buttons
    const pickerHtml = SINGLE_JUICES.map(
      j => `
      <div class="col-6">
        <button type="button" class="box-pick-btn" data-id="${j.id}">
          <span class="d-flex align-items-center gap-2 min-w-0">
            <span class="box-color-dot" style="background-color: ${j.color};"></span>
            <span class="small fw-semibold text-truncate">${j.name}</span>
          </span>
          <span class="badge rounded-pill text-bg-dark ms-1">+</span>
        </button>
      </div>
    `
    ).join('');
    $('#boxFlavorPicker').html(pickerHtml);

    // 6 Slots
    let slotsHtml = '';
    for (let i = 0; i < 6; i++) {
      const juiceId = customBox[i];
      if (juiceId) {
        const j = getJuiceById(juiceId);
        slotsHtml += `
          <div class="col-4 col-sm-2 col-md-4">
            <div class="tray-slot filled">
              <button type="button" class="tray-remove-btn" data-slot="${i}" aria-label="Remove bottle"><i class="bi bi-x"></i></button>
              <img src="${j.image}" alt="${j.name}" />
              <div class="extra-small fw-bold lh-sm text-truncate w-100">${j.name}</div>
            </div>
          </div>
        `;
      } else {
        slotsHtml += `
          <div class="col-4 col-sm-2 col-md-4">
            <div class="tray-slot">
              <i class="bi bi-plus-circle text-muted mb-1"></i>
              <div class="extra-small text-muted">Slot ${i + 1}</div>
            </div>
          </div>
        `;
      }
    }
    $('#boxSlots').html(slotsHtml);

    // Progress & Pricing
    const count = customBox.length;
    $('#boxProgressLabel').text(`${count} of 6 bottles selected`);
    $('#boxProgressBar').css('width', `${(count / 6) * 100}%`);

    const rawPrice = customBox.reduce((sum, id) => sum + getJuiceById(id).price, 0);
    const discountedPrice = rawPrice * 0.85;

    $('#boxFinalPrice').text(formatCurrency(count > 0 ? discountedPrice : 0));
    if (count > 0) {
      $('#boxOriginalPrice').removeClass('d-none').text(formatCurrency(rawPrice));
    } else {
      $('#boxOriginalPrice').addClass('d-none');
    }

    $('#addBoxToCartBtn').prop('disabled', count < 6);
  }

  $('#boxFlavorPicker').on('click', '.box-pick-btn', function () {
    if (customBox.length >= 6) {
      showToast('Your 6-pack tray is full! Remove a bottle or add it to your bag.');
      return;
    }
    customBox.push($(this).data('id'));
    renderBoxBuilder();
  });

  $('#boxSlots').on('click', '.tray-remove-btn', function () {
    const slotIdx = Number($(this).data('slot'));
    customBox.splice(slotIdx, 1);
    renderBoxBuilder();
  });

  $('#autoFillBoxBtn').on('click', function () {
    customBox = [
      'emerald-canopy',
      'emerald-canopy',
      'blood-orange-zing',
      'blood-orange-zing',
      'ruby-hibiscus',
      'golden-tropic'
    ];
    renderBoxBuilder();
    showToast("Chef's balanced 6-pack loaded!");
  });

  $('#clearBoxBtn').on('click', function () {
    customBox = [];
    renderBoxBuilder();
  });

  $('#addBoxToCartBtn').on('click', function () {
    if (customBox.length < 6) return;
    const rawPrice = customBox.reduce((sum, id) => sum + getJuiceById(id).price, 0);
    const bundlePrice = Number((rawPrice * 0.85).toFixed(2));

    // Summarize flavors in variant string
    const counts = {};
    customBox.forEach(id => {
      const name = getJuiceById(id).name.split(' ')[0];
      counts[name] = (counts[name] || 0) + 1;
    });
    const summary = Object.entries(counts)
      .map(([k, v]) => `${v}x ${k}`)
      .join(', ');

    addToCart({
      key: `custom-6pack-${summary}`,
      id: 'custom-6pack',
      name: 'Custom 6-Pack Box (15% Off)',
      variant: summary,
      price: bundlePrice,
      image: 'assets/images/hero-juice.jpg',
      qty: 1
    });

    customBox = [];
    renderBoxBuilder();
    showToast('Custom 6-Pack added to your chilled bag!');
    if (cartOffcanvas) cartOffcanvas.show();
  });

  // -----------------------------
  // Interactive Mood Finder
  // -----------------------------
  function renderMoodResult(moodKey) {
    const profile = MOOD_PROFILES[moodKey];
    const juice = getJuiceById(profile.juiceId);
    if (!profile || !juice) return;

    const html = `
      <div class="row align-items-center g-4">
        <div class="col-sm-5">
          <img src="${juice.image}" alt="${juice.name}" class="mood-result-img shadow-lg" />
        </div>
        <div class="col-sm-7">
          <span class="badge rounded-pill bg-warning text-dark mb-2">${profile.timing}</span>
          <h3 class="fw-bold text-white mb-2">${juice.name}</h3>
          <p class="text-lime fw-semibold small mb-2">${profile.headline}</p>
          <p class="text-white-50 small mb-4">${profile.benefit}</p>
          <div class="d-flex flex-wrap align-items-center gap-3">
            <button type="button" class="btn btn-primary-citrus rounded-pill px-4 py-2 fw-semibold add-direct-btn" data-id="${juice.id}">
              Add ${juice.name} &middot; ${formatCurrency(juice.price)}
            </button>
            <button type="button" class="btn btn-outline-light rounded-pill px-3 py-2 btn-sm quick-view-btn" data-id="${juice.id}">
              View Nutrition
            </button>
          </div>
        </div>
      </div>
    `;

    $('#moodResultCard').stop(true, true).hide().html(html).fadeIn(220);
  }

  $('#moodOptions').on('click', '.mood-btn', function () {
    $('#moodOptions .mood-btn').removeClass('active');
    $(this).addClass('active');
    renderMoodResult($(this).data('mood'));
  });

  // -----------------------------
  // Promo Copy, Scroll Spy & Animated Counters
  // -----------------------------
  $('#copyPromoBtn').on('click', function () {
    const code = 'FRESH15';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    $('#promoCodeInput').val(code);
    showToast('Copied code FRESH15 — paste or apply in your bag!');
  });

  $('#closePromoBtn').on('click', function () {
    $('#promoBar').slideUp(220);
  });

  $(window).on('scroll', function () {
    if ($(window).scrollTop() > 32) {
      $('#mainNavbar').addClass('scrolled');
    } else {
      $('#mainNavbar').removeClass('scrolled');
    }
  });

  // Smooth scrolling for anchor links
  $('a[href^="#"]').on('click', function (e) {
    const targetId = $(this).attr('href');
    if (targetId.length > 1 && $(targetId).length) {
      e.preventDefault();
      const offsetTop = $(targetId).offset().top - 72;
      $('html, body').animate({ scrollTop: offsetTop }, 450);

      // Collapse mobile navbar if open
      const $navCollapse = $('#navbarNav');
      if ($navCollapse.hasClass('show')) {
        bootstrap.Collapse.getOrCreateInstance($navCollapse[0]).hide();
      }
    }
  });

  $('#backToTopBtn').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 450);
  });

  // Animated Counters on Scroll
  let countersAnimated = false;
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !countersAnimated) {
            countersAnimated = true;
            $('.counter-num').each(function () {
              const $el = $(this);
              const target = Number($el.data('target'));
              $({ val: 0 }).animate(
                { val: target },
                {
                  duration: 1100,
                  easing: 'swing',
                  step: function () {
                    $el.text(Math.floor(this.val));
                  },
                  complete: function () {
                    $el.text(target);
                  }
                }
              );
            });
          }
        });
      },
      { threshold: 0.35 }
    );

    const processEl = document.getElementById('process');
    if (processEl) observer.observe(processEl);
  }

  // Newsletter Validation & Toast
  $('#newsletterForm').on('submit', function (e) {
    e.preventDefault();
    const email = $('#newsletterEmail').val().trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!valid) {
      $('#newsletterError').removeClass('d-none');
      $('#newsletterEmail').focus();
      return;
    }

    $('#newsletterError').addClass('d-none');
    $('#newsletterEmail').val('');
    showToast('Welcome to SOLÉA! Use code FRESH15 for 15% off.');
  });

  // -----------------------------
  // Initial Render
  // -----------------------------
  renderJuiceGrid();
  renderBoxBuilder();
  renderMoodResult('focus');
  renderCart();
});
