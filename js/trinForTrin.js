
const slides = document.querySelectorAll(".guideIndhold > div");
const frem = document.querySelector("#frem");
const tilbage = document.querySelector("#tilbage");
const begynd = document.querySelector(".begyndBtn");
const progressBar = document.querySelector(".progressBar");
const slideNummer = document.querySelector(".slideNummer");

let aktueltSlide = 0;


function visSlide() {

    slides.forEach((slide, index) => {
        slide.style.display = index === aktueltSlide ? "block" : "none";
    });


    let progress = (aktueltSlide / (slides.length - 1)) * 100;
    progressBar.value = progress;


    slideNummer.textContent = 
        "Trin " + aktueltSlide + " af " + (slides.length - 1);
}


frem.addEventListener("click", function() {

    if (aktueltSlide < slides.length - 1) {
        aktueltSlide++;
        visSlide();
    }

});


tilbage.addEventListener("click", function() {

    if (aktueltSlide > 0) {
        aktueltSlide--;
        visSlide();
    }

});

visSlide();
