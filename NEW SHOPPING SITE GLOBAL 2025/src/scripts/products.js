// Product listing and filtering
const products = [
  { name: "Casual Shirt", category: "shirts", price: 25 },
  { name: "Luxury Watch", category: "watches", price: 120 },
  { name: "Men’s Suit", category: "suites-for-men", price: 200 },
  { name: "Women’s Suit", category: "suites-for-women", price: 180 }
];

function displayProducts(filterCategory = null) {
  const container = document.getElementById("product-list");
  if (!container) return;

  container.innerHTML = "";
  products
    .filter(p => !filterCategory || p.category === filterCategory)
    .forEach(p => {
      const card = document.createElement("div");
      card.className = "product-card";
      card.innerHTML = `
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <button onclick="addToCart('${p.name}', ${p.price})">Add to Cart</button>
      `;
      container.appendChild(card);
    });
}

// Example usage:
// displayProducts("shirts");