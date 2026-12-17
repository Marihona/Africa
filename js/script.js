let currentSlide = 0;

const track = document.getElementById("carouselTrack");

if (track) {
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

    window.moveSlide = moveSlide;
}



const likeButtons = document.querySelectorAll(".like-button");

likeButtons.forEach(button => {

    const activity = button.dataset.activity;

    const emptyHeart = "\u2661";
    const fullHeart = "\u2665";

    let liked = localStorage.getItem("liked-" + activity) === "true";

    if (liked) {
        button.textContent = fullHeart;
        button.classList.add("liked");
    } else {
        button.textContent = emptyHeart;
    }

    button.addEventListener("click", function () {

        liked = !liked;

        if (liked) {
            button.textContent = fullHeart;
            button.classList.add("liked");
            localStorage.setItem("liked-" + activity, "true");
        } else {
            button.textContent = emptyHeart;
            button.classList.remove("liked");
            localStorage.setItem("liked-" + activity, "false");
        }
    });
});