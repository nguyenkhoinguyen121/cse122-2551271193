const carousel = document.querySelector("#carousel-diem-den");

if (carousel) {
    const carouselInstance = new bootstrap.Carousel(carousel, {
        interval: 4000,
        pause: "hover",
        wrap: true
    });

    carousel.addEventListener("mouseenter", function () {
        carouselInstance.pause();
    });

    carousel.addEventListener("mouseleave", function () {
        carouselInstance.cycle();
    });
}
