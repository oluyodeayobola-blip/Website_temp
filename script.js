
// ================= JS =================
document.querySelector('.light').addEventListener('click', () => {
  alert('Thanks for reaching out! Contact form coming soon.');
});


// =========================
// MOBILE MENU TOGGLE
// =========================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});