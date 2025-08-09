const toggleButton = document.getElementById("toggleMusicBtn");
const music = document.getElementById("backgroundMusic");
let isPlaying = false;

music.volume = 0.02;

toggleButton.addEventListener("click", () => {
  if (isPlaying) {
    music.pause();
    toggleButton.textContent = "Tocar Música 🎶";
  } else {
    music.play();
    toggleButton.textContent = "Pausar Música 🔇";
  }
  isPlaying = !isPlaying;
});
