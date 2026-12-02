const categories = [
  { name: "Frutas y Verduras", icon: "🍎", color: "frutas" },
  { name: "Abarrotes", icon: "🛍️", color: "despensa" },
  { name: "Bebidas", icon: "🥤", color: "bebida" },
  { name: "Limpieza del Hogar", icon: "🧽", color: "limpieza" },
  { name: "Snacks", icon: "🥨", color: "snack" },
  { name: "Lácteos", icon: "🥛", color: "lacteo" }
];

const products = [
  { id: 1, name: "Manzana roja", category: "Frutas y Verduras", price: 18, oldPrice: 22, unit: "por pieza", image: "photo-1560806887-1e4cd0b6cbd6", popular: true, offer: true },
  { id: 2, name: "Plátano", category: "Frutas y Verduras", price: 24, unit: "por kg", image: "photo-1571771894821-ce9b6c11b08e", popular: true },
  { id: 3, name: "Naranja", category: "Frutas y Verduras", price: 29, unit: "por kg", image: "photo-1547514701-42782101795e", popular: true },
  { id: 4, name: "Uva roja", category: "Frutas y Verduras", price: 49, unit: "por kg", image: "photo-1537640538966-79f369143f8f", offer: true },
  { id: 5, name: "Leche entera", category: "Lácteos", price: 28, oldPrice: 32, unit: "1 litro", image: "photo-1563636619-e9143da7973b", popular: true, offer: true },
  { id: 6, name: "Avena", category: "Abarrotes", price: 12, unit: "por libra", image: "assets/avena-quaker.png", popular: true },
  { id: 7, name: "Huevo blanco", category: "Abarrotes", price: 48, unit: "docena", image: "photo-1506976785307-8732e854ad03", popular: true },
  { id: 8, name: "Arroz", category: "Abarrotes", price: 26, unit: "por libra", description: "Arroz blanco de grano entero, ideal para acompañar tus comidas.", image: "assets/arroz-libras.webp", popular: true, offer: true },
  { id: 9, name: "Agua natural", category: "Bebidas", price: 12, unit: "botella · 1 litro", image: "photo-1616118132534-381148898bb4", popular: true },
  { id: 10, name: "Jugo de naranja", category: "Bebidas", price: 32, unit: "botella · 1 litro", image: "photo-1600271886742-f049cd451bba", offer: true },
  { id: 11, name: "Detergente", category: "Limpieza del Hogar", price: 42, unit: "botella · 900 ml", image: "photo-1585421514284-efb74c2b69ba", popular: true },
  { id: 12, name: "Limpiador multiusos", category: "Limpieza del Hogar", price: 36, unit: "botella · 1 litro", image: "photo-1563453392212-326f5e854473" },
  { id: 13, name: "Papas crujientes", category: "Snacks", price: 19, unit: "bolsa · 150 g", image: "photo-1566478989037-eec170784d0b", popular: true },
  { id: 14, name: "Azúcar", category: "Abarrotes", price: 18, unit: "por libra", description: "Azúcar blanca refinada para bebidas, postres y preparación de alimentos.", image: "assets/azucar-2-kilos.webp", popular: true },
  { id: 15, name: "Queso fresco", category: "Lácteos", price: 39, unit: "paquete · 400 g", image: "photo-1486297678162-eb2a19b0a32d" },
  { id: 16, name: "Yogur natural", category: "Lácteos", price: 21, unit: "vaso · 250 g", image: "photo-1488477181946-6428a0291777" },
  { id: 17, name: "Fideos", category: "Abarrotes", price: 8, unit: "paquete · 250 g", image: "photo-1551183053-bf91a1d81141", popular: true },
  { id: 18, name: "Aceite", category: "Abarrotes", price: 22, unit: "botella · 500 ml", description: "Aceite vegetal para cocinar, freír y preparar tus recetas favoritas.", image: "assets/aceite-en-funda.webp", popular: true }
];

const cart = new Map();
let selectedCategory = "Todos";
let selectedSort = "all";
let toastTimer;
let checkoutStep = 1;

const money = (amount) => `$${amount.toFixed(2)}`;
const imageUrl = (product, width = 500) => product.image.startsWith("assets/")
  ? product.image
  : `https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=${width}&q=80`;

