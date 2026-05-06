// Products
const products = [
  { id: 1, name: "Sneakers", price: 2999, img: "https://images.unsplash.com/photo-1579446650032-86effeeb3389?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHNuZWFrZXJzfGVufDB8fDB8fHww"},
  { id: 2, name: "Cap", price: 1300, img: "https://plus.unsplash.com/premium_photo-1675989087109-f8a00bfea7d1?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2Fwc3xlbnwwfHwwfHx8MA%3D%3D" },
  { id: 3, name: "Smart Watch", price: 4999, img: "https://media.istockphoto.com/id/1130693402/photo/checking-her-heart-rate-on-a-smart-watch.webp?a=1&b=1&s=612x612&w=0&k=20&c=Dp8jIBkbQdQKv-u1rxa_PTcJnacq65f9lO5oJ49pZx8=" },
  { id: 4, name: "Denim Jacket", price: 1999, img: "https://plus.unsplash.com/premium_photo-1698260795268-cc7e0d5c3174?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGVuaW0lMjBqYWNrZXR8ZW58MHx8MHx8fDA%3D" },
  { id: 5, name: "Shirt", price: 1100, img: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c2hpcnRzfGVufDB8fDB8fHww" },
  { id: 6, name: "Oversized Hoodie", price: 2599, img: "https://images.unsplash.com/photo-1713884196922-66e38abd51b0?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8b3ZlcnNpemVkJTIwaG9vZGllfGVufDB8fDB8fHww" },
  { id: 7, name: "Sunglasses", price: 1600, img:"https://images.unsplash.com/photo-1577803645773-f96470509666?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c3VuZ2xhc3Nlc3xlbnwwfHwwfHx8MA%3D%3D"},
  { id: 8, name: "Belts", price: 1300, img: "https://images.unsplash.com/photo-1664286022075-8e997e95bd17?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmVsdHN8ZW58MHx8MHx8fDA%3D" },
  { id: 9, name: "T-shirt", price: 1800, img: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dHNoaXJ0fGVufDB8fDB8fHww" },
  { id: 10, name: "Wallet", price: 2200, img: "https://plus.unsplash.com/premium_photo-1681589453747-53fd893fa420?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2FsbGV0fGVufDB8fDB8fHww" }
];


// Cart (using localStorage so cart works across all pages)
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Render Products
function renderProducts(limit) {
  const productList = document.getElementById("product-list");
  if (!productList) return;

  productList.innerHTML = "";
  let items = limit ? products.slice(0, limit) : products;

  items.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <div class="price">₹${p.price}</div>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}

// Render Cart
function renderCart() {
  const cartList = document.getElementById("cart-list");
  const cartTotal = document.getElementById("cart-total");
  if (!cartList) return;

  cartList.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - ₹${item.price}
      <button onclick="removeFromCart(${index})">Remove</button>
    `;
    cartList.appendChild(li);
  });

  if (cartTotal) cartTotal.textContent = "Total: ₹" + total;
  updateCartCount();
}

// Add to Cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  saveCart();
  renderCart();
}

// Remove from Cart
function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

// Save Cart to localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Update Cart Count (navbar)
function updateCartCount() {
  const cartCount = document.getElementById("cart-count");
  if (cartCount) cartCount.textContent = cart.length;
}

// Initialize
window.onload = () => {
    renderProducts();
  renderCart(3);  // on cart page
  updateCartCount(); // everywhere
};
