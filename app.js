const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

const originals = [
  {
    id: "op-001",
    title: "Golden Ganesh",
    size: "24 x 30 in",
    medium: "Acrylic on canvas",
    price: 42000,
    availability: "Available",
    image: "public/artworks/golden-ganesh.svg"
  },
  {
    id: "op-002",
    title: "Monsoon Memory",
    size: "30 x 40 in",
    medium: "Oil and acrylic",
    price: 58000,
    availability: "Reserved",
    image: "public/artworks/monsoon-memory.svg"
  },
  {
    id: "op-003",
    title: "Devotion in Red",
    size: "18 x 24 in",
    medium: "Mixed media",
    price: 31000,
    availability: "Available",
    image: "public/artworks/devotion-red.svg"
  }
];

const prints = [
  {
    id: "pp-001",
    title: "Golden Ganesh Canvas Print",
    category: "Canvas Prints",
    description: "Museum-grade canvas print with warm gold detailing and a clean gallery wrap.",
    price: 3999,
    image: "public/artworks/golden-ganesh.svg",
    sizes: ["12 x 16 in", "18 x 24 in", "24 x 30 in"],
    frames: ["No frame", "Black floating frame", "Walnut floating frame"]
  },
  {
    id: "pp-002",
    title: "Monsoon Memory Framed Print",
    category: "Framed Prints",
    description: "Premium archival print in a slim gallery frame, made for modern interiors.",
    price: 5499,
    image: "public/artworks/monsoon-memory.svg",
    sizes: ["12 x 18 in", "16 x 24 in", "20 x 30 in"],
    frames: ["Matte black", "Natural wood", "Antique gold"]
  },
  {
    id: "pp-003",
    title: "Devotion in Red Poster Print",
    category: "Poster Prints",
    description: "A vivid poster print for collectors who want accessible, expressive artwork.",
    price: 1499,
    image: "public/artworks/devotion-red.svg",
    sizes: ["A3", "A2", "18 x 24 in"],
    frames: ["No frame", "Black frame"]
  },
  {
    id: "pp-004",
    title: "Limited Edition Gold Study",
    category: "Limited Edition Prints",
    description: "Numbered print with artist authentication, limited to 50 editions.",
    price: 8999,
    image: "public/artworks/detail-gold.svg",
    sizes: ["18 x 24 in", "24 x 30 in"],
    frames: ["No frame", "Walnut floating frame", "Antique gold"]
  }
];

const app = document.querySelector("#app");
const cartKey = "latik-khaire-cart";

function getCart() {
  return JSON.parse(localStorage.getItem(cartKey) || "[]");
}

function setCart(cart) {
  localStorage.setItem(cartKey, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelector("#cartCount").textContent = count;
}

function addToCart(productId) {
  const product = prints.find((item) => item.id === productId);
  const size = document.querySelector(`#size-${productId}`).value;
  const frame = document.querySelector(`#frame-${productId}`).value;
  const quantity = Number(document.querySelector(`#qty-${productId}`).value || 1);
  const cart = getCart();
  const existing = cart.find((item) => item.productId === product.id && item.size === size && item.frame === frame);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      productId: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      size,
      frame,
      quantity
    });
  }

  setCart(cart);
  alert("Added to cart");
}

function buyNow(productId) {
  addToCart(productId);
  location.hash = "#cart";
}

