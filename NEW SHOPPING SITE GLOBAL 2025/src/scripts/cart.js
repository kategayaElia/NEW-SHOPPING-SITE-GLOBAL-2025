// cart.js

// Use localStorage to persist cart items
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add item to cart
function addToCart(name, price, image = "") {
  const item = { name, price, image, quantity: 1 };

  // Check if item already exists
  const existing = cart.find(i => i.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push(item);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${name} added to cart!`);
}

// Render cart items in cart.html
function renderCart() {
  const cartItemsDiv = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  if (!cartItemsDiv) return; // only run on cart.html

  cartItemsDiv.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";

    cartItem.innerHTML = `
      <div class="cart-item-details">
        <h3>${item.name}</h3>
        <p>Price: $${item.price} | Quantity: ${item.quantity}</p>
      </div>
      <div class="cart-item-actions">
        <button type="button" class="btn btn-outline" onclick="removeItem(${index})">Remove</button>
      </div>
    `;

    cartItemsDiv.appendChild(cartItem);
  });

  cartTotal.textContent = `Total: $${total}`;
}

// Remove item
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// Checkout
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert("Proceeding to checkout...");
  // Redirect or integrate payment gateway here
}

// Run renderCart when cart.html loads
document.addEventListener("DOMContentLoaded", renderCart);