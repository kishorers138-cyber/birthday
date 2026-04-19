// Page navigation
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");

document.getElementById("nextBtn").addEventListener("click", () => {
  page1.classList.remove("active");
  page2.classList.add("active");

  startTyping();
  launchBalloons();
});

document.getElementById("backBtn").addEventListener("click", () => {
  page2.classList.remove("active");
  page1.classList.add("active");
});

// Typing effect
const text = "Wishing you happiness, success & unlimited fun 🚀";
let i = 0;

function startTyping() {
  const typingEl = document.getElementById("typing");
  typingEl.innerHTML = "";
  i = 0;

  function type() {
    if (i < text.length) {
      typingEl.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, 40);
    }
  }
  type();
}

// Balloons animation
const container = document.querySelector(".balloons");

function launchBalloons() {
  for (let i = 0; i < 30; i++) {
    createBalloon();
  }
}

function createBalloon() {
  const balloon = document.createElement("span");
  balloon.innerHTML = "🎈";

  balloon.style.left = Math.random() * 100 + "vw";

  container.appendChild(balloon);

  setTimeout(() => {
    balloon.remove();
  }, 10000);
}