function renderHome() {
  app.innerHTML = `
    <section class="wrap hero">
      <div>
        <div class="eyebrow">Official artist website</div>
        <h1>Latik Khaire</h1>
        <p class="lead">Original paintings and collectible fine art prints presented through a verified order platform for genuine collectors.</p>
        <div class="actions">
          <a class="btn btn-dark" href="#originals">Order Original</a>
          <a class="btn btn-light" href="#prints">Shop Prints</a>
        </div>
      </div>
      <div class="hero-art">
        <div class="image-frame tall"><img src="public/artworks/golden-ganesh.svg" alt="Golden Ganesh artwork"></div>
        <div class="stack">
          <div class="image-frame"><img src="public/artworks/monsoon-memory.svg" alt="Monsoon Memory artwork"></div>
          <div class="image-frame"><img src="public/artworks/detail-clay.svg" alt="Artwork detail"></div>
        </div>
      </div>
    </section>
    <section class="section band">
      <div class="wrap features">
        <div><h3>Original Orders</h3><p class="meta">Clear painting details, pricing, availability, and verified order form.</p></div>
        <div><h3>Print Shop</h3><p class="meta">Canvas, framed, poster, and limited edition print products.</p></div>
        <div><h3>Fraud Filter</h3><p class="meta">OTP demo and genuine-order confirmation before WhatsApp handoff.</p></div>
      </div>
    </section>
    ${originalsSection(true)}
    ${printsSection(true)}
  `;
}

function originalsSection(featuredOnly = false) {
  const list = featuredOnly ? originals.slice(0, 3) : originals;
  return `
    <section class="section">
      <div class="wrap">
        <div class="eyebrow">Original painting orders</div>
        <h2>${featuredOnly ? "Available Paintings" : "Original Paintings"}</h2>
        <div class="grid">
          ${list.map(artworkCard).join("")}
        </div>
      </div>
    </section>
  `;
}

function artworkCard(artwork) {
  return `
    <article class="card">
      <div class="photo"><img src="${artwork.image}" alt="${artwork.title}"></div>
      <div class="card-body">
        <div class="row" style="margin-top:0"><h3>${artwork.title}</h3><span class="pill">${artwork.availability}</span></div>
        <p class="meta">${artwork.size} / ${artwork.medium}</p>
        <div class="row"><strong>${money.format(artwork.price)}</strong><a class="pill" href="#order" onclick="selectPainting('${artwork.title}')">Order Now</a></div>
      </div>
    </article>
  `;
}

function renderOriginals() {
  app.innerHTML = `
    ${originalsSection(false)}
    ${orderForm()}
  `;
}

function printsSection(featuredOnly = false, category = "All") {
  const categories = ["All", "Canvas Prints", "Framed Prints", "Poster Prints", "Limited Edition Prints"];
  const filtered = prints.filter((product) => category === "All" || product.category === category);
  const list = featuredOnly ? prints : filtered;
  return `
    <section class="section">
      <div class="wrap">
        <div class="eyebrow">Painting prints</div>
        <h2>Collector Shop</h2>
        ${featuredOnly ? "" : `<div class="tabs">${categories.map((item) => `<button class="${item === category ? "active" : ""}" onclick="renderPrints('${item}')">${item}</button>`).join("")}</div>`}
        <div class="grid print-grid">
          ${list.map(productCard).join("")}
        </div>
      </div>
    </section>
  `;
}

function productCard(product) {
  return `
    <article class="card">
      <div class="photo"><img src="${product.image}" alt="${product.title}"></div>
      <div class="card-body">
        <p class="eyebrow">${product.category}</p>
        <h3>${product.title}</h3>
        <p class="meta">${product.description}</p>
        <label>Size<select id="size-${product.id}">${product.sizes.map((size) => `<option>${size}</option>`).join("")}</select></label>
        <label>Frame<select id="frame-${product.id}">${product.frames.map((frame) => `<option>${frame}</option>`).join("")}</select></label>
        <label>Quantity<input id="qty-${product.id}" type="number" min="1" value="1"></label>
        <div class="row"><strong>${money.format(product.price)}</strong></div>
        <div class="actions">
          <button class="btn btn-light" onclick="addToCart('${product.id}')">Add to Cart</button>
          <button class="btn btn-dark" onclick="buyNow('${product.id}')">Buy Now</button>
        </div>
      </div>
    </article>
  `;
}

function renderPrints(category = "All") {
  history.replaceState(null, "", "#prints");
  app.innerHTML = printsSection(false, category);
}

