// search js
// Search functionality
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("search");
  const resultsDiv = document.getElementById("search-results");

  if (searchInput) {
    searchInput.addEventListener("keyup", () => {
      const query = searchInput.value.toLowerCase();
      const matched = products.filter(p => p.name.toLowerCase().includes(query));

      if (resultsDiv) {
        resultsDiv.innerHTML = matched.map(p =>
          `<p>${p.name} - $${p.price}</p>`
        ).join("");
      }
    });
  }
});