function productCard(product) {
  const badge = product.offer ? `<span class="sale-badge">${product.oldPrice ? `-${Math.round((1 - product.price / product.oldPrice) * 100)}%` : "Oferta"}</span>` : "";
  const oldPrice = product.oldPrice ? `<span class="product-old-price">${money(product.oldPrice)}</span>` : "";
  return `<article class="product-card">
    <div class="product-image-wrap" data-detail="${product.id}" role="button" tabindex="0" aria-label="Ver ${product.name}">
      <img class="product-image${product.image.startsWith("assets/") ? " is-logo" : ""}" src="${imageUrl(product)}" alt="${product.name}" loading="lazy">${badge}
    </div>
    <div class="product-info"><p class="product-category">${product.category}</p>
      <div class="product-name-row"><h3 class="product-name">${product.name}</h3><span class="product-price">${money(product.price)}${oldPrice}</span></div>
      <p class="product-unit">${product.unit}${product.description ? ` · ${product.description}` : ""}</p>
      <button class="add-to-cart" type="button" data-add="${product.id}">Agregar al carrito <span aria-hidden="true">+</span></button>
    </div>
  </article>`;
}

function categoryCard(category, directory = false) {
  if (directory) return `<button class="directory-card" type="button" data-category="${category.name}"><span class="directory-icon">${category.icon}</span><span><strong>${category.name}</strong><small>Ver productos →</small></span></button>`;
  return `<button class="category-tile" type="button" data-category="${category.name}"><span class="category-icon">${category.icon}</span><strong>${category.name}</strong></button>`;
}

function renderCategories() {
  document.querySelector("#home-categories").innerHTML = categories.map((item) => categoryCard(item)).join("");
  document.querySelector("#category-directory").innerHTML = categories.map((item) => categoryCard(item, true)).join("");
  document.querySelector("#sidebar-categories").innerHTML = `<button class="sidebar-category ${selectedCategory === "Todos" ? "is-active" : ""}" type="button" data-category="Todos"><span><i>▦</i>Todos</span><small>${products.length}</small></button>` + categories.map((item) => `<button class="sidebar-category ${selectedCategory === item.name ? "is-active" : ""}" type="button" data-category="${item.name}"><span><i>${item.icon}</i>${item.name}</span><small>${products.filter((product) => product.category === item.name).length}</small></button>`).join("");
}

function renderCatalog() {
  const query = document.querySelector("#search-input").value.trim().toLocaleLowerCase("es");
  let visible = products.filter((product) => {
    const categoryMatch = selectedCategory === "Todos" || product.category === selectedCategory;
    const text = `${product.name} ${product.category} ${product.unit}`.toLocaleLowerCase("es");
    return categoryMatch && text.includes(query);
  });
  if (selectedSort === "offers") visible = visible.filter((product) => product.offer);
  if (selectedSort === "popular") visible = visible.filter((product) => product.popular);
  document.querySelector("#catalog-products").innerHTML = visible.map(productCard).join("");
  document.querySelector("#catalog-total").textContent = `${visible.length} ${visible.length === 1 ? "producto" : "productos"}`;
  document.querySelector("#empty-search").hidden = visible.length > 0;
  const filter = document.querySelector("#active-filter");
  filter.hidden = selectedCategory === "Todos" && !query;
  filter.innerHTML = `${selectedCategory !== "Todos" ? `En ${selectedCategory}` : "Resultados de búsqueda"}${query ? ` · “${query}”` : ""}<button type="button" data-clear-filter>Limpiar ×</button>`;
  renderCategories();
}

