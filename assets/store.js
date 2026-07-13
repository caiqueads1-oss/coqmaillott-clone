/* ==========================================================================
   CONFIG DA LOJA  ->  edite aqui a sua marca
   ========================================================================== */
const CONFIG = {
  brand: "SUA MARCA",              // nome da loja (aparece no header e footer)
  tagline: "Camisas de Futebol",   // subtítulo do hero
  currency: "€",                   // símbolo da moeda
  currencyBefore: false,           // true = "€ 99,90" | false = "99,90 €"
  whatsapp: "",                    // ex: "5511999999999" (opcional, botão de checkout)
};

/* ==========================================================================
   PRODUTOS  ->  substitua os placeholders pelos seus produtos.
   Troque "image"/"images" pelo caminho das SUAS fotos (ex: "assets/img/products/minha-foto.jpg")
   ========================================================================== */
const PRODUCTS = [
  { id: "p1", name: "Camisa Seleção I 24/25", category: "Seleções", price: 99.90,
    badge: "Novo", sizes: ["P","M","G","GG"],
    image: "assets/img/products/p1.svg", images: ["assets/img/products/p1.svg"],
    description: "Placeholder — substitua pela descrição do seu produto. Tecido esportivo respirável, corte oficial torcedor." },
  { id: "p2", name: "Camisa Seleção II 24/25", category: "Seleções", price: 99.90,
    badge: "", sizes: ["P","M","G","GG"],
    image: "assets/img/products/p2.svg", images: ["assets/img/products/p2.svg"],
    description: "Placeholder — substitua pela descrição do seu produto." },
  { id: "p3", name: "Camisa Retrô 1998", category: "Retrô", price: 119.90,
    badge: "Retrô", sizes: ["P","M","G","GG"],
    image: "assets/img/products/p3.svg", images: ["assets/img/products/p3.svg"],
    description: "Placeholder — substitua pela descrição do seu produto." },
  { id: "p4", name: "Camisa Manga Longa", category: "Seleções", price: 109.90,
    badge: "", sizes: ["P","M","G","GG"],
    image: "assets/img/products/p4.svg", images: ["assets/img/products/p4.svg"],
    description: "Placeholder — substitua pela descrição do seu produto." },
  { id: "p5", name: "Camisa Infantil", category: "Infantil", price: 79.90,
    badge: "", sizes: ["4","6","8","10","12"],
    image: "assets/img/products/p5.svg", images: ["assets/img/products/p5.svg"],
    description: "Placeholder — substitua pela descrição do seu produto." },
  { id: "p6", name: "Camisa Treino", category: "Treino", price: 89.90,
    badge: "", sizes: ["P","M","G","GG"],
    image: "assets/img/products/p6.svg", images: ["assets/img/products/p6.svg"],
    description: "Placeholder — substitua pela descrição do seu produto." },
  { id: "p7", name: "Camisa Edição Especial", category: "Seleções", price: 129.90,
    badge: "Limitada", sizes: ["P","M","G","GG"],
    image: "assets/img/products/p7.svg", images: ["assets/img/products/p7.svg"],
    description: "Placeholder — substitua pela descrição do seu produto." },
  { id: "p8", name: "Camisa Retrô 2006", category: "Retrô", price: 119.90,
    badge: "Retrô", sizes: ["P","M","G","GG"],
    image: "assets/img/products/p8.svg", images: ["assets/img/products/p8.svg"],
    description: "Placeholder — substitua pela descrição do seu produto." },
];

/* ==========================================================================
   Utilidades
   ========================================================================== */
const CART_KEY = "loja_cart_v1";

function money(v) {
  const n = v.toFixed(2).replace(".", ",");
  return CONFIG.currencyBefore ? `${CONFIG.currency} ${n}` : `${n} ${CONFIG.currency}`;
}
function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}
function productById(id) { return PRODUCTS.find(p => p.id === id); }
function cartCount() { return getCart().reduce((s, i) => s + i.qty, 0); }
function cartTotal() {
  return getCart().reduce((s, i) => {
    const p = productById(i.id); return p ? s + p.price * i.qty : s;
  }, 0);
}
function addToCart(id, size, qty = 1) {
  const cart = getCart();
  const key = id + "|" + (size || "");
  const existing = cart.find(i => (i.id + "|" + (i.size || "")) === key);
  if (existing) existing.qty += qty;
  else cart.push({ id, size: size || "", qty });
  saveCart(cart);
  toast("Adicionado ao carrinho");
}
function removeFromCart(id, size) {
  const cart = getCart().filter(i => !(i.id === id && (i.size || "") === (size || "")));
  saveCart(cart);
}
function updateCartCount() {
  document.querySelectorAll("[data-cart-count]").forEach(el => {
    const c = cartCount();
    el.textContent = c;
    el.style.display = c > 0 ? "inline-flex" : "none";
  });
}
function toast(msg) {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._timer); t._timer = setTimeout(() => t.classList.remove("show"), 1800);
}
function getParam(name) { return new URLSearchParams(location.search).get(name); }

/* ==========================================================================
   Header / Footer compartilhados
   ========================================================================== */
function renderChrome() {
  document.querySelectorAll("[data-brand]").forEach(el => el.textContent = CONFIG.brand);
  const y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
  updateCartCount();
}

/* ==========================================================================
   Home
   ========================================================================== */
