// ==================== PRODUCT DATA ====================
const products = [
  {
    id: 1,
    name: "Men's Winter Leather Jacket",
    category: "jackets",
    price: 35.99,
    oldPrice: 49.99,
    image: "images/products/jacket-1.jpg",
    images: [
      "images/products/jacket-1.jpg",
      "images/products/jacket-2.jpg",
      "images/products/jacket-3.jpg",
    ],
    description:
      "Premium quality leather jacket perfect for winter. Features a warm inner lining and stylish design.",
    rating: 4.5,
    reviews: 120,
  },
  {
    id: 2,
    name: "Smart Watch Vital Plus",
    category: "watches",
    price: 100,
    oldPrice: 130,
    image: "images/products/watch-1.jpg",
    images: [
      "images/products/watch-1.jpg",
      "images/products/watch-2.jpg",
      "images/products/watch-3.jpg",
    ],
    description:
      "Track your fitness goals with this advanced smartwatch. Heart rate monitor, GPS, and 7-day battery.",
    rating: 4.7,
    reviews: 89,
  },
  {
    id: 3,
    name: "Hair Cleaner Unisex Shampoo",
    category: "cosmetics",
    price: 15,
    oldPrice: 20,
    image: "images/products/shampoo.jpg",
    images: ["images/products/shampoo.jpg"],
    description:
      "Gentle yet effective hair cleanser suitable for all hair types. Enriched with natural extracts.",
    rating: 4.2,
    reviews: 200,
  },
  {
    id: 4,
    name: "Men's Leather Formal Shoes",
    category: "shoes",
    price: 50,
    oldPrice: 65,
    image: "images/products/shoe-1_1.jpg",
    images: ["images/products/shoe-1_1.jpg", "images/products/shoe-1.jpg"],
    description:
      "Classic formal leather shoes crafted for comfort and elegance. Perfect for office and events.",
    rating: 4.3,
    reviews: 75,
  },
  {
    id: 5,
    name: "Better Basic French Shorts",
    category: "clothes",
    price: 69.99,
    oldPrice: 85,
    image: "images/products/shorts-1.jpg",
    images: ["images/products/shorts-1.jpg", "images/products/shorts-2.jpg"],
    description:
      "Comfortable cotton blend shorts with a relaxed fit. Great for casual outings and workouts.",
    rating: 4.1,
    reviews: 55,
  },
  {
    id: 6,
    name: "Titan 100ml Women's Perfume",
    category: "cosmetics",
    price: 200,
    oldPrice: 250,
    image: "images/products/perfume.jpg",
    images: ["images/products/perfume.jpg"],
    description:
      "Luxurious floral fragrance with notes of jasmine and vanilla. Long-lasting scent for all occasions.",
    rating: 4.8,
    reviews: 310,
  },
  {
    id: 7,
    name: "Cowboy Swagger Belt",
    category: "accessories",
    price: 35,
    oldPrice: 45,
    image: "images/products/belt.jpg",
    images: ["images/products/belt.jpg"],
    description:
      "Genuine leather belt with a classic buckle. Durable and stylish for everyday wear.",
    rating: 4.0,
    reviews: 42,
  },
  {
    id: 8,
    name: "Women's Vintage Jewellery Set",
    category: "jewelry",
    price: 500,
    oldPrice: 650,
    image: "images/products/jewellery-1.jpg",
    images: [
      "images/products/jewellery-1.jpg",
      "images/products/jewellery-2.jpg",
      "images/products/jewellery-3.jpg",
    ],
    description:
      "Elegant vintage-inspired jewellery set including necklace, earrings, and bracelet.",
    rating: 4.6,
    reviews: 160,
  },
  {
    id: 9,
    name: "Classic Denim Jacket",
    category: "jackets",
    price: 45,
    oldPrice: 60,
    image: "images/products/jacket-4.jpg",
    images: [
      "images/products/jacket-4.jpg",
      "images/products/jacket-5.jpg",
      "images/products/jacket-6.jpg",
    ],
    description:
      "Timeless denim jacket with a modern fit. Versatile layering piece for any season.",
    rating: 4.4,
    reviews: 98,
  },
  {
    id: 10,
    name: "Premium Sports Watch",
    category: "watches",
    price: 85,
    oldPrice: 110,
    image: "images/products/watch-2.jpg",
    images: [
      "images/products/watch-2.jpg",
      "images/products/watch-3.jpg",
      "images/products/watch-4.jpg",
    ],
    description:
      "Rugged sports watch with water resistance, stopwatch, and backlight display.",
    rating: 4.3,
    reviews: 67,
  },
  {
    id: 11,
    name: "Running Sports Shoes",
    category: "shoes",
    price: 75,
    oldPrice: 95,
    image: "images/products/sports-1.jpg",
    images: [
      "images/products/sports-1.jpg",
      "images/products/sports-2.jpg",
      "images/products/sports-3.jpg",
    ],
    description:
      "Lightweight running shoes with cushioned sole for maximum comfort during exercise.",
    rating: 4.5,
    reviews: 145,
  },
  {
    id: 12,
    name: "Casual Sneakers",
    category: "shoes",
    price: 55,
    oldPrice: 70,
    image: "images/products/shoe-2.jpg",
    images: ["images/products/shoe-2.jpg", "images/products/shoe-2_1.jpg"],
    description:
      "Trendy casual sneakers that go with any outfit. Breathable material and durable sole.",
    rating: 4.2,
    reviews: 88,
  },
  {
    id: 13,
    name: "Slim Fit Formal Shirt",
    category: "clothes",
    price: 30,
    oldPrice: 40,
    image: "images/products/shirt-1.jpg",
    images: ["images/products/shirt-1.jpg", "images/products/shirt-2.jpg"],
    description:
      "Crisp formal shirt with a modern slim fit. Wrinkle-resistant fabric for a polished look.",
    rating: 4.1,
    reviews: 63,
  },
  {
    id: 14,
    name: "Party Wear Dress",
    category: "clothes",
    price: 120,
    oldPrice: 150,
    image: "images/products/party-wear-1.jpg",
    images: [
      "images/products/party-wear-1.jpg",
      "images/products/party-wear-2.jpg",
    ],
    description:
      "Stunning party wear dress with elegant detailing. Perfect for special occasions.",
    rating: 4.7,
    reviews: 210,
  },
  {
    id: 15,
    name: "Gold Pendant Necklace",
    category: "jewelry",
    price: 350,
    oldPrice: 420,
    image: "images/products/jewellery-2.jpg",
    images: [
      "images/products/jewellery-2.jpg",
      "images/products/jewellery-3.jpg",
    ],
    description:
      "Beautiful gold-plated pendant necklace with intricate design. A timeless piece.",
    rating: 4.5,
    reviews: 130,
  },
  {
    id: 16,
    name: "Leather Hiking Boots",
    category: "shoes",
    price: 90,
    oldPrice: 115,
    image: "images/products/shoe-3.jpg",
    images: [
      "images/products/shoe-3.jpg",
      "images/products/shoe-4.jpg",
      "images/products/shoe-5.jpg",
    ],
    description:
      "Durable leather hiking boots with ankle support and grip sole for outdoor adventures.",
    rating: 4.6,
    reviews: 95,
  },
];

