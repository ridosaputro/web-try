const ASSETS_DIR = "assets/";

const MENU_DATA = {
  Coffee: [
    {
      id: "americano",
      name: "Americano",
      badgeType: "classic",
      subLabel: "SIGNATURE ESPRESSO",
      price: 21000,
      strikePrice: 25000,
      rating: "4,8",
      kcal: "15 kcal",
      tag: "Classic · Low Cal",
      image: `${ASSETS_DIR}americano.png`,
      shortDesc: "Espresso blended with fresh water, creating a smooth yet bold coffee with a clean finish......",
      fullDesc: "Espresso blended with fresh water, creating a smooth yet bold coffee with a clean finish. Simple, timeless, and always a classic.",
      isCoffee: true
    },
    {
      id: "caffe-latte",
      name: "Caffé Latte",
      badgeType: "classic",
      subLabel: "ESPRESSO & MILK",
      price: 24000,
      strikePrice: 28000,
      rating: "4,9",
      kcal: "140 kcal",
      tag: "Customer Favorite",
      image: `${ASSETS_DIR}caffe-latte.png`,
      shortDesc: "A smooth combination of rich espresso and velvety steamed milk, creating a perfectly balanced taste with a creamy texture and....",
      fullDesc: "A smooth combination of rich espresso and velvety steamed milk, creating a perfectly balanced taste with a creamy texture and delicate finish.",
      isCoffee: true
    },
    {
      id: "palm-sugar-latte",
      name: "Palm Sugar Latte",
      badgeType: "signature",
      subLabel: "GULA AREN BLEND",
      price: 25000,
      strikePrice: 29000,
      rating: "4,9",
      kcal: "185 kcal",
      tag: "Best Seller",
      image: `${ASSETS_DIR}palm-sugar-latte.png`,
      shortDesc: "Rich espresso meets creamy milk and the natural sweetness of palm sugar, creating a smooth and delightful coffee",
      fullDesc: "Rich espresso meets creamy milk and the natural sweetness of palm sugar, creating a smooth and delightful coffee with warm caramel notes.",
      isCoffee: true
    },
    {
      id: "cold-brew",
      name: "Cold Brew",
      badgeType: "classic",
      subLabel: "18H SLOW STEEP",
      price: 23000,
      strikePrice: 27000,
      rating: "4,7",
      kcal: "10 kcal",
      tag: "Must Try",
      image: `${ASSETS_DIR}cold-brew.png`,
      shortDesc: "Slow-brewed for a smoother taste, with rich coffee notes, gentle acidity, and a refreshing character in every sip.",
      fullDesc: "Slow-brewed for a smoother taste, with rich coffee notes, gentle acidity, and a refreshing character in every sip.",
      isCoffee: true
    },
    {
      id: "mont-blanc",
      name: "Mont Blanc",
      badgeType: "signature",
      subLabel: "CREAM TOPPED",
      price: 27000,
      strikePrice: 31000,
      rating: "4,9",
      kcal: "210 kcal",
      tag: "Signature",
      image: `${ASSETS_DIR}mont-blanc.png`,
      shortDesc: "Rich espresso meets creamy milk, finished with a luscious layer of smooth cream for a perfectly balanced indulgence.",
      fullDesc: "Rich espresso meets creamy milk, finished with a luscious layer of smooth cream for a perfectly balanced indulgence.",
      isCoffee: true
    },
    {
      id: "iced-cappuccino",
      name: "Iced Cappucino",
      badgeType: "classic",
      subLabel: "CHILLED FOAM",
      price: 22000,
      strikePrice: 26000,
      rating: "4,8",
      kcal: "120 kcal",
      tag: "Most Popular",
      image: `${ASSETS_DIR}iced-cappuccino.png`,
      shortDesc: "Rich espresso meets chilled milk and velvety foam, creating a refreshing twist on a timeless coffee classic.",
      fullDesc: "Rich espresso meets chilled milk and velvety foam, creating a refreshing twist on a timeless coffee classic.",
      isCoffee: true
    }
  ],
  Bakery: [
    {
      id: "beef-curry-cheese-croissant",
      name: "Beff Curry Cheese...",
      badgeType: "savory",
      subLabel: "SAVORY BAKEHOUSE",
      price: 21000,
      strikePrice: 25000,
      rating: "4,8",
      kcal: "290 kcal",
      tag: "Classic · Low Cal",
      image: `${ASSETS_DIR}beef-curry-croissant.png`,
      shortDesc: "A golden, flaky croissant filled with savory beef curry and melted cheese. Bringing together rich spices, tender beef, and creamy...",
      fullDesc: "A golden, flaky croissant filled with savory beef curry and melted cheese. Bringing together rich spices, tender beef, and creamy melted cheese.",
      isCoffee: false
    },
    {
      id: "apple-pie",
      name: "Apple Pie",
      badgeType: "bakehouse",
      subLabel: "SPICED APPLE",
      price: 24000,
      strikePrice: 28000,
      rating: "4,8",
      kcal: "260 kcal",
      tag: "Customer Favorite",
      image: `${ASSETS_DIR}apple-pie.png`,
      shortDesc: "A golden, buttery pastry filled with tender apples and a hint of warm cinnamon. Perfectly baked to create a delightful balance of...",
      fullDesc: "A golden, buttery pastry filled with tender apples and a hint of warm cinnamon. Perfectly baked to create a delightful balance of sweet and tart.",
      isCoffee: false
    },
    {
      id: "croissant-butter",
      name: "Croissant Butter",
      badgeType: "classic",
      subLabel: "FRENCH LAMINATED",
      price: 25000,
      strikePrice: 29000,
      rating: "4,9",
      kcal: "240 kcal",
      tag: "Best Seller",
      image: `${ASSETS_DIR}croissant-butter.png`,
      shortDesc: "A classic French pastry made with layers of buttery dough, baked to golden perfection. Crispy on the outside, light and...",
      fullDesc: "A classic French pastry made with layers of buttery dough, baked to golden perfection. Crispy on the outside, light and airy inside.",
      isCoffee: false
    },
    {
      id: "cinnamon-rolls",
      name: "Cinnamon Rolls",
      badgeType: "sweet",
      subLabel: "GLAZED ROLL",
      price: 23000,
      strikePrice: 27000,
      rating: "4,8",
      kcal: "275 kcal",
      tag: "Must Try",
      image: `${ASSETS_DIR}cinnamon-rolls.png`,
      shortDesc: "A soft and fluffy rolled pastry filled with aromatic cinnamon sugar, baked to golden perfection and finished with a smooth, sweet glaze....",
      fullDesc: "A soft and fluffy rolled pastry filled with aromatic cinnamon sugar, baked to golden perfection and finished with a smooth, sweet glaze.",
      isCoffee: false
    },
    {
      id: "pain-au-chocolate",
      name: "Pain Au Chocolate",
      badgeType: "signature",
      subLabel: "DARK CHOCOLATE",
      price: 27000,
      strikePrice: 31000,
      rating: "4,9",
      kcal: "310 kcal",
      tag: "Signature",
      image: `${ASSETS_DIR}pain-au-chocolate.png`,
      shortDesc: "A classic French pastry made with delicate, buttery layers and filled with rich, melted chocolate. Golden and flaky on the...",
      fullDesc: "A classic French pastry made with delicate, buttery layers and filled with rich, melted chocolate. Golden and flaky on the outside.",
      isCoffee: false
    }
  ]
};

