// PRODUCTS
const products = [
  { id: 1, name: "Wireless Headphones", price: 120, img: "assests/images/headphones.png" },
  { id: 2, name: "Smart Watch", price: 150, img: "assests/images/smartwatch.png" },
  { id: 3, name: "Gaming Mouse", price: 45, img: "assests/images/mouse.png" },
  { id: 4, name: "Laptop Stand", price: 30, img: "assests/images/laptopstand.png" },
  { id: 5, name: "Bluetooth Speaker", price: 60, img: "assests/images/speaker.png" }
];

// CART
let carts = JSON.parse(localStorage.getItem("cart")) || [];

// USERS
let users = JSON.parse(localStorage.getItem("users")) || [];

// UTILITY FUNCTIONS
function updateCartCount() {
  const countEl = document.getElementById("cart-count");
  if (countEl) countEl.textContent = cart.length;
}

// SHOW PRODUCTS ON PRODUCTS PAGE & HOME
function showProducts(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";
  products.forEach(product => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${product.img}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>$${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
  });
}

// ADD TO CART
function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`${item.name} added to cart!`);
}

// SHOW CART ITEMS
function showCart() {
  const cartContainer = document.getElementById("cart-items");
  const totalContainer = document.getElementById("cart-total");
  if (!cartContainer) return;

  let total = 0;
  cartContainer.innerHTML = "";
  cart.forEach((item, index) => {
    total += item.price;
    cartContainer.innerHTML += `
      <div class="cart-item">
        ${item.name} - $${item.price}
        <button onclick="removeCartItem(${index})">Remove</button>
      </div>
    `;
  });
  if(totalContainer) totalContainer.innerHTML = `<h3>Total: $${total}</h3>`;
}

// REMOVE ITEM
function removeCartItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  showCart();
  updateCartCount();
}

// CHECKOUT PAGE
function showCheckout() {
  const checkoutContainer = document.getElementById("checkout-items");
  const totalContainer = document.getElementById("checkout-total");
  if (!checkoutContainer) return;

  let total = 0;
  checkoutContainer.innerHTML = "";
  cart.forEach((item) => {
    total += item.price;
    checkoutContainer.innerHTML += `<div>${item.name} - $${item.price}</div>`;
  });

  if(totalContainer) totalContainer.innerHTML = `<h3>Total: $${total}</h3>`;
}

// PLACE ORDER
function placeOrder() {
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  window.location.href = "success.html";
}

// LOGIN / SIGNUP
function handleLogin() {
  const form = document.getElementById("login-form");
  if(!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    let user = users.find(u => u.username === username);
    if(!user) {
      // SIGNUP
      users.push({username, password});
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("loggedInUser", username);
      alert("Signup successful! Logged in.");
    } else if(user.password === password) {
      localStorage.setItem("loggedInUser", username);
      alert("Login successful!");
    } else {
      alert("Incorrect password!");
      return;
    }

    window.location.href = "index.html";
  });
}

// INIT
window.onload = () => {
  showProducts("product-list");
  showProducts("featured-products");
  showCart();
  showCheckout();
  updateCartCount();
  handleLogin();

  const checkoutBtn = document.getElementById("checkout-btn");
  if(checkoutBtn) checkoutBtn.addEventListener("click", () => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if(!loggedInUser) {
      alert("Please login to proceed to checkout.");
      window.location.href = "login.html";
    } else {
      window.location.href = "checkout.html";
    }
  });

  const placeOrderBtn = document.getElementById("place-order-btn");
  if(placeOrderBtn) placeOrderBtn.addEventListener("click", placeOrder);
};
// CART COUNT (GLOBAL)
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  const cartCount = document.getElementById("cart-count");
  if (cartCount) cartCount.textContent = cart.length;
}

updateCartCount();
