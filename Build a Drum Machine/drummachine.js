const display = document.getElementById("display");

// Map keys to sound names
const soundNames = {
  Q: "Heater 1",
  W: "Heater 2",
  E: "Heater 3",
  A: "Heater 4",
  S: "Clap",
  D: "Open-HH",
  Z: "Kick-n'-Hat",
  X: "Kick",
  C: "Closed-HH"
};

// Play sound function
function playSound(key) {
  const audio = document.getElementById(key);
  if (!audio) return;

  audio.currentTime = 0; // restart sound
  audio.play();

  display.textContent = soundNames[key];
}

// Click event
document.querySelectorAll(".drum-pad").forEach(pad => {
  pad.addEventListener("click", () => {
    const key = pad.textContent.trim();
    playSound(key);
  });
});

// Keyboard event
document.addEventListener("keydown", (e) => {
  const key = e.key.toUpperCase();
  playSound(key);
});