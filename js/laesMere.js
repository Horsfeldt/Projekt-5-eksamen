function skiftLaesMere() {
  const svar = document.getElementById("svar6");
  const tekst = document.querySelector(".laesMere strong");
  const pil = document.querySelector(".laesMere img");

  if (svar.style.display === "block") {
    tekst.textContent = "Læs mindre";
    pil.style.transform = "rotate(180deg)";
  } else {
    tekst.textContent = "Tryk for at læse mere om SelfBack";
    pil.style.transform = "rotate(0deg)";
  }
}