function setView(name) {
  document.querySelectorAll(".view").forEach((view) => {
    const current = view.id === `view-${name}`;
    view.hidden = !current;
    view.classList.toggle("is-current", current);
  });
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === name);
  });
  if (name === "catalog") renderCatalog();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCart() {
  const lines = [...cart.entries()];
  const quantity = lines.reduce((sum, [, count]) => sum + count, 0);
  const subtotal = lines.reduce((sum, [id, count]) => sum + products.find((item) => item.id === id).price * count, 0);
  document.querySelector("#cart-count").textContent = quantity;
  document.querySelector("#mobile-cart-count").textContent = quantity;
  document.querySelector("#drawer-count").textContent = `(${quantity})`;
  document.querySelector("#cart-subtotal").textContent = money(subtotal);
  document.querySelector("#cart-total").textContent = money(subtotal);
  document.querySelector("#cart-empty").hidden = quantity > 0;
  document.querySelector("#cart-summary").hidden = quantity === 0;
  document.querySelector("#cart-lines").innerHTML = lines.map(([id, count]) => {
    const item = products.find((product) => product.id === id);
    return `<article class="cart-line"><img src="${imageUrl(item, 180)}" alt=""><div><h3>${item.name}</h3><span class="cart-line-price">${money(item.price)} · ${item.unit}</span><div class="quantity-control"><button type="button" data-quantity="${id}" data-change="-1" aria-label="Quitar una unidad">−</button><span>${count}</span><button type="button" data-quantity="${id}" data-change="1" aria-label="Agregar una unidad">+</button></div></div><button class="remove-line" type="button" data-remove="${id}" aria-label="Eliminar ${item.name}">×</button></article>`;
  }).join("");
}

function setDrawer(open) {
  const drawer = document.querySelector("#cart-drawer");
  const scrim = document.querySelector("#drawer-scrim");
  drawer.classList.toggle("is-open", open);
  drawer.setAttribute("aria-hidden", String(!open));
  drawer.inert = !open;
  scrim.hidden = !open;
  requestAnimationFrame(() => scrim.classList.toggle("is-visible", open));
  document.body.style.overflow = open ? "hidden" : "";
  if (open) document.querySelector("#cart-close").focus();
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2100);
}

function openOverlay(id) {
  document.querySelector(id).hidden = false;
  document.body.style.overflow = "hidden";
}

function closeOverlay(id) {
  document.querySelector(id).hidden = true;
  if (["#product-overlay", "#account-overlay", "#checkout-overlay"].every((overlay) => document.querySelector(overlay).hidden) && !document.querySelector("#cart-drawer").classList.contains("is-open")) document.body.style.overflow = "";
}

function openDetail(id) {
  const item = products.find((product) => product.id === Number(id));
  document.querySelector("#product-detail").innerHTML = `<div class="detail-layout"><img class="detail-image" src="${imageUrl(item, 700)}" alt="${item.name}"><div><p class="detail-category">${item.category} · ${item.unit}</p><h2 class="detail-title" id="detail-title">${item.name}</h2><div class="detail-rating">★★★★★ <span style="color:#89838c">4.8 (120 reseñas)</span></div><p class="detail-description">${item.description || "Producto seleccionado por su calidad para tu mesa y tus recetas."}</p><div class="detail-price">${money(item.price)}</div><button class="button button-pink detail-add" type="button" data-add="${item.id}">Agregar al carrito <span>＋</span></button></div></div>`;
  openOverlay("#product-overlay");
}

function showAccount(mode = "login") {
  const content = document.querySelector("#account-content");
  const title = mode === "register" ? "Crear cuenta" : mode === "recover" ? "Recuperar contraseña" : mode === "welcome" ? "¡Bienvenido a ecomás!" : "Iniciar sesión";
  const subtitle = mode === "register" ? "Únete y recibe tus productos favoritos." : mode === "recover" ? "Te enviaremos un enlace para restablecerla." : mode === "welcome" ? "Tu comercio de comida en un solo lugar." : "Ingresa a tu cuenta para continuar.";
  const fields = mode === "register" ? `<label class="form-field">Nombre completo<input name="name" placeholder="Nombre completo" autocomplete="name" required></label>` : "";
  const isRecover = mode === "recover";
  const isRegister = mode === "register";
  content.innerHTML = `<a class="brand account-brand" href="#inicio"><img class="brand-logo" src="assets/ecomas-logo.png" alt="ecomás"></a><h2 class="account-title" id="account-title">${title}</h2><p class="account-subtitle">${subtitle}</p><form id="account-form">${fields}<label class="form-field">Correo electrónico<input name="email" type="email" placeholder="tucorreo@ejemplo.com" autocomplete="email" required></label>${isRecover ? "" : `<label class="form-field">Contraseña<input name="password" type="password" placeholder="${isRegister ? "Crea una contraseña" : "Tu contraseña"}" minlength="4" autocomplete="${isRegister ? "new-password" : "current-password"}" required></label>`}${!isRegister && !isRecover ? `<div class="form-row"><label><input type="checkbox" checked> Recordarme</label><button type="button" data-account-mode="recover">¿Olvidaste tu contraseña?</button></div>` : ""}<button class="button button-pink form-submit" type="submit">${isRegister ? "Registrarme" : isRecover ? "Enviar enlace" : "Entrar"}</button></form><button class="form-switch" type="button" data-account-mode="${isRegister ? "login" : "register"}">${isRegister ? "¿Ya tienes cuenta? " : "¿Aún no tienes cuenta? "}<strong>${isRegister ? "Inicia sesión" : "Crear cuenta"}</strong></button>${!isRecover && !isRegister ? `<p class="form-divider">o continúa con Google · Apple</p>` : ""}`;
  openOverlay("#account-overlay");
}