function orderForm() {
  return `
    <section class="section" id="order">
      <div class="wrap">
        <div class="eyebrow">Verified inquiry</div>
        <h2>Original Painting Order Form</h2>
        <form class="form-card form-grid" onsubmit="submitOriginalOrder(event)">
          <label>Name<input required name="name"></label>
          <label>Phone Number<input required name="phone"></label>
          <label>Email<input type="email" name="email"></label>
          <label>Painting Selected<select required id="paintingSelect" name="painting">${originals.map((item) => `<option>${item.title}</option>`).join("")}</select></label>
          <label class="wide">Shipping Address<textarea required name="address"></textarea></label>
          <label class="wide">Notes<textarea name="notes"></textarea></label>
          <label class="wide"><span><input required type="checkbox" style="width:auto"> I understand this is a genuine order.</span></label>
          <div class="wide"><button class="btn btn-dark">Send Order Request</button></div>
        </form>
      </div>
    </section>
  `;
}

function selectPainting(title) {
  setTimeout(() => {
    const select = document.querySelector("#paintingSelect");
    if (select) select.value = title;
  }, 0);
}

function submitOriginalOrder(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  const message = `Hello Latik, I want to place a genuine original painting order.%0AName: ${data.get("name")}%0APhone: ${data.get("phone")}%0APainting: ${data.get("painting")}`;
  location.href = `https://wa.me/919999999999?text=${message}`;
}

function renderCart() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  app.innerHTML = `
    <section class="section">
      <div class="wrap">
        <div class="eyebrow">Shopping cart</div>
        <h2>Your Cart</h2>
        ${cart.length ? `
          <div class="two-col">
            <div class="grid">${cart.map((item, index) => cartItem(item, index)).join("")}</div>
            <aside class="summary">
              <h3>Order Summary</h3>
              <p class="meta">Subtotal</p>
              <h3>${money.format(total)}</h3>
              <p class="meta">Shipping and final confirmation happen on WhatsApp.</p>
              <a class="btn btn-dark" href="#checkout">Checkout</a>
            </aside>
          </div>
        ` : `
          <div class="summary">
            <h3>Your cart is empty</h3>
            <p class="meta">Add a print product to begin a verified order.</p>
            <a class="btn btn-dark" href="#prints">Shop Prints</a>
          </div>
        `}
      </div>
    </section>
  `;
}

function cartItem(item, index) {
  return `
    <article class="cart-item">
      <img src="${item.image}" alt="${item.title}">
      <div>
        <h3>${item.title}</h3>
        <p class="meta">${item.size} / ${item.frame}</p>
        <strong>${money.format(item.price * item.quantity)}</strong>
        <div class="cart-controls">
          <button onclick="changeQty(${index}, -1)">-</button>
          <span class="pill">Qty ${item.quantity}</span>
          <button onclick="changeQty(${index}, 1)">+</button>
          <button onclick="removeItem(${index})">Remove</button>
        </div>
      </div>
    </article>
  `;
}

function changeQty(index, delta) {
  const cart = getCart();
  cart[index].quantity = Math.max(1, cart[index].quantity + delta);
  setCart(cart);
  renderCart();
}

function removeItem(index) {
  const cart = getCart();
  cart.splice(index, 1);
  setCart(cart);
  renderCart();
}

function renderCheckout() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  app.innerHTML = `
    <section class="section">
      <div class="wrap two-col">
        <form class="form-card form-grid" onsubmit="submitCheckout(event)">
          <div class="wide">
            <div class="eyebrow">Verified checkout</div>
            <h2>Checkout</h2>
          </div>
          <label>Name<input required name="name"></label>
          <label>Phone Number<input required name="phone" id="checkoutPhone"></label>
          <label>Email<input type="email" name="email"></label>
          <label class="wide">Shipping Address<textarea required name="address"></textarea></label>
          <div class="wide summary">
            <h3>Mobile Verification</h3>
            <p class="meta">Demo OTP is 123456.</p>
            <div class="actions">
              <button type="button" class="btn btn-light" onclick="sendOtp()">Send OTP</button>
              <input id="otpInput" placeholder="Enter OTP">
              <button type="button" class="btn btn-dark" onclick="verifyOtp()">Verify</button>
            </div>
            <p id="otpStatus" class="meta">Phone is not verified yet.</p>
          </div>
          <label class="wide"><span><input required type="checkbox" style="width:auto"> I understand this is a genuine order.</span></label>
          <div class="wide"><button class="btn btn-dark">Submit Order on WhatsApp</button></div>
        </form>
        <aside class="summary">
          <h3>Order Review</h3>
          ${cart.map((item) => `<p class="meta">${item.quantity} x ${item.title} - ${money.format(item.price * item.quantity)}</p>`).join("")}
          <h3>${money.format(total)}</h3>
        </aside>
      </div>
    </section>
  `;
}

