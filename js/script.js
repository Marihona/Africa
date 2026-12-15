
let currentSlide = 0;

const track = document.getElementById("carouselTrack");
const images = track.querySelectorAll("img");

const totalSlides = images.length;

function showSlide() {

    track.style.transform = `translateX(-${currentSlide * 100}%)`;
}


function moveSlide(direction) {

    currentSlide += direction;

    if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }

    if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    }

    showSlide();

    // resett autotimer etter manuell navigasjon
    restartAutoSlide();
}


let autoSlide;

function startAutoSlide() {

    autoSlide = setInterval(function () {

        currentSlide++;

        if (currentSlide >= totalSlides) {
            currentSlide = 0;
        }

        showSlide();

    }, 5000);

}


function restartAutoSlide() {

    clearInterval(autoSlide);

    startAutoSlide();

}

startAutoSlide();
