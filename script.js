let currentPage = 1;

function goToPage(pageNumber) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById("page" + pageNumber).classList.add("active");
  currentPage = pageNumber;
}

function showGiftMessage() {
  createFireworks();

  document.getElementById("giftMessage").classList.remove("hidden");
  document.getElementById("next1").classList.remove("hidden");
}

function createFireworks() {
  const colors = ["#ff4f91", "#ffd166", "#a66cff", "#5ee7df", "#ff7b54"];

  for (let i = 0; i < 18; i++) {
    setTimeout(() => {
      const firework = document.createElement("div");
      firework.className = "firework";

      firework.style.left = (15 + Math.random() * 70) + "vw";
      firework.style.top = (10 + Math.random() * 55) + "vh";
      firework.style.color = colors[Math.floor(Math.random() * colors.length)];

      document.getElementById("fireworks").appendChild(firework);

      setTimeout(() => firework.remove(), 1300);
    }, i * 90);
  }
}

function moveNoButton() {
  const noBtn = document.getElementById("noBtn");
  const area = document.getElementById("choiceArea");

  // First click changes it from normal flow to a movable button.
  noBtn.style.position = "fixed";

  const maxX = Math.max(10, window.innerWidth - noBtn.offsetWidth - 20);
  const maxY = Math.max(10, window.innerHeight - noBtn.offsetHeight - 20);

  noBtn.style.left = (10 + Math.random() * (maxX - 10)) + "px";
  noBtn.style.top = (10 + Math.random() * (maxY - 10)) + "px";
}

function yesClicked() {
  document.getElementById("yesBtn").classList.add("hidden");
  document.getElementById("noBtn").classList.add("hidden");
  document.getElementById("finalMessage").classList.remove("hidden");

  createFireworks();
  setTimeout(createFireworks, 600);
}
