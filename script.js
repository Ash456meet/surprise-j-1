// Confetti Animation
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];
for (let i = 0; i < 200; i++) {
  confetti.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 6 + 2,
    d: Math.random() * 0.05 + 0.02,
    color: `hsl(${Math.random() * 360}, 100%, 50%)`
  });
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confetti.forEach(c => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2, false);
    ctx.fillStyle = c.color;
    ctx.fill();
  });
  updateConfetti();
}

function updateConfetti() {
  confetti.forEach(c => {
    c.y += c.d * 10;
    if (c.y > canvas.height) {
      c.y = 0;
      c.x = Math.random() * canvas.width;
    }
  });
}

setInterval(drawConfetti, 20);

// Surprise Logic
const revealBtn = document.getElementById('reveal-btn');
const surprise = document.querySelector('.surprise');
const music = document.getElementById('bg-music');

revealBtn.addEventListener('click', () => {
  surprise.classList.remove('hidden');
  music.play();
  revealBtn.style.display = 'none';
});

// Gift & Card Logic
const gift = document.getElementById('gift');
const card = document.getElementById('card');
const cardInner = document.querySelector('.card-inner');

gift.addEventListener('click', () => {
  // Animate the gift opening
  gift.classList.add('opened');

  // Show the greeting card after a short delay
  card.classList.remove('hidden');
  setTimeout(() => card.classList.add('show'), 500);
});

// Flip the card when clicked
card.addEventListener('click', () => {
  cardInner.classList.toggle('flipped');
});
