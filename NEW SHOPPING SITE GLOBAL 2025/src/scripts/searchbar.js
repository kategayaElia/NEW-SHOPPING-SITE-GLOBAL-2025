// searchbar.js

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("productSearch");

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim().toLowerCase();
      filterProducts(query);
    });
  }
});

function filterProducts(searchTerm) {
  const allSections = document.querySelectorAll(".products");

  allSections.forEach((section) => {
    const cards = section.querySelectorAll(".product-card");

    cards.forEach((card) => {
      const name = card.querySelector("h3").textContent.toLowerCase();
      card.style.display = name.includes(searchTerm) ? "block" : "none";
    });
  });
}
