const slides = document.querySelectorAll(".slide");
const dots = document.querySelector(".dots");

let current = 0;
let moving = false;
let timer;

slides[0].style.visibility = "visible";
slides[0].classList.add("ready");

slides.forEach((slide, i) => {
    const dot = document.createElement("button");
    dot.className = "dot";
    dot.setAttribute("aria-label", `Visa bild ${i + 1}`);
    dot.setAttribute("aria-current", i === 0);
    dot.onclick = () => showSlide(i, i > current ? 1 : -1);
    dots.appendChild(dot);
});

async function showSlide(index, direction = 1) {
    if (moving) return;

    index = (index + slides.length) % slides.length;
    if (index === current) return;

    moving = true;

    const old = slides[current];
    const next = slides[index];

    next.style.visibility = "visible";

    const settings = {
        duration: 800,
        easing: "ease-in-out"
    };

    old.animate([
        { transform: "translateX(0%)" },
        { transform: `translateX(${-100 * direction}%)` }
    ], settings);

    await next.animate([
        { transform: `translateX(${100 * direction}%)` },
        { transform: "translateX(0%)" }
    ], settings).finished;

    old.style.visibility = "hidden";
    old.classList.remove("ready");
    next.classList.add("ready");

    dots.children[current].setAttribute("aria-current", false);
    dots.children[index].setAttribute("aria-current", true);

    current = index;
    moving = false;

    clearInterval(timer);
    timer = setInterval(() => showSlide(current + 1), 6000);
}

document.querySelector(".arrowright").onclick =
    () => showSlide(current + 1);

document.querySelector(".arrowleft").onclick =
    () => showSlide(current - 1, -1);

timer = setInterval(() => showSlide(current + 1), 6000);