function renderCheckout() {
  const content = document.querySelector("#checkout-content");
  const subtotal = [...cart.entries()].reduce((sum, [id, count]) => sum + products.find((item) => item.id === id).price * count, 0);
  if (checkoutStep === 3) {
    content.innerHTML = `<div class="confirmation"><div class="confirmation-mark">✓</div><h2 id="checkout-title">¡Pedido realizado!</h2><p>Gracias por comprar en ecomás. Tu pedido de demostración está listo.</p><div class="order-number">N.º de pedido: EM-${Math.floor(10000 + Math.random() * 90000)}</div><button class="button button-pink" type="button" data-finish>Ver más productos</button></div>`;
    return;
  }
  const isDelivery = checkoutStep === 1;
  content.innerHTML = `<span class="section-kicker">PASO ${checkoutStep} DE 2</span><h2 class="checkout-title" id="checkout-title">${isDelivery ? "Datos de entrega" : "Método de pago"}</h2><p class="checkout-subtitle">${isDelivery ? "¿A dónde llevamos tu compra?" : "Elige cómo quieres pagar."}</p><div class="step-indicator"><span class="is-done"></span><span class="${checkoutStep === 2 ? "is-done" : ""}"></span></div>${isDelivery ? `<form id="delivery-form"><label class="form-field">Nombre completo<input name="name" placeholder="Nombre completo" autocomplete="name" required></label><label class="form-field">Dirección<input name="address" placeholder="Calle y número" autocomplete="street-address" required></label><div class="form-field"><label>Ciudad</label><input name="city" placeholder="Ciudad" autocomplete="address-level2" required></div><label class="form-field">Teléfono<input name="phone" type="tel" placeholder="10 dígitos" autocomplete="tel" pattern="[0-9]{8,}" required></label><div class="checkout-total"><span>Subtotal del pedido</span><strong>${money(subtotal)}</strong></div><div class="checkout-buttons"><button class="checkout-back" type="button" data-close>Volver a la tienda</button><button class="button button-pink" type="submit">Continuar <span>→</span></button></div></form>` : `<form id="payment-form"><div class="checkout-methods"><label class="payment-choice"><input type="radio" name="payment" value="Tarjeta de crédito" checked><span class="payment-mark">💳</span>Tarjeta de crédito</label><label class="payment-choice"><input type="radio" name="payment" value="PayPal"><span class="payment-mark">P</span>PayPal</label><label class="payment-choice"><input type="radio" name="payment" value="Transferencia"><span class="payment-mark">🏦</span>Transferencia</label></div><div class="checkout-total"><span>Total de demostración</span><strong>${money(subtotal)}</strong></div><div class="checkout-buttons"><button class="checkout-back" type="button" data-checkout-back>← Regresar</button><button class="button button-pink" type="submit">Pagar ahora <span>→</span></button></div></form>`}<p class="demo-caption">Prototipo · no se realizará ningún cobro</p>`;
}