// ==================== CART FUNCTIONS ====================
function getCart() {
  return JSON.parse(localStorage.getItem("amandaCart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("amandaCart", JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId, qty = 1) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty,
    });
  }
  saveCart(cart);
  showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter((item) => item.id !== productId);
  saveCart(cart);
}

function updateCartQty(productId, qty) {
  const cart = getCart();
  const item = cart.find((i) => i.id === productId);
  if (item) {
    item.qty = Math.max(1, qty);
    saveCart(cart);
  }
}

function getCartTotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function updateCartCount() {
  const badges = document.querySelectorAll(".cart-count");
  const count = getCartCount();
  badges.forEach((b) => {
    b.textContent = count;
    b.style.display = count > 0 ? "inline-flex" : "none";
  });
}

// ==================== AUTH FUNCTIONS ====================
function getUser() {
  return JSON.parse(localStorage.getItem("amandaUser"));
}

function saveUser(user) {
  localStorage.setItem("amandaUser", JSON.stringify(user));
}

function logout() {
  localStorage.removeItem("amandaUser");
  window.location.href = "index.html";
}

function getUsers() {
  return JSON.parse(localStorage.getItem("amandaUsers")) || [];
}

function saveUsers(users) {
  localStorage.setItem("amandaUsers", JSON.stringify(users));
}

function registerUser(name, email, password) {
  const users = getUsers();
  if (users.find((u) => u.email === email)) {
    return { success: false, message: "Email already registered." };
  }
  const user = {
    id: Date.now(),
    name,
    email,
    password,
    joined: new Date().toLocaleDateString(),
  };
  users.push(user);
  saveUsers(users);
  const { password: _, ...safeUser } = user;
  saveUser(safeUser);
  return { success: true, user: safeUser };
}

