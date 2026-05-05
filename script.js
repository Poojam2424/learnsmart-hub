// ===== PRODUCT DATA =====
const courses = [
  { id: "c1", title: "Python Programming", price: 49.99, type: "course", description: "Master Python from basics to advanced. Build real projects with hands-on exercises.", icon: "🐍" },
  { id: "c2", title: "C Programming", price: 39.99, type: "course", description: "Learn the foundation of all programming languages. Pointers, memory, and systems programming.", icon: "⚙️" },
  { id: "c3", title: "C++ Programming", price: 44.99, type: "course", description: "Object-oriented programming, STL, templates, and modern C++ features.", icon: "🔧" },
  { id: "c4", title: "Java Programming", price: 49.99, type: "course", description: "Enterprise-grade development with Java. OOP, Spring Boot, and microservices.", icon: "☕" },
  { id: "c5", title: "Web Development", price: 59.99, type: "course", description: "Full-stack web development with HTML, CSS, JavaScript, React, and Node.js.", icon: "🌐" },
];

const notes = [
  { id: "n1", title: "Python Notes", price: 9.99, type: "notes", description: "Comprehensive Python notes covering syntax, data structures, and algorithms.", icon: "📝" },
  { id: "n2", title: "C Notes", price: 7.99, type: "notes", description: "Complete C language reference with examples and exercises.", icon: "📄" },
  { id: "n3", title: "C++ Notes", price: 8.99, type: "notes", description: "Detailed C++ notes with OOP concepts, STL, and competitive programming tips.", icon: "📋" },
  { id: "n4", title: "Java Notes", price: 9.99, type: "notes", description: "Java programming notes with collections, multithreading, and design patterns.", icon: "📖" },
  { id: "n5", title: "Web Dev Notes", price: 12.99, type: "notes", description: "Frontend and backend web development cheat sheets and references.", icon: "📚" },
];

// ===== BMC DATA =====
const bmcData = [
  { title: "Customer Segments", content: "College students, self-taught developers, career switchers, and working professionals seeking tech upskilling." },
  { title: "Value Proposition", content: "Affordable, high-quality tech courses and notes with hands-on projects, curated by industry experts." },
  { title: "Channels", content: "Website, social media marketing, email newsletters, YouTube tutorials, and tech community partnerships." },
  { title: "Revenue Streams", content: "Course sales, notes subscriptions, premium memberships, corporate training packages." },
  { title: "Key Partners", content: "Tech companies, university professors, content creators, payment processors (Stripe, PayPal)." },
  { title: "Cost Structure", content: "Content creation, platform hosting, marketing, instructor compensation, customer support." },
];

// ===== SECURITY LOGS =====
const securityLogs = [
  { time: "2026-03-31 10:23:15", type: "warning", msg: "Failed login attempt from IP 192.168.1.45 — 3 attempts" },
  { time: "2026-03-31 10:24:02", type: "critical", msg: "SQL Injection detected: ' OR 1=1 -- from IP 10.0.0.22" },
  { time: "2026-03-31 10:25:30", type: "info", msg: "User john@example.com logged in successfully" },
  { time: "2026-03-31 10:26:45", type: "warning", msg: "Brute force attempt blocked from IP 203.0.113.5" },
  { time: "2026-03-31 10:28:10", type: "critical", msg: "XSS payload detected in search input from IP 198.51.100.7" },
];

// ===== TOAST NOTIFICATION =====
function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = "toast " + type + " show";
  setTimeout(() => { toast.className = "toast"; }, 3500);
}

// ===== NAVIGATION =====
function showPage(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById("page-" + page).classList.add("active");
  document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
  const links = document.querySelectorAll(".nav-link");
  links.forEach(l => {
    if (l.getAttribute("onclick") && l.getAttribute("onclick").includes("'" + page + "'")) {
      l.classList.add("active");
    }
  });
  document.getElementById("navLinks").classList.remove("open");
  window.scrollTo(0, 0);
  if (page === "cart") renderCart();
  if (page === "checkout") {
    document.getElementById("checkoutTotal").textContent = "$" + getCartTotal().toFixed(2);
  }
}

function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("open");
}

