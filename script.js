
// function showSurprise() {
//     alert("Surpriseeee! ❤️ You are very special! 🥹");
// }

function openLetter() {
    document.getElementById("letterText")
        .classList.toggle("hidden");
}

// Floating hearts
const hearts = document.getElementById("hearts");

setInterval(() => {
    const heart = document.createElement("span");

    heart.innerHTML = "❤️";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = "20px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "10";
    heart.style.transition = "transform 5s linear, opacity 5s";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.style.transform = "translateY(-110vh)";
        heart.style.opacity = "0";
    }, 100);

    setTimeout(() => heart.remove(), 5200);

}, 700);

// YES BUTTON
function enterWebsite() {
    document.getElementById("welcomePage").style.display = "none";
    document.getElementById("mainPage").style.display = "block";
}

// NO BUTTON RUN AWAY
const noBtn = document.getElementById("noBtn");

function moveNoButton() {
    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    noBtn.style.position = "fixed";
    noBtn.style.left = Math.max(10, Math.random() * maxX) + "px";
    noBtn.style.top = Math.max(10, Math.random() * maxY) + "px";
}

noBtn.addEventListener("pointerenter", moveNoButton);

noBtn.addEventListener("touchstart", function(e) {
    e.preventDefault();
    moveNoButton();
});

noBtn.addEventListener("click", moveNoButton);
