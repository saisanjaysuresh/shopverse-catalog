/* ==========================================================================
   Mock Database / Fallback Product Data
   ========================================================================== */
const PRODUCTS_DB = [
  {
    id: 1,
    title: "VaporSound Wireless Noise-Cancelling Headphones",
    price: 189.99,
    category: "electronics",
    rating: { rate: 4.8, count: 124 },
    description: "Immerse yourself in pure audio bliss. Featuring hybrid active noise cancellation (ANC), premium 40mm drivers, and up to 45 hours of battery life, the VaporSound provides comfortable, high-fidelity listening all day long.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 2,
    title: "AeroPulse Sleek Smart Watch v3",
    price: 129.50,
    category: "electronics",
    rating: { rate: 4.5, count: 86 },
    description: "Track your health and stay connected in style. The AeroPulse features a vibrant AMOLED always-on display, heart rate tracking, blood oxygen monitors, 20+ sports modes, and water resistance up to 50 meters.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 3,
    title: "KeyPro Mech Tactile Backlit Keyboard",
    price: 95.00,
    category: "electronics",
    rating: { rate: 4.7, count: 210 },
    description: "Engineered for speed, durability, and satisfying feel. Features hot-swappable tactile brown switches, premium double-shot PBT keycaps, customizable RGB backlighting, and a solid aircraft-grade aluminum top plate.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 4,
    title: "TitanWave Portable Rugged Bluetooth Speaker",
    price: 64.99,
    category: "electronics",
    rating: { rate: 4.2, count: 64 },
    description: "Take the party anywhere. The TitanWave delivers surprisingly big audio and punchy bass from a compact, IPX7 waterproof package. Features 15 hours of playtime and built-in powerbank to charge your devices.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 5,
    title: "Aura 18K Gold Plated Chain Necklace",
    price: 145.00,
    category: "jewelery",
    rating: { rate: 4.9, count: 42 },
    description: "Elevate your daily outfits. Crafted in recycled sterling silver and heavily plated in glowing 18K yellow gold, this classic herringbone chain catches the light beautifully and is designed for layering or wearing solo.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 6,
    title: "Lumia Sterling Silver Nesting Ring Set",
    price: 78.00,
    category: "jewelery",
    rating: { rate: 4.6, count: 98 },
    description: "A gorgeous set of three nesting rings featuring hand-set round cubic zirconia accents in solid 925 sterling silver. Wear them stacked together or spread across fingers for a modern, customized look.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 7,
    title: "Solitaire Diamond Stud Earrings (Replica)",
    price: 110.00,
    category: "jewelery",
    rating: { rate: 4.4, count: 35 },
    description: "Timeless and sparkling. These classic studs feature lab-created round brilliant-cut diamonds (total weight 1.0ct equivalent) set in secure four-prong baskets of sterling silver with secure friction backs.",
    image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 8,
    title: "Nomad Heritage Denim Trucker Jacket",
    price: 85.00,
    category: "men's clothing",
    rating: { rate: 4.6, count: 180 },
    description: "An absolute wardrobe essential. Made from thick, heavy-duty 100% cotton denim, this trucker jacket features classic button closures, adjustable waist tabs, chest pockets, and gets softer with every wash.",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 9,
    title: "Urban Fit Premium Organic Cotton Tee",
    price: 28.00,
    category: "men's clothing",
    rating: { rate: 4.3, count: 320 },
    description: "The perfect tee exists. Fabricated from 100% organic long-staple combed cotton for supreme comfort and breathability. Features a classic crew neck, tailored modern fit, and durable double-needle stitching.",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 10,
    title: "Interceptor Leather Bomber Jacket",
    price: 220.00,
    category: "men's clothing",
    rating: { rate: 4.8, count: 77 },
    description: "Bold style meets ultimate durability. Made from ultra-soft, premium full-grain black leather with heavy-duty metal zippers, comfortable ribbed knit collar and cuffs, and multiple convenient interior storage pockets.",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 11,
    title: "Flora French Linen Summer Dress",
    price: 92.00,
    category: "women's clothing",
    rating: { rate: 4.7, count: 115 },
    description: "Effortlessly breezy and elegant. Crafted from high-grade French flax linen, this midi dress features a flattering square neckline, adjustable tie straps, smocked back panel, and convenient deep side seam pockets.",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 12,
    title: "CozyCloud Oversized Cable Knit Sweater",
    price: 68.50,
    category: "women's clothing",
    rating: { rate: 4.4, count: 154 },
    description: "Like wrapping yourself in a warm cloud. This chunky knit sweater features a classic cable pattern, high mock-neck collar, drop shoulders, and a relaxed cozy fit. Made from a soft, non-scratchy wool-cotton blend.",
    image: "https://images.unsplash.com/photo-1574169208507-84376144848b?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 13,
    title: "High-Rise Sculpt Stretch Denim",
    price: 79.99,
    category: "women's clothing",
    rating: { rate: 4.5, count: 240 },
    description: "Premium denim engineered to flatter. Features an ultra-comfortable high-rise waistband, recovery-stretch technology that holds its shape all day, a classic skinny leg, and double-reinforced back pockets.",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop&q=80"
  }
];

