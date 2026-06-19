const openBtn = document.getElementById("openBtn");
const opening = document.getElementById("opening-screen");
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");
const countdownEl = document.getElementById("countdown");

let playing = false;

openBtn.onclick = () => {
    opening.style.display = "none";
    music.play().catch(() => {});
    playing = true;
    musicBtn.setAttribute("aria-pressed", "true");
};

musicBtn.onclick = () => {
    if (playing) {
        music.pause();
        musicBtn.setAttribute("aria-pressed", "false");
    } else {
        music.play().catch(() => {});
        musicBtn.setAttribute("aria-pressed", "true");
    }
    playing = !playing;
};

const date = new Date("2026-06-25 08:00:00").getTime();

function updateHeroImage() {
    const isMobile = window.innerWidth <= 768;
    const heroImage = isMobile
        ? "assets/hero_phone.png"
        : "assets/hero_desktop.png";

    document.querySelector(".hero").style.backgroundImage =
        `url('${heroImage}')`;

    document.getElementById("opening-screen").style.backgroundImage =
        `url('${heroImage}')`;
}

updateHeroImage();
window.addEventListener("resize", updateHeroImage);

function updateCountdown() {
    const now = new Date().getTime();
    const diff = Math.max(date - now, 0);

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    const parts = [
        { value: d, label: "Hari" },
        { value: h, label: "Jam" },
        { value: m, label: "Menit" },
        { value: s, label: "Detik" }
    ];

    countdownEl.innerHTML = parts.map(part => `
        <div class="count-card">
            <div class="count-number">${String(part.value).padStart(2, "0")}</div>
            <div class="count-label">${part.label}</div>
        </div>
    `).join("");
}

setInterval(updateCountdown, 1000);
updateCountdown();

function copyText(id){
    const text = document.getElementById(id).innerText;
    navigator.clipboard.writeText(text);
    alert("Nomor rekening berhasil disalin");
}

const params = new URLSearchParams(window.location.search);
const to = params.get("to");
if(to){
    document.getElementById("guestName").innerText = decodeURIComponent(to);
}

const revealTargets = document.querySelectorAll(
    ".section, .person, .event, .bank-card, .location-card, .closing, .hero-content"
);

revealTargets.forEach((el) => el.classList.add("reveal"));

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15,
    rootMargin: "0px 0px -40px 0px"
});

revealTargets.forEach((el) => observer.observe(el));
