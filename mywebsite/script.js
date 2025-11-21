const CART_KEY = "gamerzCart";
let cartModalOverlay;
let subscribeModalOverlay;

document.addEventListener("DOMContentLoaded", () => {
  setFooterYears();
  renderCategoryPreviews();
  renderCatalog();
  renderCategoryPage();
  renderProductDetail();
  renderCartPage();
  updateCartCount();
  createCartModal();
  setTimeout(initSubscribeModal, 800);
});

document.addEventListener("click", (event) => {
  const addBtn = event.target.closest("[data-add-cart]");
  if (addBtn) {
    const product = {
      id: addBtn.dataset.id,
      name: addBtn.dataset.name,
      price: Number(addBtn.dataset.price),
      image: addBtn.dataset.image,
    };
    addToCart(product);
  }

  const removeBtn = event.target.closest("[data-remove-item]");
  if (removeBtn) {
    removeFromCart(removeBtn.dataset.removeItem);
  }
});

function getCart() {
  const raw = localStorage.getItem(CART_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  updateCartCount();
}

function addToCart(product) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart(cart);
  renderCartPage();
  showCartModal(product);
}

function removeFromCart(id) {
  const cart = getCart().filter((item) => item.id !== id);
  saveCart(cart);
  renderCartPage();
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartCount();
  renderCartPage();
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach((node) => {
    node.textContent = count;
  });
}

function renderCartPage() {
  const cartWrapper = document.querySelector("[data-cart-page]");
  if (!cartWrapper) return;

  const cart = getCart();
  if (!cart.length) {
    cartWrapper.innerHTML = `<p class="empty-cart">Your cart is empty. Explore the catalog to add gear.</p>`;
    const clearBtn = document.querySelector("[data-clear-cart]");
    if (clearBtn) clearBtn.disabled = true;
    return;
  }

  const rows = cart
    .map(
      (item) => `
      <article class="cart-row">
        <img class="cart-thumb" src="${item.image}" alt="${item.name}" />
        <div>
          <h4>${item.name}</h4>
          <p class="price">Qty: ${item.quantity}</p>
        </div>
        <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
        <button class="btn" data-remove-item="${item.id}">Remove</button>
      </article>
    `
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartWrapper.innerHTML = `
    <div class="cart-items">${rows}</div>
    <p class="cart-total">Cart Total: $${total.toFixed(2)}</p>
  `;

  const clearBtn = document.querySelector("[data-clear-cart]");
  if (clearBtn) {
    clearBtn.disabled = false;
    clearBtn.onclick = () => {
      if (confirm("Clear all items from your cart?")) {
        clearCart();
      }
    };
  }
}

function setFooterYears() {
  const year = new Date().getFullYear();
  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = year;
  });
}

function renderCatalog() {
  const catalogRoot = document.querySelector("[data-catalog]");
  if (!catalogRoot) return;

  const categoriesOrder = ["headphones", "mice", "keyboards", "gpus", "extras"];
  catalogRoot.innerHTML = categoriesOrder
    .map((category) => {
      const info = categoryInfo[category];
      const cards = catalogData[category].map(renderProductCard).join("");
      return `
        <section class="category-section" id="${category}">
          <div class="category-header">
            <h2>${info.title}</h2>
            <p>${info.subtitle}</p>
          </div>
          <div class="catalog-grid">
            ${cards}
          </div>
        </section>
      `;
    })
    .join("");
}

function renderCategoryPreviews() {
  document.querySelectorAll("[data-preview]").forEach((section) => {
    const category = section.dataset.preview;
    const grid = section.querySelector("[data-preview-grid]");
    if (!grid || !catalogData[category]) return;
    const cards = catalogData[category].slice(0, 4).map(renderProductCard).join("");
    grid.innerHTML = cards;
  });
}

function renderCategoryPage() {
  document.querySelectorAll("[data-category-page]").forEach((grid) => {
    const category = grid.dataset.categoryPage;
    const items = catalogData[category] || [];
    if (!items.length) {
      grid.innerHTML = `<p class="empty-cart">No products available for this category.</p>`;
      return;
    }
    grid.innerHTML = items.map(renderProductCard).join("");
  });
}

function renderProductCard(item) {
  return `
    <article class="product-card">
      <img src="${item.image}" alt="${item.name}" loading="lazy" />
      <h3><a href="product-detail.html?category=${item.category}&id=${item.id}" data-product-link>${item.name}</a></h3>
      <p>${item.desc}</p>
      <p class="price">$${Number(item.price).toFixed(2)}</p>
      <button class="btn btn-primary"
        data-add-cart
        data-id="${item.id}"
        data-name="${item.name}"
        data-price="${item.price}"
        data-image="${item.image}">
        Add to Cart
      </button>
    </article>
  `;
}