let phoneVerified = false;

function sendOtp() {
  document.querySelector("#otpStatus").textContent = "OTP sent. Use 123456 for this demo.";
}

function verifyOtp() {
  phoneVerified = document.querySelector("#otpInput").value === "123456";
  document.querySelector("#otpStatus").textContent = phoneVerified ? "Phone number verified." : "Incorrect OTP.";
}

function submitCheckout(event) {
  event.preventDefault();
  if (!phoneVerified) {
    alert("Please verify the phone number before submitting.");
    return;
  }
  const data = new FormData(event.target);
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const lines = cart.map((item) => `${item.quantity} x ${item.title} (${item.size}, ${item.frame}) - INR ${item.price * item.quantity}`).join("%0A");
  localStorage.removeItem(cartKey);
  updateCartCount();
  location.href = `https://wa.me/919999999999?text=Hello Latik, I want to place a genuine print order.%0AName: ${data.get("name")}%0APhone: ${data.get("phone")}%0A${lines}%0ATotal: INR ${total}`;
}

function renderAdmin() {
  const orders = [
    ["ORD-1001", "Aarav Patil", "Print", "Verified", "INR 5,499"],
    ["ORD-1002", "Meera Shah", "Original", "Review", "INR 42,000"]
  ];
  app.innerHTML = `
    <section class="section">
      <div class="wrap">
        <div class="eyebrow">Artist dashboard</div>
        <h2>Admin Panel</h2>
        <div class="features">
          <div class="summary"><h3>${originals.length}</h3><p class="meta">Paintings</p></div>
          <div class="summary"><h3>${prints.length}</h3><p class="meta">Print Products</p></div>
          <div class="summary"><h3>${orders.length}</h3><p class="meta">Incoming Orders</p></div>
        </div>
        <div class="two-col section" style="padding-bottom:0">
          <form class="admin-panel form-grid">
            <h3 class="wide">Add or Edit Product</h3>
            <label>Title<input placeholder="Artwork or product title"></label>
            <label>Price<input placeholder="Price"></label>
            <label class="wide">Category<select><option>Original Painting</option><option>Canvas Print</option><option>Framed Print</option><option>Poster Print</option><option>Limited Edition Print</option></select></label>
            <button class="btn btn-dark wide" type="button">Save Product</button>
          </form>
          <div class="admin-panel">
            <h3>Incoming Orders</h3>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Order</th><th>Customer</th><th>Type</th><th>Status</th><th>Total</th></tr></thead>
                <tbody>${orders.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody>
              </table>
            </div>
            <button class="btn btn-light" style="margin-top:16px" onclick="exportOrders()">Export Orders</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function exportOrders() {
  const csv = "order,customer,type,status,total\nORD-1001,Aarav Patil,Print,Verified,INR 5499\nORD-1002,Meera Shah,Original,Review,INR 42000";
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "latik-orders.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function route() {
  const hash = location.hash || "#home";
  phoneVerified = false;
  if (hash === "#originals" || hash === "#order") renderOriginals();
  else if (hash === "#prints") renderPrints();
  else if (hash === "#cart") renderCart();
  else if (hash === "#checkout") renderCheckout();
  else if (hash === "#admin") renderAdmin();
  else renderHome();
  updateCartCount();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("hashchange", route);
window.addEventListener("load", route);
