function myFunction() {
  const menu = document.getElementById("burgermenu");
  setMenuOpen(!menu.classList.contains("is-open"));
}

function setMenuOpen(isOpen) {
  const menu = document.getElementById("burgermenu");
  const toggle = document.querySelector(".menu-toggle");

  menu.classList.toggle("is-open", isOpen);
  toggle.setAttribute("aria-expanded", isOpen);
  toggle.setAttribute("aria-label", isOpen ? "Luk menu" : "Åbn menu");
}

document.addEventListener("click", (event) => {
  const menu = document.getElementById("burgermenu");
  const toggle = document.querySelector(".menu-toggle");
  const target = event.target;

  if (
    !menu.classList.contains("is-open") ||
    !(target instanceof Node) ||
    menu.contains(target) ||
    toggle.contains(target)
  ) {
    return;
  }

  setMenuOpen(false);
});