/* ==========================================================================
   Central Application Store (State Management)
   ========================================================================== */
const AppStore = {
  products: [],
  cart: [],
  theme: "light",
  activeCategory: "all",
  searchQuery: "",
  sortBy: "default",
  couponApplied: null,

  init() {
    // 1. Initialize Theme
    const storedTheme = localStorage.getItem("app_theme") || "light";
    this.setTheme(storedTheme);

    // 2. Initialize Cart
    const storedCart = localStorage.getItem("app_cart");
    if (storedCart) {
      try {
        this.cart = JSON.parse(storedCart);
      } catch (e) {
        this.cart = [];
      }
    }
    
    // 3. Load active coupon if saved
    const storedCoupon = localStorage.getItem("app_coupon");
    if (storedCoupon) {
      this.couponApplied = JSON.parse(storedCoupon);
    }

    this.updateCartBadge();
  },

  // Theme Handlers
  setTheme(theme) {
    this.theme = theme;
    localStorage.setItem("app_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  },

  toggleTheme() {
    const nextTheme = this.theme === "light" ? "dark" : "light";
    this.setTheme(nextTheme);
  },

  // Cart Operations
  saveCart() {
    localStorage.setItem("app_cart", JSON.stringify(this.cart));
    this.updateCartBadge();
  },

  addToCart(productId, quantity = 1, silent = false) {
    const id = parseInt(productId);
    const existingItem = this.cart.find(item => item.id === id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.cart.push({ id, quantity });
    }

    this.saveCart();

    if (!silent) {
      const product = this.getProductById(id);
      showToast(`Added ${product ? product.title : 'item'} to cart!`, "success");
      
      // Animate the cart button wrapper
      const cartIcon = document.querySelector(".cart-icon-wrapper");
      if (cartIcon) {
        cartIcon.classList.remove("cart-bounce");
        void cartIcon.offsetWidth; // Trigger reflow
        cartIcon.classList.add("cart-bounce");
      }
    }
  },

  removeFromCart(productId) {
    const id = parseInt(productId);
    this.cart = this.cart.filter(item => item.id !== id);
    this.saveCart();
    const product = this.getProductById(id);
    showToast(`Removed ${product ? product.title : 'item'} from cart.`, "info");
  },

  updateCartQuantity(productId, quantity) {
    const id = parseInt(productId);
    const item = this.cart.find(item => item.id === id);
    if (item) {
      item.quantity = Math.max(1, Math.min(99, quantity));
      this.saveCart();
    }
  },

  clearCart() {
    this.cart = [];
    this.couponApplied = null;
    localStorage.removeItem("app_coupon");
    this.saveCart();
  },

  updateCartBadge() {
    const totalCount = this.cart.reduce((sum, item) => sum + item.quantity, 0);
    const badges = document.querySelectorAll(".cart-count");
    badges.forEach(badge => {
      badge.textContent = totalCount;
      badge.style.display = totalCount > 0 ? "flex" : "none";
    });
  },

  // Product Helper Methods
  getProductById(id) {
    return this.products.find(p => p.id === parseInt(id));
  },

  async loadProducts() {
    try {
      // Try to fetch from public Fake Store API
      const response = await fetch("https://fakestoreapi.com/products");
      if (!response.ok) throw new Error("API Network response was not ok");
      const apiProducts = await response.json();
      
      // Map and merge API results with our custom products to build a robust database
      // FakeStore API is great but occasionally slow or missing description text
      // Let's filter duplicates and map details properly
      this.products = apiProducts.map(p => ({
        id: p.id,
        title: p.title,
        price: p.price,
        category: p.category,
        description: p.description,
        image: p.image,
        rating: p.rating || { rate: 4.2, count: 50 }
      }));
      
      // Add local ones that don't collide or override
      PRODUCTS_DB.forEach(localProd => {
        if (!this.products.some(p => p.title.toLowerCase() === localProd.title.toLowerCase())) {
          // Add custom offsets to IDs so they are unique
          localProd.id = this.products.length + 100;
          this.products.push(localProd);
        }
      });

    } catch (error) {
      console.warn("API load failed, falling back to offline database:", error);
      // Failover elegantly to local high-fidelity database
      this.products = [...PRODUCTS_DB];
    }
  },

  getFilteredProducts() {
    return this.products
      .filter(product => {
        // Category Filter
        const matchesCategory = this.activeCategory === "all" || product.category.toLowerCase() === this.activeCategory.toLowerCase();
        
        // Search Filter
        const matchesSearch = product.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                              product.description.toLowerCase().includes(this.searchQuery.toLowerCase());
                              
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        // Sort Handlers
        if (this.sortBy === "price-asc") return a.price - b.price;
        if (this.sortBy === "price-desc") return b.price - a.price;
        if (this.sortBy === "rating-desc") return b.rating.rate - a.rating.rate;
        return 0; // Default sorting (no-op)
      });
  }
};

/* ==========================================================================
   Toast Notification Generator
   ========================================================================== */
function showToast(message, type = "success") {
  let stack = document.querySelector(".toast-stack");
  if (!stack) {
    stack = document.createElement("div");
    stack.className = "toast-stack";
    document.body.appendChild(stack);
  }

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;

  let icon = "✓";
  if (type === "error") icon = "✕";
  if (type === "info") icon = "ℹ";

  toast.innerHTML = `
    <div class="toast-icon">${icon}</div>
    <div class="toast-message">${message}</div>
    <div class="toast-progress"></div>
  `;

  stack.appendChild(toast);

  // Auto remove toast after 3 seconds
  setTimeout(() => {
    toast.classList.add("toast-remove");
    toast.addEventListener("animationend", () => {
      toast.remove();
      if (stack.children.length === 0) stack.remove();
    });
  }, 3000);
}

/* ==========================================================================
   Shared Components Markup Builders
   ========================================================================== */

// Star rating renderer helper
function getStarMarkup(rate) {
  const fullStars = Math.floor(rate);
  const halfStar = rate % 1 >= 0.5 ? 1 : 0;
  const emptyStars = 5 - fullStars - halfStar;
  
  let starsHtml = "";
  for (let i = 0; i < fullStars; i++) starsHtml += "★";
  if (halfStar) starsHtml += "☆"; // Let's use clean Unicode stars
  for (let i = 0; i < emptyStars; i++) starsHtml += "☆";
  return starsHtml;
}

// 1. Product Card Markup
function createProductCardMarkup(product) {
  const stars = getStarMarkup(product.rating.rate);
  return `
    <article class="product-card" data-id="${product.id}">
      <span class="product-card-badge">${product.category}</span>
      <button class="quick-view-overlay-btn" title="Quick View" aria-label="Quick View Product">🔍</button>
      <div class="product-card-img-wrapper">
        <img class="product-card-img" src="${product.image}" alt="${product.title}" loading="lazy">
      </div>
      <div class="product-card-content">
        <h3 class="product-card-title">${product.title}</h3>
        <div class="product-card-rating">
          <div class="rating-stars" aria-label="Rating: ${product.rating.rate} stars">${stars}</div>
          <span class="rating-count">(${product.rating.count})</span>
        </div>
        <p class="product-card-description">${product.description}</p>
        <div class="product-card-footer">
          <span class="product-card-price">$${product.price.toFixed(2)}</span>
          <button class="btn-cart add-to-cart-btn" aria-label="Add to cart">🛒</button>
        </div>
      </div>
    </article>
  `;
}

// 2. Details Modal Markup / Open Trigger
function openDetailsModal(product) {
  let modalOverlay = document.querySelector(".modal-overlay");
  if (!modalOverlay) {
    modalOverlay = document.createElement("div");
    modalOverlay.className = "modal-overlay";
    document.body.appendChild(modalOverlay);
  }

  const stars = getStarMarkup(product.rating.rate);
  modalOverlay.innerHTML = `
    <div class="modal-container" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button class="modal-close-btn" aria-label="Close modal">✕</button>
      <div class="modal-scroll-wrapper">
        <div class="modal-grid">
          <div class="modal-image-col">
            <img class="modal-image" src="${product.image}" alt="${product.title}">
          </div>
          <div class="modal-info-col">
            <span class="modal-category">${product.category}</span>
            <h2 class="modal-title" id="modal-title">${product.title}</h2>
            <div class="modal-rating-row">
              <div class="rating-stars">${stars}</div>
              <span class="rating-count">${product.rating.rate} / 5 (${product.rating.count} reviews)</span>
            </div>
            <div class="modal-price">$${product.price.toFixed(2)}</div>
            <p class="modal-description">${product.description}</p>
            <div class="modal-stock-badge">In Stock (Dispatches within 24h)</div>
            <div class="modal-action-row">
              <div class="quantity-selector">
                <button class="qty-btn dec-qty-btn" aria-label="Decrease quantity">−</button>
                <input class="qty-input modal-qty-input" type="number" value="1" min="1" max="99" aria-label="Quantity">
                <button class="qty-btn inc-qty-btn" aria-label="Increase quantity">+</button>
              </div>
              <button class="btn btn-primary modal-add-btn">Add to Cart 🛒</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Apply visual trigger
  setTimeout(() => modalOverlay.classList.add("active"), 10);

  // Close handlers
  const closeModal = () => {
    modalOverlay.classList.remove("active");
    // Wait for animation transition to complete
    setTimeout(() => modalOverlay.remove(), 300);
    document.removeEventListener("keydown", handleEscClose);
  };

  const handleEscClose = (e) => {
    if (e.key === "Escape") closeModal();
  };

  document.addEventListener("keydown", handleEscClose);
  modalOverlay.querySelector(".modal-close-btn").addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // Quantity controllers inside Modal
  const qtyInput = modalOverlay.querySelector(".modal-qty-input");
  const decBtn = modalOverlay.querySelector(".dec-qty-btn");
  const incBtn = modalOverlay.querySelector(".inc-qty-btn");

  decBtn.addEventListener("click", () => {
    qtyInput.value = Math.max(1, parseInt(qtyInput.value) - 1);
  });

  incBtn.addEventListener("click", () => {
    qtyInput.value = Math.min(99, parseInt(qtyInput.value) + 1);
  });

  qtyInput.addEventListener("change", () => {
    let val = parseInt(qtyInput.value);
    if (isNaN(val) || val < 1) val = 1;
    if (val > 99) val = 99;
    qtyInput.value = val;
  });

  // Add to Cart handler inside Modal
  modalOverlay.querySelector(".modal-add-btn").addEventListener("click", () => {
    const qty = parseInt(qtyInput.value);
    AppStore.addToCart(product.id, qty);
    closeModal();
  });
}

// 3. Render Skeleton Loaders
function renderSkeletons(parent, count = 4) {
  parent.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const skeleton = document.createElement("div");
    skeleton.className = "skeleton-card";
    skeleton.innerHTML = `
      <div class="skeleton-img skeleton-shimmer"></div>
      <div class="skeleton-badge skeleton-shimmer"></div>
      <div class="skeleton-title skeleton-shimmer"></div>
      <div class="skeleton-desc skeleton-shimmer"></div>
      <div class="skeleton-footer">
        <div class="skeleton-price skeleton-shimmer"></div>
        <div class="skeleton-btn skeleton-shimmer"></div>
      </div>
    `;
    parent.appendChild(skeleton);
  }
}

/* ==========================================================================
   Navigation Bar Responsive Interactions & Common Hook
   ========================================================================== */
function setupNavbarControllers() {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const themeToggle = document.querySelector(".theme-toggle");
  const header = document.querySelector(".header");

  // Mobile Hamburger menu Toggle
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    // Close menu when links are clicked
    navMenu.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });
  }

  // Theme Toggle Button
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      AppStore.toggleTheme();
    });
  }

  // Scroll effect on Header
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      header.classList.add("header-scrolled");
      header.style.boxShadow = "var(--shadow-md)";
    } else {
      header.classList.remove("header-scrolled");
      header.style.boxShadow = "none";
    }
  });
}

/* ==========================================================================
   Page-Specific Route Initializers
   ========================================================================== */

// ----------------- HOME PAGE -----------------
async function initHome() {
  const featuredGrid = document.getElementById("featured-products-grid");
  if (!featuredGrid) return;

  renderSkeletons(featuredGrid, 4);

  // Load backend/mock database
  await AppStore.loadProducts();

  // Find 4 top products by highest rating
  const sortedByRating = [...AppStore.products]
    .sort((a, b) => b.rating.rate - a.rating.rate)
    .slice(0, 4);

  featuredGrid.innerHTML = "";
  sortedByRating.forEach(product => {
    featuredGrid.innerHTML += createProductCardMarkup(product);
  });

  // Attach card event delegation
  featuredGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".product-card");
    if (!card) return;
    const id = parseInt(card.dataset.id);
    const product = AppStore.getProductById(id);

    if (e.target.classList.contains("add-to-cart-btn")) {
      // Clicked Add to Cart icon
      AppStore.addToCart(id);
      // Animate the single card's button
      const btn = e.target;
      btn.classList.add("added");
      btn.textContent = "✓";
      setTimeout(() => {
        btn.classList.remove("added");
        btn.textContent = "🛒";
      }, 1500);
    } else {
      // Clicked card body or Quick View Overlay icon
      openDetailsModal(product);
    }
  });

  // Newsletter form submission
  const newsForm = document.querySelector(".newsletter-form");
  if (newsForm) {
    newsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = newsForm.querySelector("input");
      if (input.value.trim()) {
        showToast("Thanks! You have subscribed to our newsletter.", "success");
        input.value = "";
      }
    });
  }
}

// ----------------- PRODUCTS PAGE -----------------
async function initProducts() {
  const grid = document.getElementById("catalog-grid");
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("search-clear");
  const sortSelect = document.getElementById("sort-select");
  const categoryChipsContainer = document.getElementById("category-chips");

  if (!grid) return;

  renderSkeletons(grid, 8);

  // Load products list
  await AppStore.loadProducts();

  // Draw Category Chips Dynamically based on products available
  if (categoryChipsContainer) {
    // Collect all unique categories
    const categories = ["all", ...new Set(AppStore.products.map(p => p.category))];
    categoryChipsContainer.innerHTML = "";
    categories.forEach(cat => {
      const btn = document.createElement("button");
      btn.className = `chip ${cat === AppStore.activeCategory ? "active" : ""}`;
      btn.dataset.category = cat;
      btn.textContent = cat === "all" ? "All Products" : cat;
      categoryChipsContainer.appendChild(btn);
    });
  }

  // Initial Grid Render
  renderCatalogGrid();

  // Search event with a basic debounce
  let searchDebounceTimer;
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(() => {
        AppStore.searchQuery = e.target.value;
        if (clearSearchBtn) {
          clearSearchBtn.style.display = AppStore.searchQuery ? "block" : "none";
        }
        renderCatalogGrid();
      }, 250);
    });
  }

  // Clear Search button
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      AppStore.searchQuery = "";
      clearSearchBtn.style.display = "none";
      renderCatalogGrid();
    });
  }

  // Sort dropdown Selection Change
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      AppStore.sortBy = e.target.value;
      renderCatalogGrid();
    });
  }

  // Category Filter Pills Selection
  if (categoryChipsContainer) {
    categoryChipsContainer.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;

      // Toggle active states
      categoryChipsContainer.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");

      AppStore.activeCategory = chip.dataset.category;
      renderCatalogGrid();
    });
  }

  // Grid Event Delegation (Quick View Details Modal and Add To Cart action)
  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".product-card");
    if (!card) return;
    const id = parseInt(card.dataset.id);
    const product = AppStore.getProductById(id);

    if (e.target.classList.contains("add-to-cart-btn")) {
      AppStore.addToCart(id);
      const btn = e.target;
      btn.classList.add("added");
      btn.textContent = "✓";
      setTimeout(() => {
        btn.classList.remove("added");
        btn.textContent = "🛒";
      }, 1500);
    } else {
      openDetailsModal(product);
    }
  });

  // Local grid drawer helper
  function renderCatalogGrid() {
    const filtered = AppStore.getFilteredProducts();
    grid.innerHTML = "";

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🔍</div>
          <h3>No matches found</h3>
          <p>We couldn't find any products matching "${AppStore.searchQuery}". Try adjusting your filters or search keywords.</p>
          <button class="btn btn-primary reset-filter-btn">Clear All Filters</button>
        </div>
      `;
      // Clear filters listener
      grid.querySelector(".reset-filter-btn").addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        if (clearSearchBtn) clearSearchBtn.style.display = "none";
        if (sortSelect) sortSelect.value = "default";
        
        AppStore.searchQuery = "";
        AppStore.activeCategory = "all";
        AppStore.sortBy = "default";

        // Reset active chips
        if (categoryChipsContainer) {
          categoryChipsContainer.querySelectorAll(".chip").forEach(c => {
            if (c.dataset.category === "all") c.classList.add("active");
            else c.classList.remove("active");
          });
        }
        renderCatalogGrid();
      });
      return;
    }

    filtered.forEach(product => {
      grid.innerHTML += createProductCardMarkup(product);
    });
  }
}

