function enterSite() {
  document.getElementById("start").classList.add("hidden");
  document.getElementById("main").classList.remove("hidden");
}

function okClicked() {
  document.getElementById("response").innerHTML =
    "🌸 Thank you for giving me a moment.<br>I’ll try to be better next time.";
}

function moveButton() {
  const btn = document.getElementById("angryBtn");
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  btn.style.transform = `translate(${x}px, ${y}px)`;
}