// ===== PRODUCT CARD RENDERER =====
function createProductCard(product) {
  return `
    <div class="product-card">
      <div class="product-icon">${product.icon}</div>
      <span class="product-tag">${product.type === "course" ? "Course" : "Notes"}</span>
      <h3>${product.title}</h3>
      <p class="desc">${product.description}</p>
      <div class="product-footer">
        <span class="product-price">$${product.price.toFixed(2)}</span>
        <button class="btn btn-hero btn-sm" onclick="addToCart('${product.id}')">🛒 Add</button>
      </div>
    </div>`;
}

// ===== RENDER PAGES =====
function renderFeatured() {
  document.getElementById("featuredCourses").innerHTML = courses.slice(0, 3).map(createProductCard).join("");
  document.getElementById("featuredNotes").innerHTML = notes.slice(0, 3).map(createProductCard).join("");
}

function renderAllCourses(list) {
  const el = document.getElementById("coursesList");
  const empty = document.getElementById("coursesEmpty");
  if (list.length === 0) { el.innerHTML = ""; empty.style.display = "block"; }
  else { el.innerHTML = list.map(createProductCard).join(""); empty.style.display = "none"; }
}

function renderAllNotes(list) {
  const el = document.getElementById("notesList");
  const empty = document.getElementById("notesEmpty");
  if (list.length === 0) { el.innerHTML = ""; empty.style.display = "block"; }
  else { el.innerHTML = list.map(createProductCard).join(""); empty.style.display = "none"; }
}

function filterCourses() {
  const q = document.getElementById("courseSearch").value.toLowerCase();
  renderAllCourses(courses.filter(c => c.title.toLowerCase().includes(q)));
}

function filterNotes() {
  const q = document.getElementById("notesSearch").value.toLowerCase();
  renderAllNotes(notes.filter(n => n.title.toLowerCase().includes(q)));
}

// ===== BMC RENDER =====
function renderBMC() {
  document.getElementById("bmcGrid").innerHTML = bmcData.map(item =>
    `<div class="bmc-card"><h3>${item.title}</h3><p>${item.content}</p></div>`
  ).join("");
}

// ===== SECURITY LOGS RENDER =====
function renderSecurityLogs() {
  const container = document.getElementById("securityLogs");
  container.innerHTML = securityLogs.map(log => {
    const icon = log.type === "critical" ? "🔴" : log.type === "warning" ? "🟡" : "🟢";
    return `<div class="log-entry ${log.type}">
      <span class="log-icon">${icon}</span>
      <div><span class="log-time">${log.time}</span><p>${log.msg}</p></div>
    </div>`;
  }).join("");

  // Also output to console
  console.log("=== LearnSmart Hub Security Log Analysis ===");
  securityLogs.forEach(log => {
    const method = log.type === "critical" ? "error" : log.type === "warning" ? "warn" : "log";
    console[method]("[" + log.time + "] " + log.msg);
  });
}

// ===== CART (SESSION STORAGE) =====
function getCart() {
  try { const d = sessionStorage.getItem("learnsmart-cart"); return d ? JSON.parse(d) : []; }
  catch { return []; }
}
function saveCart(items) { sessionStorage.setItem("learnsmart-cart", JSON.stringify(items)); }

function getCartTotal() {
  return getCart().reduce((sum, i) => sum + i.price * i.quantity, 0);
}
function getCartCount() {
  return getCart().reduce((sum, i) => sum + i.quantity, 0);
}

function updateBadge() {
  document.getElementById("cartBadge").textContent = getCartCount();
}

function addToCart(productId) {
  const allProducts = [...courses, ...notes];
  const product = allProducts.find(p => p.id === productId);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) { existing.quantity += 1; }
  else { cart.push({ id: product.id, title: product.title, price: product.price, type: product.type, quantity: 1 }); }
  saveCart(cart);
  updateBadge();
  showToast(product.title + " added to cart!");
}

function removeFromCart(id) {
  const cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
  updateBadge();
  renderCart();
}

function updateQuantity(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) { item.quantity = Math.max(1, item.quantity + delta); }
  saveCart(cart);
  updateBadge();
  renderCart();
}

