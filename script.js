// Slider simple para testimonios
let index = 0;
const slider = document.querySelector(".testimonio-slider");
const testimonios = document.querySelectorAll(".testimonio");

setInterval(() => {
    index = (index + 1) % testimonios.length;
    slider.style.transform = `translateX(-${index * 100}%)`;
}, 3500);
