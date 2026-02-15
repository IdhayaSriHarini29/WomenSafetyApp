let audio;

function scheduleFakeCall() {
  const delay = parseInt(document.getElementById("delay").value);
  alert(`Fake call will appear in ${delay} seconds.`);
  
  setTimeout(() => {
    document.getElementById("fake-call").classList.remove("hidden");
  }, delay * 1000);
}

function answerCall() {
  document.getElementById("fake-call").innerHTML = `<h3>📞 Talking to Modi...</h3><p>“Namaste, mai Narendra Modi bol rha hu🫂”</p>`;

  audio = new Audio("assets/Modi.mp3");
  audio.play();
}
