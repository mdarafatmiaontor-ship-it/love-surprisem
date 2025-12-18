function yesClicked() {
  document.getElementById("questionBox").style.display = "none";
  const surprise = document.getElementById("surpriseBox");
  surprise.classList.remove("hidden");

  // Play music
  const music = document.getElementById("romanticMusic");
  music.play();
}
