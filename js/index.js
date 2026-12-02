function myFunction() {
  const menu = document.getElementById("burgermenu");
  const toggle = document.querySelector(".menu-toggle");
  const isOpen = menu.classList.toggle("is-open");

  toggle.setAttribute("aria-expanded", isOpen);
  toggle.setAttribute("aria-label", isOpen ? "Luk menu" : "Åbn menu");
}