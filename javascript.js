function playSound(letter) {
  const audio = document.getElementById(letter);
  const parentButton = audio.parentElement;
  const display = document.getElementById("display");

  audio.currentTime = 0; // restart sound
  audio.play();
  display.innerText = parentButton.id; // show sound name
}

// Click event for pads
document.querySelectorAll(".drum-pad").forEach(button => {
  button.addEventListener("click", () => {
    playSound(button.innerText);
  });
});

// Key press event
document.addEventListener("keydown", (event) => {
  const key = event.key.toUpperCase();
  if (document.getElementById(key)) {
    playSound(key);
  }
});
