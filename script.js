// MENU INTERATIVO
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("nav ul");
const links = document.querySelectorAll("nav ul li a");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Rolar suave e destaque de seção
links.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
    navLinks.classList.remove("show");
  });
});

// Ativar link ao rolar
window.addEventListener("scroll", () => {
  let fromTop = window.scrollY + 80;
  links.forEach(link => {
    let section = document.querySelector(link.getAttribute("href"));
    if (
      section.offsetTop <= fromTop &&
      section.offsetTop + section.offsetHeight > fromTop
    ) {
      links.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    }
  });
});