// ...existing code...
const imagePools = {
  headphones: [
    "assets/images/headphone1.jpeg",
    "assets/images/headphone2.jpeg",
    "assets/images/headphone3.jpeg",
    "assets/images/headphone4.jpeg",
    "assets/images/headphone5.jpeg",
  ],
  mice: [
    "assets/images/mice1.jpeg",
    "assets/images/mice2.jpeg",
    "assets/images/mice3.jpeg",
    "assets/images/mice4.jpeg",
    "assets/images/mice5.jpeg",
  ],
  keyboards: [
    "assets/images/keyboards1.jpeg",
    "assets/images/keyboards2.jpeg",
    "assets/images/keyboards3.jpeg",
    "assets/images/keyboards4.jpeg",
    "assets/images/keyboards5.jpeg",
  ],
  gpus: [
    "assets/images/gpus1.jpeg",
    "assets/images/gpus2.jpeg",
    "assets/images/gpus3.jpeg",
    "assets/images/gpus4.jpeg",
    "assets/images/gpus5.jpeg",
  ],
  extras: [
    "assets/images/extras-1.jpg",
    "assets/images/extras-2.jpg",
    "assets/images/extras-3.jpg",
    "assets/images/extras-4.jpg",
    "assets/images/extras-5.jpg",
  ],
};
// ...existing code...

const categoryInfo = {
  headphones: {
    title: "Headphones",
    subtitle: "Twenty headsets tuned for immersive story modes and ranked scrims.",
  },
  mice: {
    title: "Gaming Mice",
    subtitle: "Twenty tracking champs with adjustable DPI and grip-friendly shells.",
  },
  keyboards: {
    title: "Keyboards",
    subtitle: "Twenty mechanical boards that balance comfort, sound, and speed.",
  },
  gpus: {
    title: "Graphics Cards",
    subtitle: "Twenty GPUs engineered for creators, streamers, and eSports athletes.",
  },
  extras: {
    title: "Extra Gear",
    subtitle: "A few more essentials: microphones, chairs, pads, and hubs.",
  },
};

const catalogData = {
  headphones: generateCatalogItems("headphones", 20),
  mice: generateCatalogItems("mice", 20),
  keyboards: generateCatalogItems("keyboards", 20),
  gpus: generateCatalogItems("gpus", 20),
  extras: generateCatalogItems("extras", 8),
};