const TOPPINGS = [
  { id: "shot", label: "Extra Espresso Shot", price: 6000 },
  { id: "oat", label: "Switch To Oat Milk", price: 8000 },
  { id: "caramel", label: "Brown Sugar Caramel Drizzle", price: 5000 }
];

const TEMPS = ["Hot", "Warm", "Iced"];

const state = {
  screen: "splash", // "splash" | "signup" | "home" | "detail" | "checkout" | "confirmed"
  splashStep: 1, // 1..5
  guestName: "",
  tableNumber: "",
  activeCategory: "Coffee",
  selectedItem: null,
  custom: {
    tempIndex: 0,
    size: "Regular",
    beans: "House Blend (Nutty)",
    sweetness: "No Sugar",
    toppings: [],
    notes: "",
    qty: 1
  },
  // Default keranjang mulai dari 0 (kosong)
  cart: [],
  paymentMethod: null, // null | "QRIS" | "Cash"
  cashType: "exact", // "exact" | "change"
  cashChangeAmount: "",
  pendingRemoveIndex: null,
  lastOrder: null,
  toastMessage: ""
};

let splashTimers = [];
let toastTimer = null;

function formatRp(amount) {
  return "Rp " + Number(amount || 0).toLocaleString("id-ID");
}

function showToast(msg) {
  state.toastMessage = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    state.toastMessage = "";
    render();
  }, 1800);
  render();
}

function clearSplashTimers() {
  splashTimers.forEach((t) => clearTimeout(t));
  splashTimers = [];
}

function startSplashSequence() {
  clearSplashTimers();
  state.screen = "splash";
  state.splashStep = 1;
  render();

  splashTimers.push(setTimeout(() => { state.splashStep = 2; render(); }, 450));
  splashTimers.push(setTimeout(() => { state.splashStep = 3; render(); }, 900));
  splashTimers.push(setTimeout(() => { state.splashStep = 4; render(); }, 1350));
  splashTimers.push(setTimeout(() => { state.splashStep = 5; render(); }, 1800));
  splashTimers.push(setTimeout(() => {
    if (state.screen === "splash") {
      state.screen = "signup";
      render();
    }
  }, 2550));
}

function getCartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function getCartSubtotal() {
  return state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
}

function getCurrentCustomUnitPrice() {
  if (!state.selectedItem) return 0;
  const toppingsSum = state.custom.toppings.reduce((acc, tId) => {
    const found = TOPPINGS.find((t) => t.id === tId);
    return acc + (found ? found.price : 0);
  }, 0);
  return state.selectedItem.price + toppingsSum;
}

function openProductDetail(item) {
  state.selectedItem = item;
  state.custom = {
    tempIndex: 0,
    size: "Regular",
    beans: "House Blend (Nutty)",
    sweetness: "No Sugar",
    toppings: [],
    notes: "",
    qty: 1
  };
  state.screen = "detail";
  render();
}

function renderSplash() {
  const step = state.splashStep;
  const emblemPosClass =
    step === 1 ? "pos-top" : step === 2 ? "pos-center" : "pos-left";
  const showBrandRow = step >= 3;
  const brandOpacity = step === 3 ? 0.45 : step === 4 ? 0.75 : 1;

  return `
    <div class="screen splash-screen" onclick="skipSplash()">
      <div class="splash-stage">
        <div class="splash-brand-row ${showBrandRow ? "visible" : ""}" style="opacity:${showBrandRow ? brandOpacity : 0}">
          <div class="splash-divider"></div>
          <img
            src="${ASSETS_DIR}logo-text.png"
            alt="Safari Garage"
            class="splash-wordmark-img"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
          />
          <div class="splash-wordmark-fallback" style="display:none;">SAFARI<br/>GARAGE</div>
        </div>
        <div class="splash-emblem-wrap ${emblemPosClass}">
          <img
            src="${ASSETS_DIR}logo-emblem.png"
            alt="Safari Garage Emblem"
            class="splash-logo-img"
            onerror="this.outerHTML='<div class=\'badge-circle\'>SG</div>';"
          />
        </div>
      </div>
      <div class="splash-skip-hint">Tap untuk lanjut</div>
    </div>
  `;
}

function renderSignUp() {
  return `
    <div class="screen signup-screen">
      <div class="signup-card">
        <div class="signup-logo-box">
          <img
            src="${ASSETS_DIR}mockup-logo.png"
            alt="Safari Garage"
            class="signup-logo-img"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
          />
          <div class="signup-brand-title" style="display:none;">SAFARI<br/>GARAGE</div>
        </div>
        <div class="signup-brand-title">SAFARI GARAGE</div>
        <div class="signup-subtitle">Dine-In Table Registration</div>

        <div class="signup-field-group">
          <label class="signup-label" for="guestNameInput">Name :</label>
          <div class="signup-input-wrap">
            <input
              id="guestNameInput"
              class="signup-input"
              type="text"
              placeholder="Masukkan nama Anda"
              value="${escapeAttr(state.guestName)}"
              oninput="onNameInput(this.value)"
            />
            <div class="signup-underline"></div>
          </div>
        </div>

        <div class="signup-field-group">
          <label class="signup-label" for="tableNumberInput">Table Number :</label>
          <div class="signup-input-wrap">
            <input
              id="tableNumberInput"
              class="signup-input"
              type="text"
              placeholder="Contoh: 04 atau Table 4"
              value="${escapeAttr(state.tableNumber)}"
              oninput="onTableInput(this.value)"
            />
            <div class="signup-underline"></div>
          </div>
        </div>

        <div id="signupError" class="signup-error"></div>

        <button type="button" class="signup-btn" onclick="submitTableSignUp()">Confirm</button>
      </div>
    </div>
  `;
}

