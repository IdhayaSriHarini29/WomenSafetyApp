let sirenAudio = new Audio("assets/civil-defense-siren.mp3");
sirenAudio.loop = true;

let isPlaying = false;

function toggleSiren() {
  if (!isPlaying) {
    sirenAudio.play();
    isPlaying = true;
    alert("🚨 Siren Activated!");
  } else {
    sirenAudio.pause();
    sirenAudio.currentTime = 0;
    isPlaying = false;
    alert("✅ Siren Stopped");
  }
}
