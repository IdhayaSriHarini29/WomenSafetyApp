let flashMode = false;

document.getElementById("flashBtn").addEventListener("click", () => {
  flashMode = !flashMode;

  document.body.style.backgroundColor = flashMode ? "#ffffff" : "#000000";
});

document.getElementById("hiddenCameraBtn").addEventListener("click", function () {
  window.location.href = "hidden-camera.html";
});