function renderHomeMenu() {
  const items = MENU_DATA[state.activeCategory] || [];
  const totalCount = getCartCount();
  const subtotal = getCartSubtotal();

  return `
    <div class="screen">
      <div class="menu-scroll-area">
        <div class="hero-banner" style="background-image: url('${ASSETS_DIR}hero-banner.png');">
          <div class="hero-scrim">
            <div class="hero-est">EST. COFFEE &amp; BAKEHOUSE</div>
            <img
              src="${ASSETS_DIR}mockup-logo.png"
              alt="Safari Garage"
              class="hero-logo-img"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
            />
            <div class="hero-title-fallback" style="display:none;">SAFARI<br/>GARAGE</div>
            <div class="hero-status-pill">
              <span class="dot-green"></span>
              <span>Open Today</span>
              <span class="dot-sep"></span>
              <span>07.00 - 22.00</span>
            </div>
          </div>
        </div>

        <div class="menu-sheet">
          <div class="menu-header-row">
            <h1 class="menu-heading">OUR MENU</h1>
            <span class="menu-count-badge">${items.length} Items</span>
          </div>
          <p class="menu-subcaption">handcrafted coffee &amp; freshly baked pastries</p>

          <div class="category-switch" role="tablist">
            <button
              type="button"
              class="category-btn ${state.activeCategory === "Coffee" ? "active" : ""}"
              onclick="selectCategory('Coffee')"
            >Coffee</button>
            <button
              type="button"
              class="category-btn ${state.activeCategory === "Bakery" ? "active" : ""}"
              onclick="selectCategory('Bakery')"
            >Bakery</button>
          </div>

          <div class="menu-list">
            ${items.map((item) => `
              <button type="button" class="menu-item-card" onclick="openById('${item.id}')">
                <img
                  src="${item.image}"
                  alt="${escapeAttr(item.name)}"
                  class="menu-thumb"
                  onerror="this.src='${ASSETS_DIR}placeholder-food.png';"
                />
                <div class="menu-item-body">
                  <div>
                    <div class="menu-item-top">
                      <span class="menu-item-name">${escapeHtml(item.name)}</span>
                      <span class="menu-item-price">${formatRp(item.price)}</span>
                    </div>
                    <p class="menu-item-desc">${escapeHtml(item.shortDesc)}</p>
                  </div>
                  <div class="menu-item-bottom">
                    <span class="menu-tag-pill">${escapeHtml(item.tag)}</span>
                    <span class="menu-detail-link">Detail &rsaquo;</span>
                  </div>
                </div>
              </button>
            `).join("")}
          </div>
        </div>
      </div>

      <div class="fixed-bottom-bar" onclick="goToCheckout()">
        <div class="cart-bar-left">
          <div class="cart-count-box">${totalCount}</div>
          <span class="cart-bar-label">Selected Items</span>
        </div>
        <div class="cart-bar-right">
          <span>${formatRp(subtotal)}</span>
          <span class="cart-arrow">&rsaquo;</span>
        </div>
      </div>
    </div>
  `;
}

