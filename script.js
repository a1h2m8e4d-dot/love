const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const message = document.getElementById("message");

// زرار بكرهه يهرب
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

// زرار أكيد بحبه
yesBtn.addEventListener("click", () => {
  message.textContent = "وانا كمان بحبك يا عيوني ❤️🥰";

  for (let i = 0; i < 25; i++) {
    createHeart();
  }
});

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.top = window.innerHeight + "px";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 4000);
}
