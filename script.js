const HER_NAME = "Geetika";
herName.innerText = HER_NAME;

const music = document.getElementById("music");
document.body.onclick = () => music.play();

const btn = document.getElementById("surpriseBtn");
const timer = document.getElementById("timer");

// SET NEW YEAR TIME (IST safe)
const newYear = new Date("2026-01-01T00:00:00+05:30").getTime();

setInterval(() => {
  const now = Date.now();
  const diff = newYear - now;

  if(diff <= 0){
    timer.innerHTML = "🎉 Happy New Year ❤️";
    btn.disabled = false;
    btn.onclick = () => location.href="/surprise";
    return;
  }

  const d = Math.floor(diff/86400000);
  const h = Math.floor(diff/3600000)%24;
  const m = Math.floor(diff/60000)%60;
  const s = Math.floor(diff/1000)%60;

  timer.innerHTML = `${d}d ${h}h ${m}m ${s}s`;
},1000);