function renderProductDetail() {
  const item = state.selectedItem;
  if (!item) return renderHomeMenu();

  const unitTotal = getCurrentCustomUnitPrice() * state.custom.qty;
  const tempPercent = state.custom.tempIndex === 0 ? 12 : state.custom.tempIndex === 1 ? 50 : 90;

  return `
    <div class="screen">
      <div class="detail-scroll-area">
        <div class="detail-hero-wrap">
          <button type="button" class="back-pill-btn" onclick="backToMenu()">
            <span>&lsaquo;</span>
            <span>Back</span>
          </button>
          <img
            src="${item.image}"
            alt="${escapeAttr(item.name)}"
            class="detail-hero-img"
            onerror="this.src='${ASSETS_DIR}placeholder-food.png';"
          />
        </div>

        <div class="detail-sheet">
          <div class="detail-title-banner">
            <span class="detail-product-name">${escapeHtml(item.name)}</span>
            <span class="detail-type-badge">${escapeHtml(item.badgeType)}</span>
          </div>

          <div class="detail-sub-label">${escapeHtml(item.subLabel)}</div>

          <div class="detail-price-row">
            <div class="detail-price-left">
              <span class="detail-price-now">${formatRp(item.price)}</span>
              <span class="detail-price-strike">${Number(item.strikePrice).toLocaleString("id-ID")}</span>
            </div>
            <div class="detail-meta-pills">
              <span class="detail-meta-pill">&#9733; <strong>${item.rating}</strong></span>
              <span class="detail-meta-pill">${item.kcal}</span>
            </div>
          </div>

          <p class="detail-desc">${escapeHtml(item.fullDesc)}</p>
          <div class="detail-divider"></div>

          ${item.isCoffee ? `
            <div class="temp-box">
              <div class="section-heading-line">
                <span class="section-heading-title">SERVE TEMPERATURE</span>
                <span class="section-heading-hint">*Slide to adjust</span>
              </div>
              <div class="temp-labels">
                ${TEMPS.map((t, idx) => `
                  <button
                    type="button"
                    class="temp-label-btn ${state.custom.tempIndex === idx ? "active" : ""}"
                    onclick="setTemp(${idx})"
                  >${t}</button>
                `).join("")}
              </div>
              <div class="temp-track-wrap">
                <div class="temp-rail">
                  <div class="temp-fill" style="width:${tempPercent}%;"></div>
                  <div class="temp-ticks">
                    <span class="temp-tick"></span>
                    <span class="temp-tick"></span>
                    <span class="temp-tick"></span>
                  </div>
                </div>
              </div>
              <input
                type="range"
                min="0"
                max="2"
                step="1"
                value="${state.custom.tempIndex}"
                class="temp-slider"
                oninput="setTemp(Number(this.value))"
                aria-label="Serve Temperature"
              />
            </div>

            <div class="option-block">
              <div class="section-heading-line">
                <span class="section-heading-title">CUP SIZE</span>
                <span class="section-heading-hint">*tap to select</span>
              </div>
              <div class="two-col-grid">
                <button
                  type="button"
                  class="choice-card ${state.custom.size === "Regular" ? "selected" : ""}"
                  onclick="setSize('Regular')"
                >
                  <span class="choice-title">REGULAR</span>
                  <span class="choice-sub">12 oz (355 ml)</span>
                </button>
                <button
                  type="button"
                  class="choice-card ${state.custom.size === "Large" ? "selected" : ""}"
                  onclick="setSize('Large')"
                >
                  <span class="choice-title">LARGE</span>
                  <span class="choice-sub">16 oz (473 ml)</span>
                </button>
              </div>
            </div>

            <div class="option-block">
              <div class="section-heading-line">
                <span class="section-heading-title">COFFEE BEANS</span>
                <span class="section-heading-hint">*tap to select</span>
              </div>
              <div class="two-col-grid">
                <button
                  type="button"
                  class="choice-card ${state.custom.beans === "House Blend (Nutty)" ? "selected" : ""}"
                  onclick="setBeans('House Blend (Nutty)')"
                >
                  <span class="choice-title">House Blend (Nutty)</span>
                </button>
                <button
                  type="button"
                  class="choice-card ${state.custom.beans === "Full Arabica (Fruity)" ? "selected" : ""}"
                  onclick="setBeans('Full Arabica (Fruity)')"
                >
                  <span class="choice-title">Full Arabica (Fruity)</span>
                </button>
              </div>
            </div>

            <div class="option-block">
              <div class="section-heading-line">
                <span class="section-heading-title">SWEETNESS LEVEL</span>
                <span class="section-heading-hint">*tap to select</span>
              </div>
              <div class="three-col-grid">
                ${["No Sugar", "Less Sugar", "Normal"].map((lvl) => `
                  <button
                    type="button"
                    class="choice-card ${state.custom.sweetness === lvl ? "selected" : ""}"
                    onclick="setSweetness('${lvl}')"
                  >
                    <span class="choice-title">${lvl}</span>
                  </button>
                `).join("")}
              </div>
            </div>

            <div class="option-block">
              <div class="section-heading-line">
                <span class="section-heading-title">EXTRA TOPPINGS</span>
              </div>
              <div class="toppings-list">
                ${TOPPINGS.map((top) => {
                  const checked = state.custom.toppings.includes(top.id);
                  return `
                    <button
                      type="button"
                      class="topping-row ${checked ? "checked" : ""}"
                      onclick="toggleTopping('${top.id}')"
                    >
                      <span class="topping-left">
                        <span class="topping-checkbox">${checked ? "&#10003;" : ""}</span>
                        <span class="topping-name">${top.label}</span>
                      </span>
                      <span class="topping-price">+ ${formatRp(top.price)}</span>
                    </button>
                  `;
                }).join("")}
              </div>
            </div>
          ` : `
            <div class="option-block">
              <div class="section-heading-line">
                <span class="section-heading-title">SERVING STYLE</span>
                <span class="section-heading-hint">*tap to select</span>
              </div>
              <div class="two-col-grid">
                <button
                  type="button"
                  class="choice-card ${state.custom.tempIndex === 1 ? "selected" : ""}"
                  onclick="setTemp(1)"
                >
                  <span class="choice-title">WARM SERVED</span>
                  <span class="choice-sub">Freshly warmed</span>
                </button>
                <button
                  type="button"
                  class="choice-card ${state.custom.tempIndex === 0 ? "selected" : ""}"
                  onclick="setTemp(0)"
                >
                  <span class="choice-title">ROOM / CLASSIC</span>
                  <span class="choice-sub">Original texture</span>
                </button>
              </div>
            </div>
          `}

          <div class="option-block">
            <div class="section-heading-line">
              <span class="section-heading-title">NOTES FOR BARISTA</span>
            </div>
            <textarea
              class="notes-textarea"
              placeholder="*tap in here to write notes"
              oninput="setNotes(this.value)"
            >${escapeHtml(state.custom.notes)}</textarea>
          </div>
        </div>
      </div>

      <div class="add-order-bar">
        <div class="qty-stepper">
          <button type="button" class="qty-btn" onclick="changeCustomQty(-1)" aria-label="Kurangi jumlah">&minus;</button>
          <span class="qty-val">${state.custom.qty}</span>
          <button type="button" class="qty-btn" onclick="changeCustomQty(1)" aria-label="Tambah jumlah">+</button>
        </div>
        <button type="button" class="add-order-cta" onclick="addCustomizedToCart()">
          <span class="add-order-text">Add to order :</span>
          <span class="add-order-price-pill">${formatRp(unitTotal)}</span>
        </button>
      </div>
    </div>
  `;
}