function generateCatalogItems(type, count) {
  const basePrices = {
    headphones: 129,
    mice: 59,
    keyboards: 119,
    gpus: 399,
    extras: 49,
  };

  const adjectives = {
    headphones: ["Aurora", "Nebula", "Zenith", "Quantum", "Pulse", "Lunar", "Solar", "Spectrum"],
    mice: ["Vector", "Glide", "Phantom", "Nitro", "Orbit", "Ion", "Flux", "Pulse"],
    keyboards: ["Flux", "Echo", "Atlas", "Vanta", "Nimbus", "Origin", "Vivid", "Prime"],
    gpus: ["Nebula", "Vortex", "Titan", "Eclipse", "Quasar", "Nova", "Atlas", "Specter"],
    extras: ["Nova", "Pulse", "Halo", "Summit", "Orbit", "Aero", "Vertex", "Zen"],
  };

  const nouns = {
    headphones: ["Pulse", "Echo", "Drift", "Wave", "Chord"],
    mice: ["Spark", "Strike", "Wing", "Shift", "Sonic"],
    keyboards: ["Matrix", "Array", "Glyph", "Forge", "Studio"],
    gpus: ["RTX", "Fusion", "Ray", "Core", "Stream"],
    extras: ["Mic", "Chair", "Pad", "Dock", "Light"],
  };

  const descriptions = {
    headphones: [
      "Spatial audio layers footsteps and ambient cues with breathable ear cups",
      "Memory-foam cushions block dorm noise so you can stay zoned in longer",
      "Magnetic ear plates snap off for quick cleaning after marathon sessions",
      "Dual beamforming mics isolate your callouts on late-night ranked pushes",
    ],
    mice: [
      "PTFE glide feet and tri-mode sensors keep every flick silky smooth",
      "Adjustable DPI ladder pairs with side grips for palm or claw players",
      "On-board profiles remember macros when you swap between rigs",
      "Light-reactive strips sync with keyboards for instant desk ambiance",
    ],
    keyboards: [
      "Gasket-mounted plate floats gently while south-facing LEDs glow softly",
      "Hot-swappable switches let you test linears one day and tactiles the next",
      "Layered foam dampens ping so only a subtle thock comes through",
      "Double-shot PBT caps keep legends crisp even after all-night labs",
    ],
    gpus: [
      "Triple-fan stack with vapor chamber cooling keeps frames consistent",
      "Ray tracing cores lock in realistic lighting while streaming in 4K",
      "Dual BIOS lets you toggle between quiet study mode and turbo renders",
      "Reinforced backplate prevents sag inside compact student setups",
    ],
    extras: [
      "Broadcast mic with built-in pop filter captures studio-level clarity",
      "Ergo chair with cloud foam cushions supports posture during study marathons",
      "XL mouse pad stitched at the edges so it never frays at LAN events",
      "USB-C dock powers laptops while pushing dual 4K monitors",
    ],
  };

const featureBank = {
  headphones: [
    "Hybrid ANC up to 35 dB",
    "Dual beamforming microphones",
    "Memory-foam breathable cushions",
    "32-hour USB-C fast charge",
    "Spatial audio presets",
    "Magnetic ear plates",
  ],
  mice: [
    "26K DPI optical sensor",
    "Tri-mode connectivity (2.4G / BT / USB)",
    "Hot-swappable side shells",
    "PTFE glide skates",
    "On-board macro profiles",
    "Dynamic RGB light bars",
  ],
  keyboards: [
    "Gasket-mounted aluminum plate",
    "South-facing RGB LEDs",
    "Hot-swappable switch sockets",
    "Pre-lubed stabilizers",
    "Double-shot PBT keycaps",
    "Layered acoustic foam",
  ],
  gpus: [
    "Triple-fan vapor chamber cooling",
    "Ray tracing generation 3 cores",
    "Dual BIOS quiet/turbo switch",
    "Reinforced anti-sag backplate",
    "PCIe 4.0 ready",
    "Up to 16GB GDDR6X memory",
  ],
  extras: [
    "Studio-grade condenser mic",
    "Cloud-foam ergonomic chair",
    "Stitched-edge desk pad",
    "USB-C power dock",
    "Smart ambient light bar",
    "Wireless charging hub",
  ],
};

  return Array.from({ length: count }, (_, index) => {
    const adj = adjectives[type][index % adjectives[type].length];
    const noun = nouns[type][index % nouns[type].length];
    const desc = descriptions[type][index % descriptions[type].length];
    const price = (basePrices[type] + index * (type === "gpus" ? 25 : 3)).toFixed(2);
    const pool = imagePools[type];
    const image = pool[index % pool.length];
    const features = featureBank[type];
    const highlights = [];
    for (let i = 0; i < 3; i++) {
      highlights.push(features[(index + i) % features.length]);
    }

    return {
      id: `${type}-${index + 1}`,
      name: `${adj} ${noun} ${
        type === "gpus" ? "GPU" : type === "mice" ? "Mouse" : type === "extras" ? "Gear" : capitalize(type.slice(0, -1))
      }`,
      desc: `${desc}. Tuned by Gamerz for reliable classroom demos.`,
      price,
      image,
      category: type,
      highlights,
    };
  });
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function renderProductDetail() {
  const detailRoot = document.querySelector("[data-product-detail]");
  if (!detailRoot) return;
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");
  const id = params.get("id");
  const items = catalogData[category] || [];
  const product = items.find((item) => item.id === id);
  if (!product) {
    detailRoot.innerHTML =
      '<p class="empty-cart">Product not found. <a href="products.html">Return to catalog.</a></p>';
    return;
  }

  detailRoot.innerHTML = `
    <div class="hero" style="gap:1.5rem;">
      <img src="${product.image}" alt="${product.name}" loading="lazy" />
      <div>
        <p class="badge">${capitalize(category)}</p>
        <h1>${product.name}</h1>
        <p>${product.desc}</p>
        <p class="price" style="font-size:1.4rem;">$${Number(product.price).toFixed(2)}</p>
        <ul style="margin:1rem 0 1.5rem; line-height:1.7; color:var(--muted);">
          ${product.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
        <div class="cta-row">
          <button class="btn btn-primary"
            data-add-cart
            data-id="${product.id}"
            data-name="${product.name}"
            data-price="${product.price}"
            data-image="${product.image}">
            Add to cart
          </button>
          <button class="btn" onclick="location.href='${category}.html'">Back to ${category}</button>
        </div>
      </div>
    </div>
  `;
}