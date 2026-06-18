let interval;
let isRunning = false;
let isPaused = false;
let timeLeft = 0;
let totalTime = 0;

const startBtn = document.getElementById("startBtn");
const timer = document.getElementById("timer");

startBtn.addEventListener("click", startTimer);
timer.addEventListener("click", toggleControls);

function startTimer() {
  const hours =
    parseInt(document.getElementById("hours").value) * 3600;
  const minutes =
    parseInt(document.getElementById("minutes").value) * 60;
  const seconds =
    parseInt(document.getElementById("seconds").value);

  const fontSize =
    document.getElementById("fontSize").value + "px";
  const fontFamily =
    document.getElementById("fontFamily").value;

  timer.style.fontSize = fontSize;
  timer.style.fontFamily = fontFamily;

  timeLeft = totalTime = hours + minutes + seconds;

  updateTimerDisplay();
  updateProgressBar();

  document.getElementById("controls").classList.add("hidden");

  isRunning = true;
  isPaused = false;

  clearInterval(interval);
  interval = setInterval(runTimer, 1000);
}

function runTimer() {
  if (timeLeft > 0) {
    timeLeft--;
    updateTimerDisplay();
    updateProgressBar();
  } else {
    clearInterval(interval);
    isRunning = false;

    document
      .getElementById("controls")
      .classList.remove("hidden");

    alert("Time's up!");
  }
}

function updateTimerDisplay() {
  const hrs = String(Math.floor(timeLeft / 3600)).padStart(2, "0");
  const mins = String(
    Math.floor((timeLeft % 3600) / 60)
  ).padStart(2, "0");
  const secs = String(timeLeft % 60).padStart(2, "0");

  timer.textContent = `${hrs}:${mins}:${secs}`;
}

function updateProgressBar() {
  const progress =
    ((totalTime - timeLeft) / totalTime) * 100 || 0;

  document.getElementById(
    "progressBar"
  ).style.width = `${progress}%`;
}

function toggleControls() {
  const controls = document.getElementById("controls");

  controls.classList.toggle("hidden");

  if (isRunning) {
    clearInterval(interval);
    isRunning = false;
    isPaused = true;
  } else if (isPaused) {
    isRunning = true;
    isPaused = false;
    interval = setInterval(runTimer, 1000);
  }
}