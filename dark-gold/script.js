const openBtn = document.getElementById("openBtn");
const opening = document.getElementById("opening-screen");
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

openBtn.onclick = () => {
    opening.style.display = "none";
    music.play();
    playing = true;
};

musicBtn.onclick = () => {
    if (playing) {
        music.pause();
    } else {
        music.play();
    }
    playing = !playing;
};

const date = new Date("2026-06-25 08:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const diff = date - now;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
    const m = Math.floor((diff % (1000*60*60)) / (1000*60));
    const s = Math.floor((diff % (1000*60)) / 1000);

    document.getElementById("countdown").innerHTML =
        `<div>${d}<br>Hari</div>
         <div>${h}<br>Jam</div>
         <div>${m}<br>Menit</div>
         <div>${s}<br>Detik</div>`;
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