function renderHome() {
  const grid = document.querySelector("[data-product-grid]");
  if (!grid) return;
  grid.innerHTML = PRODUCTS.map(p => `
    <div class="card">
      <a class="card-media" href="product.html?id=${p.id}">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </a>
      <div class="card-body">
        <span class="card-cat">${p.category}</span>
        <a class="card-name" href="product.html?id=${p.id}">${p.name}</a>
        <div class="card-foot">
          <span class="price">${money(p.price)}</span>
          <button class="add-btn" data-add="${p.id}">Adicionar</button>
        </div>
      </div>
    </div>`).join("");

  grid.querySelectorAll("[data-add]").forEach(btn =>
    btn.addEventListener("click", () => {
      const p = productById(btn.dataset.add);
      addToCart(p.id, p.sizes[0], 1);
    }));
}

/* ==========================================================================
   Product detail
   ========================================================================== */
function renderProduct() {
  const root = document.querySelector("[data-pdp]");
  if (!root) return;
  const p = productById(getParam("id")) || PRODUCTS[0];
  document.title = `${p.name} — ${CONFIG.brand}`;
  let size = p.sizes[0];
  let qty = 1;

  root.innerHTML = `
    <div class="pdp-gallery">
      <div class="main-img"><img id="pdpMain" src="${p.images[0]}" alt="${p.name}"></div>
      ${p.images.length > 1 ? `<div class="pdp-thumbs">${p.images.map((im,i) =>
        `<img src="${im}" class="${i===0?'active':''}" data-thumb="${im}">`).join("")}</div>` : ""}
    </div>
    <div class="pdp-info">
      <span class="card-cat">${p.category}</span>
      <h1>${p.name}</h1>
      <div class="price">${money(p.price)}</div>
      <p class="pdp-desc">${p.description}</p>
      <div><strong>Tamanho</strong></div>
      <div class="sizes">${p.sizes.map((s,i) =>
        `<button class="size ${i===0?'active':''}" data-size="${s}">${s}</button>`).join("")}</div>
      <div class="qty-row">
        <div class="qty">
          <button data-qty="-1">−</button><span id="qtyVal">1</span><button data-qty="1">+</button>
        </div>
      </div>
      <button class="btn" id="pdpAdd">Adicionar ao carrinho</button>
    </div>`;

  root.querySelectorAll("[data-thumb]").forEach(t =>
    t.addEventListener("click", () => {
      document.getElementById("pdpMain").src = t.dataset.thumb;
      root.querySelectorAll("[data-thumb]").forEach(x => x.classList.remove("active"));
      t.classList.add("active");
    }));
  root.querySelectorAll("[data-size]").forEach(b =>
    b.addEventListener("click", () => {
      size = b.dataset.size;
      root.querySelectorAll("[data-size]").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
    }));
  root.querySelectorAll("[data-qty]").forEach(b =>
    b.addEventListener("click", () => {
      qty = Math.max(1, qty + parseInt(b.dataset.qty, 10));
      document.getElementById("qtyVal").textContent = qty;
    }));
  document.getElementById("pdpAdd").addEventListener("click", () => addToCart(p.id, size, qty));
}

/* ==========================================================================
   Cart
   ========================================================================== */
function renderCart() {
  const root = document.querySelector("[data-cart]");
  if (!root) return;
  const cart = getCart();

  if (!cart.length) {
    root.innerHTML = `<div class="empty">
      <h2>Seu carrinho está vazio</h2>
      <p>Explore nossos produtos e adicione suas camisas favoritas.</p>
      <a class="btn" href="index.html">Ver produtos</a></div>`;
    return;
  }

  const items = cart.map(i => {
    const p = productById(i.id); if (!p) return "";
    return `<div class="cart-item">
      <img src="${p.image}" alt="${p.name}">
      <div>
        <div class="ci-name">${p.name}</div>
        <div class="ci-meta">Tamanho: ${i.size || "único"} · Qtd: ${i.qty}</div>
        <button class="ci-remove" data-remove="${p.id}" data-size="${i.size}">Remover</button>
      </div>
      <div class="price">${money(p.price * i.qty)}</div>
    </div>`;
  }).join("");

  const total = cartTotal();
  const checkoutHref = CONFIG.whatsapp
    ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Olá! Quero finalizar meu pedido: " + total.toFixed(2))}`
    : "#";

  root.innerHTML = `
    <div class="cart-layout">
      <div class="cart-items">${items}</div>
      <div class="cart-summary">
        <div class="row"><span>Subtotal</span><span>${money(total)}</span></div>
        <div class="row"><span>Frete</span><span>a calcular</span></div>
        <div class="row total"><span>Total</span><span>${money(total)}</span></div>
        <a class="btn" id="checkout" href="${checkoutHref}"${CONFIG.whatsapp ? ' target="_blank" rel="noopener"' : ''}>Finalizar compra</a>
      </div>
    </div>`;

  root.querySelectorAll("[data-remove]").forEach(b =>
    b.addEventListener("click", () => { removeFromCart(b.dataset.remove, b.dataset.size); renderCart(); }));

  if (!CONFIG.whatsapp) {
    document.getElementById("checkout").addEventListener("click", e => {
      e.preventDefault();
      toast("Configure o checkout (WhatsApp/pagamento) em store.js");
    });
  }
}

/* ==========================================================================
   Boot
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  renderChrome();
  renderHome();
  renderProduct();
  renderCart();
});
