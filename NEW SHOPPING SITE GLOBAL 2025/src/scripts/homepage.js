// Homepage interactions
document.addEventListener("DOMContentLoaded", () => {
  const heroText = document.querySelector(".hero-text");
  if (heroText) {
    heroText.classList.add("fade-in");
  }

  // Simple carousel for featured products
  const products = document.querySelectorAll(".product-card");
  let index = 0;
  setInterval(() => {
    products.forEach((p, i) => p.style.display = i === index ? "block" : "none");
    index = (index + 1) % products.length;
  }, 4000);
});