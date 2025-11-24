// Menu page interactions
document.addEventListener("DOMContentLoaded", () => {
  const categories = document.querySelectorAll(".category");
  categories.forEach(cat => {
    cat.addEventListener("click", () => {
      alert(`Viewing ${cat.querySelector("h3").textContent} collection`);
    });
  });
});