// Loader FadeOut
const loader = document.getElementById("loader");
const openBtn = document.getElementById("openInvitation");
const music = document.getElementById("bgMusic");

openBtn.addEventListener("click", async () => {

    try {
        await music.play();
    } catch(e) {}

    loader.style.opacity = "0";
    loader.style.pointerEvents = "none";

    setTimeout(() => {
        loader.style.display = "none";
    }, 800);

    document.body.style.overflow = "auto";

});

// Countdown Timer Logic
const targetDate = new Date("August 1, 2026 19:30:00").getTime();

setInterval(() => {

    const now = new Date().getTime();
    const difference = targetDate - now;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById("days").innerHTML = String(days).padStart(2,"0");
    document.getElementById("hours").innerHTML = String(hours).padStart(2,"0");
    document.getElementById("minutes").innerHTML = String(minutes).padStart(2,"0");
    document.getElementById("seconds").innerHTML = String(seconds).padStart(2,"0");

},1000);