// ----------------- SHOPPING CART PAGE -----------------
async function initCart() {
  const itemsContainer = document.getElementById("cart-items-container");
  const orderSummary = document.getElementById("order-summary-panel");
  const checkoutSuccessModal = document.getElementById("checkout-success-modal");

  if (!itemsContainer) return;

  // Make sure database is loaded to resolve product detail mappings
  await AppStore.loadProducts();

  // Render main cart items list and summaries
  renderCartContents();

  // Coupon apply click listener
  const applyCouponBtn = document.getElementById("apply-coupon-btn");
  const couponInput = document.getElementById("coupon-input");
  
  if (applyCouponBtn && couponInput) {
    applyCouponBtn.addEventListener("click", () => {
      const code = couponInput.value.trim().toUpperCase();
      if (code === "WELCOME10") {
        AppStore.couponApplied = { code: "WELCOME10", discountPercent: 10 };
        localStorage.setItem("app_coupon", JSON.stringify(AppStore.couponApplied));
        showToast("Coupon Applied! 10% discount subtracted.", "success");
        couponInput.value = "";
        renderCartContents();
      } else if (code) {
        showToast("Invalid discount code. Try 'WELCOME10'", "error");
      }
    });
  }

  // Row controls event delegation
  itemsContainer.addEventListener("click", (e) => {
    const row = e.target.closest(".cart-item-row");
    if (!row) return;
    const id = parseInt(row.dataset.id);

    // Clicked Remove Button
    if (e.target.closest(".cart-item-remove-btn")) {
      AppStore.removeFromCart(id);
      renderCartContents();
      return;
    }

    // Clicked Quantity Increment/Decrement Buttons
    if (e.target.classList.contains("qty-btn")) {
      const input = row.querySelector(".qty-input");
      let qty = parseInt(input.value);
      if (e.target.classList.contains("inc-qty-btn")) {
        qty++;
      } else {
        qty--;
      }
      AppStore.updateCartQuantity(id, qty);
      renderCartContents();
    }
  });

  // Text inputs manual changes inside rows
  itemsContainer.addEventListener("change", (e) => {
    if (e.target.classList.contains("qty-input")) {
      const row = e.target.closest(".cart-item-row");
      const id = parseInt(row.dataset.id);
      let val = parseInt(e.target.value);
      if (isNaN(val) || val < 1) val = 1;
      AppStore.updateCartQuantity(id, val);
      renderCartContents();
    }
  });

  // Main UI draw function for Cart items and Invoice totals
  function renderCartContents() {
    itemsContainer.innerHTML = "";

    // Empty Cart layout
    if (AppStore.cart.length === 0) {
      itemsContainer.innerHTML = `
        <div class="empty-state" style="grid-column: 1/-1;">
          <div class="empty-state-icon">🛒</div>
          <h3>Your Shopping Cart is empty</h3>
          <p>Explore our catalog of top-shelf premium goods and add items to your cart to begin your order.</p>
          <a class="btn btn-primary" href="products.html">Continue Shopping</a>
        </div>
      `;
      if (orderSummary) orderSummary.style.display = "none";
      return;
    }

    // Show summary card
    if (orderSummary) orderSummary.style.display = "block";

    let subtotal = 0;
    
    // Draw Cart row items
    AppStore.cart.forEach(cartItem => {
      const product = AppStore.getProductById(cartItem.id);
      if (!product) return;

      const itemTotal = product.price * cartItem.quantity;
      subtotal += itemTotal;

      itemsContainer.innerHTML += `
        <div class="cart-item-row" data-id="${product.id}">
          <div class="cart-item-img-wrapper">
            <img class="cart-item-img" src="${product.image}" alt="${product.title}">
          </div>
          <div class="cart-item-info">
            <h3 class="cart-item-title">${product.title}</h3>
            <span class="cart-item-category">${product.category}</span>
            <span class="cart-item-price-unit">$${product.price.toFixed(2)} each</span>
          </div>
          <div class="cart-item-actions">
            <div class="quantity-selector">
              <button class="qty-btn dec-qty-btn" aria-label="Decrease quantity">−</button>
              <input class="qty-input" type="number" value="${cartItem.quantity}" min="1" max="99">
              <button class="qty-btn inc-qty-btn" aria-label="Increase quantity">+</button>
            </div>
            <span class="cart-item-price-total">$${itemTotal.toFixed(2)}</span>
          </div>
          <button class="cart-item-remove-btn" aria-label="Remove item">🗑️</button>
        </div>
      `;
    });

    // Invoice Subtotals
    const shippingThreshold = 100.0;
    const shippingCost = subtotal >= shippingThreshold ? 0.0 : 15.0;
    
    let discount = 0.0;
    if (AppStore.couponApplied) {
      discount = subtotal * (AppStore.couponApplied.discountPercent / 100);
    }
    
    const taxableAmount = Math.max(0, subtotal - discount);
    const tax = taxableAmount * 0.08; // 8% standard tax
    const grandTotal = taxableAmount + shippingCost + tax;

    // Draw Totals panel
    let invoiceHtml = `
      <h3>Order Summary</h3>
      <div class="summary-row">
        <span>Subtotal</span>
        <span>$${subtotal.toFixed(2)}</span>
      </div>
    `;

    if (discount > 0) {
      invoiceHtml += `
        <div class="summary-row discount-row">
          <span>Discount (WELCOME10 -10%)</span>
          <span>-$${discount.toFixed(2)}</span>
        </div>
      `;
    }

    invoiceHtml += `
      <div class="summary-row">
        <span>Estimated Tax (8%)</span>
        <span>$${tax.toFixed(2)}</span>
      </div>
      <div class="summary-row">
        <span>Shipping</span>
        <span>${shippingCost === 0 ? '<strong style="color: #10b981;">FREE</strong>' : '$' + shippingCost.toFixed(2)}</span>
      </div>
      
      <div class="coupon-box">
        <input class="coupon-input" id="coupon-input" placeholder="Promo Code (e.g. WELCOME10)" type="text" value="${AppStore.couponApplied ? AppStore.couponApplied.code : ''}">
        <button class="coupon-btn" id="apply-coupon-btn">Apply</button>
      </div>

      <div class="summary-row total-row">
        <span>Grand Total</span>
        <span>$${grandTotal.toFixed(2)}</span>
      </div>
    `;

    if (shippingCost > 0) {
      const missingAmount = shippingThreshold - subtotal;
      invoiceHtml += `
        <div class="shipping-threshold-info">
          Add <span>$${missingAmount.toFixed(2)}</span> more to qualify for <span>FREE shipping</span>.
        </div>
      `;
    } else {
      invoiceHtml += `
        <div class="shipping-threshold-info" style="border-color: #10b981; background-color: rgba(16, 185, 129, 0.04); color: var(--text-primary);">
          🎉 Congratulations! Your order qualifies for <strong>FREE Shipping</strong>.
        </div>
      `;
    }

    invoiceHtml += `
      <button class="btn btn-primary checkout-btn" id="place-order-btn">Proceed to Checkout</button>
    `;

    orderSummary.innerHTML = invoiceHtml;

    // Place Order Click trigger (triggers checkout confirmation modal)
    document.getElementById("place-order-btn").addEventListener("click", () => {
      // Clear Cart
      AppStore.clearCart();
      
      // Render checkout confirmation details modal
      openCheckoutSuccessModal();
    });
  }

  // Opens visual confirmation modal
  function openCheckoutSuccessModal() {
    let orderSuccessModal = document.querySelector(".modal-overlay");
    if (!orderSuccessModal) {
      orderSuccessModal = document.createElement("div");
      orderSuccessModal.className = "modal-overlay";
      document.body.appendChild(orderSuccessModal);
    }
    
    // Generate a mock order reference ID
    const refId = "EC-" + Math.floor(100000 + Math.random() * 900000);

    orderSuccessModal.innerHTML = `
      <div class="modal-container" role="dialog" aria-modal="true" style="max-width: 500px; text-align: center;">
        <div class="modal-scroll-wrapper" style="padding: 50px 40px; display: flex; flex-direction: column; align-items: center; gap: 20px;">
          <div style="font-size: 4rem; color: #10b981; line-height: 1;">🎉</div>
          <h2 class="modal-title" style="font-size: 1.8rem;">Order Placed Successfully!</h2>
          <p style="color: var(--text-secondary); font-size: 0.95rem;">
            Thank you for your business. Your order reference is <strong>${refId}</strong>. We've sent a detailed receipt to your registered email.
          </p>
          <div style="background-color: var(--bg-tertiary); width: 100%; padding: 16px; border-radius: var(--border-radius-sm); border: 1px dashed var(--border-color); font-size: 0.85rem; color: var(--text-secondary);">
            Estimated Delivery: <strong>3–5 Business Days</strong>
          </div>
          <button class="btn btn-primary return-home-btn" style="width: 100%; margin-top: 10px;">Return to Homepage</button>
        </div>
      </div>
    `;

    setTimeout(() => orderSuccessModal.classList.add("active"), 10);

    const closeSuccess = () => {
      orderSuccessModal.classList.remove("active");
      setTimeout(() => {
        orderSuccessModal.remove();
        // Redirect to homepage
        window.location.href = "index.html";
      }, 300);
    };

    orderSuccessModal.querySelector(".return-home-btn").addEventListener("click", closeSuccess);
    orderSuccessModal.addEventListener("click", (e) => {
      if (e.target === orderSuccessModal) closeSuccess();
    });
  }
}

