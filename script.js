const yesBtn = document.getElementById("yesButton");
const noBtn = document.getElementById("noButton");
const answerSection = document.getElementById("answerSection");
const confettiContainer = document.getElementById("confettiContainer");

yesBtn.addEventListener("click", () => {
  document.body.classList.add("answered-yes");
  answerSection.hidden = false;
  answerSection.scrollIntoView({ behavior: "smooth", block: "center" });
  yesBtn.disabled = true;
  noBtn.disabled = true;
  spawnHearts(70);
});

noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("focus", moveNoButton);

function moveNoButton() {
  const bounds = noBtn.getBoundingClientRect();
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;

  const newLeft = Math.random() * (viewportWidth - bounds.width - 40) + 20;
  const newTop = Math.random() * (viewportHeight - bounds.height - 40) + 20;

  noBtn.style.position = "fixed";
  noBtn.style.left = `${newLeft}px`;
  noBtn.style.top = `${newTop}px`;
}

function spawnHearts(count) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "confetti-heart";
    heart.textContent = "❤";
    const startLeft = Math.random() * 100; // vw
    const delay = Math.random() * 0.7;
    const size = 14 + Math.random() * 10;

    heart.style.left = `${startLeft}vw`;
    heart.style.fontSize = `${size}px`;
    heart.style.animationDelay = `${delay}s`;

    confettiContainer.appendChild(heart);

    heart.addEventListener("animationend", () => {
      heart.remove();
    });
  }
}