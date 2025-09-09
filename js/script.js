const menuToggle = document.getElementById("mobile-menu");
const navlist = document.querySelector(".nav-list");

menuToggle.addEventListener("click", () => {
  navlist.classList.toggle("active");
});
// Hide Mobile Navigation when resizing to desktop
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    navlist.classList.remove("active");
    menuToggle.classList.remove("active");
  }
});
// Navigation background scroll
window.addEventListener("scroll", function () {
  const navbar = document.querySelector("header");
  if (window.scrollY > 0) {
    navbar.classList.add("scroll-bar");
  } else {
    navbar.classList.remove("scroll-bar");
  }
});