function renderCheckout() {
  const totalCount = getCartCount();
  const subtotal = getCartSubtotal();
  const tax = 0;
  const totalTagihan = subtotal + tax;
  const displayTable = state.tableNumber.trim() ? state.tableNumber.trim() : "Table 04";

  return `
    <div class="screen">
      <div class="fixed-top-header">
        <button type="button" class="back-pill-btn" style="position:static;" onclick="backToMenu()">
          <span>&lsaquo;</span>
          <span>Back</span>
        </button>
        <div class="checkout-header-center">
          <span class="checkout-brand-micro">SAFARI GARAGE</span>
          <h1 class="checkout-title">CHECK OUT</h1>
        </div>
        <span class="table-pill-badge">${escapeHtml(displayTable)}</span>
      </div>

      <div class="checkout-scroll-area">
        <div class="checkout-section-head">
          <h2 class="checkout-section-title">order summary</h2>
          <span class="checkout-meta-line">${totalCount} items &bull; dine in</span>
        </div>

        <div class="summary-card">
          ${state.cart.length === 0 ? `
            <div class="summary-empty">Keranjang masih kosong (0 item). Silakan pilih menu terlebih dahulu.</div>
          ` : `
            ${state.cart.map((entry, idx) => `
              <div class="summary-item-row">
                <div class="summary-item-left">
                  <button
                    type="button"
                    class="remove-item-btn"
                    title="Hapus item"
                    onclick="promptRemoveItem(${idx})"
                  >&minus;</button>
                  <span class="qty-mini-badge">${entry.qty}x</span>
                  <div>
                    <div class="summary-item-title">${escapeHtml(entry.name)}</div>
                    <div class="summary-item-spec">${escapeHtml(entry.specText)}</div>
                  </div>
                </div>
                <span class="summary-item-price">${formatRp(entry.unitPrice * entry.qty)}</span>
              </div>
            `).join("")}
          `}

          <div class="summary-hr"></div>
          <div class="summary-calc-row">
            <span>Subtotal</span>
            <span>${formatRp(subtotal)}</span>
          </div>
          <div class="summary-calc-row">
            <span>Value Added Tax</span>
            <span>${formatRp(tax)}</span>
          </div>
          <div class="summary-hr"></div>
          <div class="summary-total-row">
            <span style="font-size:10px;">Total Tagihan</span>
            <span style="font-size:12px;">${formatRp(totalTagihan)}</span>
          </div>
        </div>

        <h2 class="checkout-section-title">Payment Method</h2>
        <p class="checkout-subnote">*choose a payment method that's convenient for you</p>

        <!-- QRIS Card -->
        <div class="payment-card" onclick="selectPaymentMethod('QRIS')">
          <div class="payment-card-header">
            <div class="payment-card-left">
              <div class="payment-icon-box">&#9635;</div>
              <div>
                <div class="payment-title-line">
                  <span class="payment-title">QRIS</span>
                  <span class="payment-badge">instant</span>
                </div>
                <div class="payment-sub">Scan &amp; instantly (GoPay, OVO, Dana, BCA, dll)</div>
              </div>
            </div>
            <span class="radio-circle ${state.paymentMethod === "QRIS" ? "checked" : ""}"></span>
          </div>

          ${state.paymentMethod === "QRIS" ? `
            <div class="qris-panel" onclick="event.stopPropagation()">
              <div class="qris-box">
                <img
                  src="${ASSETS_DIR}qr-code.png"
                  alt="QRIS Code"
                  class="qris-img"
                  onerror="this.outerHTML='<div style=\'font-weight:800;font-size:12px;color:#2C1810;\'>QRIS SAFARI GARAGE</div>';"
                />
              </div>
              <p class="qris-caption">
                Scan kode QR di atas menggunakan aplikasi E-wallet atau mobile banking Anda yang bernilai ${formatRp(totalTagihan)}
              </p>
              <button type="button" class="download-qris-btn" onclick="downloadQris()">
                &#8681; Download QRIS
              </button>
            </div>
          ` : ""}
        </div>

        <!-- Cash Card -->
        <div class="payment-card" onclick="selectPaymentMethod('Cash')">
          <div class="payment-card-header">
            <div class="payment-card-left">
              <div class="payment-icon-box">&#128181;</div>
              <div>
                <div class="payment-title-line">
                  <span class="payment-title">Cash</span>
                  <span class="payment-badge" style="color:#626262;">(pay to waiters)</span>
                </div>
                <div class="payment-sub">pay cash directly at your table</div>
              </div>
            </div>
            <span class="radio-circle ${state.paymentMethod === "Cash" ? "checked" : ""}"></span>
          </div>

          ${state.paymentMethod === "Cash" ? `
            <div class="cash-panel" onclick="event.stopPropagation()">
              <div class="cash-condition-heading">choose your cash condition :</div>

              <div class="cash-option-box" onclick="setCashType('exact')">
                <div class="cash-option-top">
                  <span class="radio-circle ${state.cashType === "exact" ? "checked" : ""}"></span>
                  <div>
                    <div class="cash-option-title">Uang Pas (Exact Amount)</div>
                    <div class="cash-option-desc">
                      Siapkan uang pas senilai ${formatRp(totalTagihan)}. Waiters akan menuju ke table anda untuk menerima pembayaran uang pas anda.
                    </div>
                  </div>
                </div>
              </div>

              <div class="cash-option-box change-box" onclick="setCashType('change')">
                <div class="cash-option-top">
                  <span class="radio-circle ${state.cashType === "change" ? "checked" : ""}"></span>
                  <div>
                    <div class="cash-option-title">Uang Tidak Pas (butuh kembalian)</div>
                    <div class="cash-option-desc">
                      Tulis nominal uang agar waiters membawakan kembalian kepada anda :
                    </div>
                  </div>
                </div>
                <input
                  type="text"
                  class="cash-change-input"
                  placeholder="write here....."
                  value="${escapeAttr(state.cashChangeAmount)}"
                  onfocus="setCashType('change')"
                  oninput="setCashChangeAmount(this.value)"
                />
              </div>
            </div>
          ` : ""}
        </div>
      </div>

      <div class="confirm-bottom-bar">
        <div class="total-payment-stack">
          <span class="total-payment-label">TOTAL PAYMENT</span>
          <span class="total-payment-val">${formatRp(totalTagihan)}</span>
        </div>
        <button type="button" class="confirm-order-btn" onclick="confirmOrder()">Confirm Order</button>
      </div>

      ${renderRemoveModal()}
    </div>
  `;
}