document.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-view]");
  const categoryButton = event.target.closest("[data-category]");
  const addButton = event.target.closest("[data-add]");
  const detail = event.target.closest("[data-detail]");
  const closeButton = event.target.closest("[data-close]");
  const removeButton = event.target.closest("[data-remove]");
  const quantityButton = event.target.closest("[data-quantity]");
  const accountMode = event.target.closest("[data-account-mode]");
  if (viewButton) setView(viewButton.dataset.view);
  if (categoryButton) {
    selectedCategory = categoryButton.dataset.category;
    setView("catalog");
    document.querySelectorAll(".sidebar-category").forEach((button) => button.classList.toggle("is-active", button.dataset.category === selectedCategory));
  }
  if (addButton) {
    const id = Number(addButton.dataset.add);
    cart.set(id, (cart.get(id) || 0) + 1);
    renderCart();
    closeOverlay("#product-overlay");
    showToast(`${products.find((item) => item.id === id).name} agregado al carrito`);
  }
  if (detail) openDetail(detail.dataset.detail);
  if (closeButton) closeOverlay(`#${closeButton.closest(".overlay").id}`);
  if (removeButton) { cart.delete(Number(removeButton.dataset.remove)); renderCart(); }
  if (quantityButton) {
    const id = Number(quantityButton.dataset.quantity);
    const next = (cart.get(id) || 0) + Number(quantityButton.dataset.change);
    if (next < 1) cart.delete(id); else cart.set(id, next);
    renderCart();
  }
  if (accountMode) showAccount(accountMode.dataset.accountMode);
  if (event.target.closest("#cart-open, #mobile-cart")) setDrawer(true);
  if (event.target.closest("#cart-close, #drawer-scrim")) setDrawer(false);
  if (event.target.closest("#keep-shopping")) { setDrawer(false); setView("catalog"); }
  if (event.target.closest("#account-open, #mobile-account")) showAccount("login");
  if (event.target.closest("[data-clear-filter]")) { selectedCategory = "Todos"; document.querySelector("#search-input").value = ""; renderCatalog(); }
  if (event.target.closest("[data-checkout-back]")) { checkoutStep = 1; renderCheckout(); }
  if (event.target.closest("[data-finish]")) {
    cart.clear(); renderCart(); closeOverlay("#checkout-overlay"); setView("home"); showToast("¡Gracias por tu compra!");
  }
});

document.addEventListener("keydown", (event) => {
  const detail = event.target.closest?.("[data-detail]");
  if (detail && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); openDetail(detail.dataset.detail); }
  if (event.key === "Escape") {
    document.querySelectorAll(".overlay:not([hidden])").forEach((overlay) => closeOverlay(`#${overlay.id}`));
    setDrawer(false);
  }
});

document.querySelector("#search-input").addEventListener("input", () => {
  if (document.querySelector("#view-catalog").hidden) setView("catalog");
  else renderCatalog();
});

document.querySelector("#catalog-products").addEventListener("click", (event) => {
  const sortButton = event.target.closest("[data-sort]");
  if (!sortButton) return;
  selectedSort = sortButton.dataset.sort;
  document.querySelectorAll(".catalog-tab").forEach((button) => button.classList.toggle("is-active", button === sortButton));
  renderCatalog();
});

document.querySelector(".catalog-tabs").addEventListener("click", (event) => {
  const sortButton = event.target.closest("[data-sort]");
  if (!sortButton) return;
  selectedSort = sortButton.dataset.sort;
  document.querySelectorAll(".catalog-tab").forEach((button) => button.classList.toggle("is-active", button === sortButton));
  renderCatalog();
});

document.querySelector("#account-content").addEventListener("submit", (event) => {
  if (event.target.id !== "account-form") return;
  event.preventDefault();
  closeOverlay("#account-overlay");
  showToast("Esta cuenta es parte de la demostración.");
});

document.querySelector("#checkout-content").addEventListener("submit", (event) => {
  event.preventDefault();
  if (event.target.id === "delivery-form") { checkoutStep = 2; renderCheckout(); }
  if (event.target.id === "payment-form") { checkoutStep = 3; renderCheckout(); }
});

document.querySelector("#checkout-start").addEventListener("click", () => {
  setDrawer(false);
  checkoutStep = 1;
  renderCheckout();
  openOverlay("#checkout-overlay");
});

document.querySelector("#drawer-scrim").addEventListener("click", () => setDrawer(false));
document.querySelector("#cart-close").addEventListener("click", () => setDrawer(false));
document.querySelector("#keep-shopping").addEventListener("click", () => { setDrawer(false); setView("catalog"); });

document.querySelector("#home-products").innerHTML = [8, 18, 14, 6].map((id) => products.find((item) => item.id === id)).map(productCard).join("");
renderCategories();
renderCatalog();
renderCart();