function loginUser(email, password) {
  const users = getUsers();
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) {
    return { success: false, message: "Invalid email or password." };
  }
  const { password: _, ...safeUser } = user;
  saveUser(safeUser);
  return { success: true, user: safeUser };
}

// ==================== ORDERS ====================
function getOrders() {
  return JSON.parse(localStorage.getItem("amandaOrders")) || [];
}

function saveOrder(order) {
  const orders = getOrders();
  orders.push(order);
  localStorage.setItem("amandaOrders", JSON.stringify(orders));
}

// ==================== TOAST NOTIFICATION ====================
function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.className = "toast show";
  setTimeout(() => {
    toast.className = "toast";
  }, 2500);
}

// ==================== STAR RATING HELPER ====================
function renderStars(rating) {
  let html = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) html += "&#9733;";
    else if (i - rating < 1) html += "&#9734;";
    else html += "&#9734;";
  }
  return `<span class="stars">${html}</span>`;
}

// ==================== PRODUCT CARD RENDERER ====================
function renderProductCard(product) {
  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100,
  );
  return `
    <div class="product-card" onclick="window.location.href='product.html?id=${product.id}'">
      <div class="product-card-img">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${discount > 0 ? `<span class="badge">-${discount}%</span>` : ""}
      </div>
      <div class="product-card-info">
        <h3>${product.name}</h3>
        <div class="product-card-rating">${renderStars(product.rating)} <small>(${product.reviews})</small></div>
        <div class="product-card-price">
          <strong>$${product.price.toFixed(2)}</strong>
          ${product.oldPrice ? `<del>$${product.oldPrice.toFixed(2)}</del>` : ""}
        </div>
        <button class="btn btn-primary btn-sm add-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">Add to Cart</button>
      </div>
    </div>`;
}

// ==================== NAVBAR AUTH STATE ====================
function updateNavAuth() {
  const authArea = document.querySelector(".nav-auth");
  if (!authArea) return;
  const user = getUser();
  if (user) {
    authArea.innerHTML = `
      <a href="profile.html" class="nav-user" title="${user.name}">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span>${user.name.split(" ")[0]}</span>
      </a>`;
  } else {
    authArea.innerHTML = `<a href="login.html" class="btn btn-outline btn-sm">Sign In</a>`;
  }
}

// ==================== SHARED FOOTER RENDERER ====================
function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;
  footer.innerHTML = `
    <div class="footer-grid">
      <div class="footer-col">
        <h3 class="footer-brand">Amanda.</h3>
        <p>Your one-stop fashion destination. Quality products, great prices, and fast shipping worldwide.</p>
        <div class="footer-social">
          <a href="#" aria-label="Facebook">&#9737;</a>
          <a href="#" aria-label="Twitter">&#9738;</a>
          <a href="#" aria-label="Instagram">&#9739;</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Shop</h4>
        <a href="products.html">All Products</a>
        <a href="products.html?cat=clothes">Clothes</a>
        <a href="products.html?cat=shoes">Shoes</a>
        <a href="products.html?cat=watches">Watches</a>
        <a href="products.html?cat=jewelry">Jewelry</a>
      </div>
      <div class="footer-col">
        <h4>Account</h4>
        <a href="profile.html">My Profile</a>
        <a href="cart.html">Shopping Cart</a>
        <a href="checkout.html">Checkout</a>
        <a href="profile.html#orders">Order History</a>
      </div>
      <div class="footer-col">
        <h4>Support</h4>
        <a href="#">Help Center</a>
        <a href="#">Shipping Info</a>
        <a href="#">Returns & Refunds</a>
        <a href="#">Contact Us</a>
      </div>
      <div class="footer-col">
        <h4>Newsletter</h4>
        <p>Get updates on new arrivals and exclusive deals.</p>
        <form class="footer-newsletter" onsubmit="event.preventDefault(); showToast('Subscribed!'); this.reset();">
          <input type="email" placeholder="Your email" required>
          <button type="submit" class="btn btn-primary btn-sm">Subscribe</button>
        </form>
        <img src="images/payment.png" alt="Payment methods" class="footer-payment" loading="lazy">
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; ${new Date().getFullYear()} Amanda Store. All rights reserved.</p>
    </div>`;
}

// ==================== INIT ====================
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  updateNavAuth();
  renderFooter();
});