function renderCart() {
  const items = getCart();
  const emptyEl = document.getElementById("cartEmpty");
  const contentEl = document.getElementById("cartContent");
  if (items.length === 0) {
    emptyEl.style.display = "block";
    contentEl.style.display = "none";
    return;
  }
  emptyEl.style.display = "none";
  contentEl.style.display = "grid";
  
  document.getElementById("cartItems").innerHTML = items.map(item => `
    <div class="cart-item">
      <div class="item-info"><h3>${item.title}</h3><p>${item.type}</p></div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)">−</button>
        <span>${item.quantity}</span>
        <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
      </div>
      <span class="item-price">$${(item.price * item.quantity).toFixed(2)}</span>
      <button class="btn btn-ghost" onclick="removeFromCart('${item.id}')">🗑️</button>
    </div>
  `).join("");
  
  const total = getCartTotal();
  const count = getCartCount();
  document.getElementById("itemCount").textContent = "Items (" + count + ")";
  document.getElementById("summaryTotal").textContent = "$" + total.toFixed(2);
  document.getElementById("cartTotalPrice").textContent = "$" + total.toFixed(2);
}

// ===== CHECKOUT / PAYMENT =====
function handlePayment(method) {
  const name = document.getElementById("checkoutName").value.trim();
  const email = document.getElementById("checkoutEmail").value.trim();
  if (!name || !email) { showToast("Please fill in your details.", "error"); return; }
  if (getCart().length === 0) { showToast("Your cart is empty.", "error"); return; }
  sessionStorage.removeItem("learnsmart-cart");
  updateBadge();
  showToast("Payment Successful via " + method + "! 🎉 Thank you for your purchase.");
  setTimeout(() => showPage("home"), 2000);
}

// ===== LOGIN / SIGNUP =====
let isSignup = false;
let captchaA = 0, captchaB = 0;

function simpleMD5(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const chr = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + chr;
    hash |= 0;
  }
  return Math.abs(hash).toString(16).padStart(8, "0");
}

function generateCaptcha() {
  captchaA = Math.floor(Math.random() * 10) + 1;
  captchaB = Math.floor(Math.random() * 10) + 1;
  document.getElementById("captchaLabel").textContent = "CAPTCHA: What is " + captchaA + " + " + captchaB + "?";
}

function toggleAuth(e) {
  e.preventDefault();
  isSignup = !isSignup;
  document.getElementById("signupFields").style.display = isSignup ? "block" : "none";
  document.getElementById("captchaGroup").style.display = isSignup ? "block" : "none";
  document.getElementById("loginTitle").textContent = isSignup ? "Create Account" : "Welcome Back";
  document.getElementById("loginSubtitle").textContent = isSignup ? "Join thousands of learners today" : "Log in to access your courses";
  document.getElementById("authBtn").textContent = isSignup ? "Sign Up" : "Log In";
  document.getElementById("authToggleText").textContent = isSignup ? "Already have an account?" : "Don't have an account?";
  document.getElementById("authToggleLink").textContent = isSignup ? "Log In" : "Sign Up";
  if (isSignup) generateCaptcha();
}

function handleAuth(e) {
  e.preventDefault();
  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value.trim();
  if (!email || !password) { showToast("Please fill in all required fields.", "error"); return; }
  if (password.length < 6) { showToast("Password must be at least 6 characters.", "error"); return; }
  if (isSignup) {
    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    if (!firstName || !lastName) { showToast("Please enter your full name.", "error"); return; }
    const answer = parseInt(document.getElementById("captchaAnswer").value);
    if (answer !== captchaA + captchaB) { showToast("CAPTCHA answer is incorrect.", "error"); return; }
    const hashedPw = simpleMD5(password);
    console.log("Signup - Password hash:", hashedPw);
    showToast("Account created successfully! Welcome to LearnSmart Hub! 🎓");
  } else {
    showToast("Login successful! Welcome back! 👋");
  }
}

// ===== NEWSLETTER =====
function handleNewsletter(e) {
  e.preventDefault();
  const email = document.getElementById("newsletterEmail").value.trim();
  if (!email || !email.includes("@")) { showToast("Please enter a valid email.", "error"); return; }
  showToast("You are subscribed to LearnSmart Hub newsletter! 🎉");
  document.getElementById("newsletterEmail").value = "";
}

// ===== CONTACT =====
function handleContact(e) {
  e.preventDefault();
  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const msg = document.getElementById("contactMsg").value.trim();
  if (!name || !email || !msg) { showToast("Please fill in all fields.", "error"); return; }
  showToast("Message sent successfully! We'll get back to you soon. 📧");
  document.getElementById("contactName").value = "";
  document.getElementById("contactEmail").value = "";
  document.getElementById("contactMsg").value = "";
}

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  renderFeatured();
  renderAllCourses(courses);
  renderAllNotes(notes);
  renderBMC();
  renderSecurityLogs();
  updateBadge();
});