function renderRemoveModal() {
  if (state.pendingRemoveIndex === null) return "";
  const target = state.cart[state.pendingRemoveIndex];
  if (!target) return "";

  return `
    <div class="modal-backdrop" onclick="cancelRemoveItem()">
      <div class="remove-modal-card" onclick="event.stopPropagation()">
        <div>
          <div class="remove-modal-title">Are you sure to remove this :</div>
          <div class="remove-modal-item">${target.qty}x ${escapeHtml(target.name)}</div>
        </div>
        <div class="remove-modal-actions">
          <button type="button" class="modal-choice-btn" onclick="cancelRemoveItem()">Hell Nah</button>
          <div class="modal-v-divider"></div>
          <button type="button" class="modal-choice-btn" onclick="confirmRemoveItem()">Yes sirr..</button>
        </div>
      </div>
    </div>
  `;
}

function renderConfirmed() {
  const order = state.lastOrder || {
    orderNo: "#ID-000-01",
    table: "Table 04",
    totalPaid: 0,
    method: "QRIS"
  };

  return `
    <div class="screen">
      <div class="confirm-screen">
        <div class="confirm-brand-top">SAFARI<br/>GARAGE</div>
        <img
          src="${ASSETS_DIR}badge.png"
          alt="Order Confirmed"
          class="badge-img"
          onerror="this.outerHTML='<div class=\'badge-circle\'>&#10003;</div>';"
        />
        <div class="confirm-thanks">Thank You So Much...</div>
        <p class="confirm-desc">Your order is being prepared and will be delivered to your table soon</p>

        <div class="receipt-card">
          <div class="receipt-row-top">
            <span>Order No : <strong>${escapeHtml(order.orderNo)}</strong></span>
            <span><strong>${escapeHtml(order.table)}</strong></span>
          </div>
          <div class="receipt-row-paid">
            <span>Total Paid</span>
            <span>${formatRp(order.totalPaid)}</span>
          </div>
          <div class="receipt-method-box">
            <span class="receipt-method-left">Metode : ${escapeHtml(order.method)}</span>
            <span class="receipt-status-done">Done</span>
          </div>
          <div class="receipt-sign-1">Thank you for visiting Safari Garage</div>
          <div class="receipt-sign-2">hope you enjoy the coffee nicely and the place comfortably</div>
        </div>
      </div>

      <button type="button" class="back-menu-btn" onclick="backToMenuFromReceipt()">
        Back to Menupage
      </button>
    </div>
  `;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, "&#39;");
}

/* Event Handlers */
function skipSplash() {
  clearSplashTimers();
  state.screen = "signup";
  render();
}

function onNameInput(val) {
  state.guestName = val;
}

function onTableInput(val) {
  state.tableNumber = val;
}

function submitTableSignUp() {
  const errEl = document.getElementById("signupError");
  if (!state.guestName.trim() || !state.tableNumber.trim()) {
    if (errEl) errEl.textContent = "Harap isi Name dan Table Number terlebih dahulu.";
    return;
  }
  if (errEl) errEl.textContent = "";
  state.screen = "home";
  render();
}

