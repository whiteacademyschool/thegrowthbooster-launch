const launchAt = 1783391530485;
const totalDuration = 19 * 60 * 60 * 1000;

const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const progressFill = document.getElementById("progressFill");
const progressPercent = document.getElementById("progressPercent");
const badge = document.querySelector(".badge");
const subtext = document.querySelector(".subtext");

function pad(value) {
  return String(value).padStart(2, "0");
}

function updateCountdown() {
  const now = Date.now();
  const distance = Math.max(launchAt - now, 0);

  const hours = Math.floor(distance / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);

  const rawCompleted = Math.min(Math.max(((totalDuration - distance) / totalDuration) * 100, 0), 100);
  const completed = distance <= 0 ? 100 : Math.max(78, rawCompleted);

  progressFill.style.width = completed + "%";
  progressPercent.textContent = Math.round(completed) + "%";

  if (distance <= 0) {
    badge.innerHTML = "<span></span> Launching now";
    subtext.textContent = "The new TheGrowthBooster website is ready to go live.";
  }
}

updateCountdown();
setInterval(updateCountdown, 1000);
