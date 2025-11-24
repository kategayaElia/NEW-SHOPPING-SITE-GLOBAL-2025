// navbar js
// Navbar toggle for mobile
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.createElement("button");
  navToggle.textContent = "☰";
  navToggle.classList.add("nav-toggle");

  const navbar = document.querySelector(".navbar");
  if (navbar) {
    navbar.insertBefore(navToggle, navbar.firstChild);

    navToggle.addEventListener("click", () => {
      navbar.classList.toggle("open");
    });
  }
});