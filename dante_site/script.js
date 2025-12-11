document.addEventListener("DOMContentLoaded", () => {
    const animated = document.querySelectorAll(".fade-in");
    animated.forEach((el, i) => {
        el.style.animationDelay = (i * 0.3) + "s";
    });
});