// ----------------- ABOUT PAGE -----------------
function initAbout() {
  const faqContainer = document.querySelector(".faq-container");
  if (!faqContainer) return;

  // Bind accordion FAQ expands
  faqContainer.addEventListener("click", (e) => {
    const questionBtn = e.target.closest(".faq-question-btn");
    if (!questionBtn) return;

    const faqCard = questionBtn.closest(".faq-card");
    const answer = faqCard.querySelector(".faq-answer");
    const isActive = faqCard.classList.contains("active");

    // Close all other active cards
    faqContainer.querySelectorAll(".faq-card").forEach(card => {
      card.classList.remove("active");
      card.querySelector(".faq-answer").style.maxHeight = null;
    });

    if (!isActive) {
      faqCard.classList.add("active");
      // Set height dynamically to enable transitions
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
}

/* ==========================================================================
   Application Entry / Lifecycle Router Hook
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Global Store
  AppStore.init();

  // Setup Responsive Navbar toggles & Theme Bindings
  setupNavbarControllers();

  // Determine current context using body data-page
  const activePage = document.body.dataset.page;
  console.log(`Routing initialized for view: [${activePage}]`);

  if (activePage === "home") {
    initHome();
  } else if (activePage === "products") {
    initProducts();
  } else if (activePage === "cart") {
    initCart();
  } else if (activePage === "about") {
    initAbout();
  }
});
