let btn = document.getElementById("dark-btn");
let sun = document.getElementById("sun");
let moon = document.getElementById("moon");
let body = document.querySelector("body");
let footer = document.getElementById("footer");
let hover = document.querySelectorAll("#hover");

btn.addEventListener("click", () => {
    hover.forEach((item) => {
        item.classList.toggle("hover:bg-gray-700");
    });
    body.classList.toggle("bg-black");
    body.classList.toggle("text-white");
    footer.classList.toggle("bg-gray-800");
    footer.classList.toggle("text-white");
    sun.classList.toggle("hidden");
    moon.classList.toggle("hidden");
});

