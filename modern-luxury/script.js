const openBtn = document.getElementById("openInvitation");
const opening = document.getElementById("opening-screen");
const music = document.getElementById("bgMusic");

openBtn.addEventListener("click", () => {
    opening.style.display = "none";
    music.play().catch(() => {});
});

const targetDate = new Date("June 25, 2026 08:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000*60*60*24)) / (1000*60*60));
    const minutes = Math.floor((distance % (1000*60*60)) / (1000*60));

    document.getElementById("countdown").innerHTML =
        `${days} Hari ${hours} Jam ${minutes} Menit`;
}

setInterval(updateCountdown, 1000);
updateCountdown();