const form = document.getElementById("orderForm");
form.addEventListener("submit", function(e) {
  e.preventDefault();
  alert(" Votre commande a été envoyée !");
  form.reset();
});
const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav-links");

burger.addEventListener("click", () => {
  nav.classList.toggle("nav-active");
});