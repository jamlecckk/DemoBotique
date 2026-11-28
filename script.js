const WHATSAPP_NUMBER = "+254756182585";
let cart = [];

// Add to Cart
function addToCart(name, price) {
  let found = cart.find(item => item.name === name);
  if (found) {
    found.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  updateCart();
  alert(name + " added to cart 🛒");
  openCart();
}

// Update Cart Display
function updateCart() {
  document.getElementById("cartCount").innerText = cart.reduce((sum, i) => sum + i.qty, 0);
  
  let itemsDiv = document.getElementById("cartItems");
  let total = 0;
  if (cart.length === 0) {
    itemsDiv.innerHTML = "<p style='color:#777'>Your cart is empty. Add something classy.</p>";
  } else {
    itemsDiv.innerHTML = cart.map((item, index) => {
      total += item.price * item.qty;
      return `<div class="cart-item"><span>${item.qty}x ${item.name}</span><span><b>Ksh ${item.price * item.qty}</b> <button onclick="removeItem(${index})" style="border:none;background:none;cursor:pointer">❌</button></span></div>`;
    }).join("");
  }
  document.getElementById("cartTotal").innerHTML = `<b>Total: Ksh ${total.toLocaleString()}</b>`;
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

// Cart Modal
function openCart() {
  document.getElementById("cartModal").style.display = "flex";
}
function closeCart() {
  document.getElementById("cartModal").style.display = "none";
}

// Filter
function filterShop(category, btn) {
  document.querySelectorAll(".filter button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  document.querySelectorAll(".card").forEach(card => {
    card.style.display = (category === "all" || card.dataset.cat === category) ? "block" : "none";
  });
}

// Search
function searchShop() {
  const q = document.getElementById("search").value.toLowerCase();
  document.querySelectorAll(".card").forEach(card => {
    const name = card.dataset.name.toLowerCase();
    card.style.display = name.includes(q) ? "block" : "none";
  });
}

// Checkout
function checkout() {
  if (cart.length === 0) { alert("Cart is empty"); return; }
  const name = document.getElementById("custName").value;
  const location = document.getElementById("custLocation").value;
  if (!name || !location) { alert("Please enter your name and delivery location"); return; }

  let total = 0;
  let list = cart.map(i => {
    total += i.price * i.qty;
    return `• ${i.qty}x ${i.name} - Ksh ${i.price * i.qty}`;
  }).join("\n");

  const message = `Hi TIFFANY! I'm ${name}. I want to order:\n\n${list}\n\nTotal: Ksh ${total.toLocaleString()}\nDelivery to: ${location}\n\nPlease confirm availability.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
}

// Close modal when clicking outside
window.onclick = function(e) {
  if (e.target.id === "cartModal") closeCart();
}