function selectCategory(cat) {
  state.activeCategory = cat;
  render();
}

function openById(id) {
  const all = [...MENU_DATA.Coffee, ...MENU_DATA.Bakery];
  const found = all.find((x) => x.id === id);
  if (found) openProductDetail(found);
}

function backToMenu() {
  state.screen = "home";
  render();
}

function setTemp(idx) {
  state.custom.tempIndex = idx;
  render();
}

function setSize(sz) {
  state.custom.size = sz;
  render();
}

function setBeans(b) {
  state.custom.beans = b;
  render();
}

function setSweetness(s) {
  state.custom.sweetness = s;
  render();
}

function toggleTopping(id) {
  const exists = state.custom.toppings.includes(id);
  if (exists) {
    state.custom.toppings = state.custom.toppings.filter((x) => x !== id);
  } else {
    state.custom.toppings.push(id);
  }
  render();
}

function setNotes(val) {
  state.custom.notes = val;
}

function changeCustomQty(delta) {
  const next = state.custom.qty + delta;
  if (next >= 1) {
    state.custom.qty = next;
    render();
  }
}

function addCustomizedToCart() {
  const item = state.selectedItem;
  if (!item) return;
  const unitPrice = getCurrentCustomUnitPrice();
  const tempName = TEMPS[state.custom.tempIndex] || "Hot";
  const parts = item.isCoffee
    ? [tempName.toLowerCase(), state.custom.size.toLowerCase(), state.custom.sweetness.toLowerCase(), state.custom.beans]
    : [tempName.toLowerCase() + " served"];
  if (state.custom.toppings.length > 0) {
    parts.push("+" + state.custom.toppings.length + " topping");
  }
  if (state.custom.notes.trim()) {
    parts.push("note: " + state.custom.notes.trim());
  }

  state.cart.push({
    id: item.id,
    name: item.name,
    unitPrice,
    qty: state.custom.qty,
    specText: parts.join(" - ")
  });

  state.screen = "home";
  showToast(`${state.custom.qty}x ${item.name} ditambahkan ke keranjang`);
}

function goToCheckout() {
  if (getCartCount() === 0) {
    showToast("Keranjang masih 0 item. Pilih menu dulu.");
    return;
  }
  state.screen = "checkout";
  render();
}

function selectPaymentMethod(method) {
  state.paymentMethod = state.paymentMethod === method ? null : method;
  render();
}

function setCashType(type) {
  state.cashType = type;
  render();
}

function setCashChangeAmount(val) {
  state.cashChangeAmount = val;
}

function downloadQris() {
  showToast("QRIS Safari Garage siap dipindai / disimpan.");
}

function promptRemoveItem(idx) {
  state.pendingRemoveIndex = idx;
  render();
}

function cancelRemoveItem() {
  state.pendingRemoveIndex = null;
  render();
}

function confirmRemoveItem() {
  if (state.pendingRemoveIndex !== null) {
    state.cart.splice(state.pendingRemoveIndex, 1);
    state.pendingRemoveIndex = null;
    if (state.cart.length === 0) {
      state.screen = "home";
    }
    render();
  }
}

function confirmOrder() {
  if (getCartCount() === 0) {
    showToast("Tidak ada item di keranjang.");
    return;
  }
  if (!state.paymentMethod) {
    showToast("Pilih metode pembayaran (QRIS atau Cash) dulu.");
    return;
  }

  const rawTable = state.tableNumber.trim() || "04";
  const formattedTable = /^table/i.test(rawTable)
    ? rawTable
    : `Table ${rawTable.padStart(2, "0")}`;

  state.lastOrder = {
    orderNo: "#ID-000-01",
    table: formattedTable,
    totalPaid: getCartSubtotal(),
    method: state.paymentMethod
  };

  state.cart = [];
  state.paymentMethod = null;
  state.screen = "confirmed";
  render();
}

function backToMenuFromReceipt() {
  state.screen = "home";
  render();
}

function render() {
  const app = document.getElementById("app");
  if (!app) return;

  let html = "";
  switch (state.screen) {
    case "splash":
      html = renderSplash();
      break;
    case "signup":
      html = renderSignUp();
      break;
    case "detail":
      html = renderProductDetail();
      break;
    case "checkout":
      html = renderCheckout();
      break;
    case "confirmed":
      html = renderConfirmed();
      break;
    case "home":
    default:
      html = renderHomeMenu();
      break;
  }

  if (state.toastMessage) {
    html += `<div class="toast-banner">${escapeHtml(state.toastMessage)}</div>`;
  }

  app.innerHTML = html;
}

document.addEventListener("DOMContentLoaded", () => {
  startSplashSequence();
});
