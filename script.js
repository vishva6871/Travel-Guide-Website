/* =========================
   MOBILE MENU TOGGLE
========================= */
function toggleMenu() {
    document.querySelector("nav ul").classList.toggle("active");
}

/* =========================
   DARK / LIGHT MODE
========================= */
const modeBtn = document.createElement("button");
modeBtn.innerText = "🌙";
modeBtn.style.position = "fixed";
modeBtn.style.bottom = "20px";
modeBtn.style.right = "20px";
modeBtn.style.padding = "10px 14px";
modeBtn.style.borderRadius = "50%";
modeBtn.style.border = "none";
modeBtn.style.fontSize = "20px";
modeBtn.style.cursor = "pointer";
modeBtn.style.zIndex = "1000";
document.body.appendChild(modeBtn);

let darkMode = false;

modeBtn.addEventListener("click", () => {
    darkMode = !darkMode;

    if (darkMode) {
        document.body.style.background = "#1a1a1a";
        document.body.style.color = "white";
        document.querySelectorAll(".card").forEach(c => {
            c.style.background = "#333";
            c.style.color = "white";
        });
        modeBtn.innerText = "☀️";
    } else {
        document.body.style.background = "#f5f7fa";
        document.body.style.color = "#333";
        document.querySelectorAll(".card").forEach(c => {
            c.style.background = "white";
            c.style.color = "#333";
        });
        modeBtn.innerText = "🌙";
    }
});


/* =========================
   FADE-IN SCROLL ANIMATION
========================= */
const fadeElements = document.querySelectorAll(".card, .details, .hero");

window.addEventListener("scroll", () => {
    fadeElements.forEach(el => {
        const elTop = el.getBoundingClientRect().top;
        if (elTop < window.innerHeight - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0px)";
            el.style.transition = "0.8s ease";
        }
    });
});


/* =========================
   BACK TO TOP BUTTON
========================= */
const topBtn = document.createElement("button");
topBtn.innerText = "↑";
topBtn.style.position = "fixed";
topBtn.style.bottom = "80px";
topBtn.style.right = "20px";
topBtn.style.padding = "10px 14px";
topBtn.style.borderRadius = "50%";
topBtn.style.border = "none";
topBtn.style.fontSize = "20px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "1000";
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


/* =========================
   SEARCH FILTER (Places Page)
========================= */
const searchBox = document.createElement("input");
searchBox.placeholder = "Search place…";
searchBox.style.width = "250px";
searchBox.style.padding = "10px";
searchBox.style.margin = "20px auto";
searchBox.style.display = "block";
searchBox.style.borderRadius = "5px";
searchBox.style.border = "1px solid #ddd";

const placesContainer = document.querySelector(".places-container");

if (placesContainer) {
    placesContainer.prepend(searchBox);
}

searchBox?.addEventListener("keyup", () => {
    const term = searchBox.value.toLowerCase();
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        const title = card.querySelector("h3").innerText.toLowerCase();
        card.style.display = title.includes(term) ? "block" : "none";
    });
});


/* =========================
   INITIAL ANIMATION SETUP
========================= */
window.addEventListener("DOMContentLoaded", () => {
    fadeElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
    });
});
