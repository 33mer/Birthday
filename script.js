const app = document.getElementById('app');
const introCard = document.getElementById('introCard');
const windowTitle = document.getElementById('windowTitle');
const introTitle = document.getElementById('introTitle');
const introSub = document.getElementById('introSub');
const introButtons = document.getElementById('introButtons');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const loadingBox = document.getElementById('loadingBox');
const partyScene = document.getElementById('partyScene');
const partyBtn = document.getElementById('partyBtn');
const cakeScene = document.getElementById('cakeScene');
const wishScene = document.getElementById('wishScene');
const cardsScene = document.getElementById('cardsScene');
const cake = document.getElementById('cake');
const cakePanelTitle = document.getElementById('cakePanelTitle');
const cakeHint = document.getElementById('cakeHint');
const madeWishBtn = document.getElementById('madeWishBtn');
const letterModal = document.getElementById('letterModal');
const restartBtn = document.getElementById('restartBtn');
const closeLetter = document.getElementById('closeLetter');
const balloonsLayer = document.getElementById('balloons');
const sparklesLayer = document.getElementById('sparkles');
const confettiLayer = document.getElementById('confetti');
const wishStatus = document.getElementById('wishStatus');
const wishProgress = document.getElementById('wishProgress');
const bgMusic = document.getElementById('bgMusic');
const finalMessageBtn = document.getElementById('finalMessageBtn');

let introStep = 1;
let partyStep = 0;
let cakeStarted = false;
const discovered = new Set();

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function playBirthdaySong() {
  if (!bgMusic) return;

  bgMusic.volume = 0.55;

  bgMusic.play().catch(() => {
    console.log('Music file is missing or the browser blocked autoplay.');
  });
}

function hide(el) {
  if (!el) return;
  el.classList.add('hidden');
}

function show(el) {
  if (!el) return;
  el.classList.remove('hidden');
  el.classList.add('show');
}

function setStageMode(mode) {
  app.classList.remove('red-stage', 'dark-stage', 'party-lit', 'intro-mode');
  if (mode) app.classList.add(mode);
}

async function cardTransition(callback) {
  introCard.classList.add('fade-out');
  await wait(600);

  callback?.();

  introCard.classList.remove('fade-out');
  introCard.classList.add('show');
}

function setIntroContent({
  title,
  sub = '',
  winTitle = 'birthday-star.intro',
  buttons = true,
  dark = false
}) {
  windowTitle.textContent = winTitle;
  introTitle.textContent = title;
  introSub.textContent = sub;

  introSub.classList.toggle('hidden-text', !sub);
  introSub.style.display = sub ? 'block' : 'none';

  introButtons.style.display = buttons ? 'flex' : 'none';

  setStageMode(dark ? 'dark-stage' : 'red-stage');
}

function showLoading(text = 'Setting everything up...', dark = false) {
  hide(introCard);

  setStageMode(dark ? 'dark-stage' : 'red-stage');

  loadingBox.innerHTML = `
    <div class="loading-track"><span></span></div>
    <p id="loadingText">${text}</p>
  `;

  show(loadingBox);
}

function hideLoading() {
  hide(loadingBox);
}

async function startIntroSequence() {
  hide(finalMessageBtn);

  await wait(2500);

  await cardTransition(() =>
    setIntroContent({
      title: 'I made a little surprise just for you.',
      dark: true,
      buttons: false
    })
  );

  await wait(3000);

  await cardTransition(() =>
    setIntroContent({
      title: 'Ready to open it?',
      dark: false,
      buttons: true
    })
  );
}

noBtn.addEventListener('mouseenter', () => {
  const x = (Math.random() * 110 - 55).toFixed(0);
  const y = (Math.random() * 70 - 35).toFixed(0);

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

noBtn.addEventListener('click', () => {
  noBtn.textContent = 'Try Yes 😭';
  noBtn.style.transform = 'translate(38px, -18px)';
});

yesBtn.addEventListener('click', async () => {
  playBirthdaySong();

  introStep++;

  await cardTransition(() =>
    setIntroContent({
      title: 'Have a look at it ↝',
      sub: 'Setting everything up...',
      winTitle: 'birthday-star.next',
      buttons: false
    })
  );

  await wait(1500);

  showLoading('Turn on the lights', true);

  await wait(1300);

  hideLoading();
  showTurnLights();
});

function showTurnLights() {
  setStageMode('dark-stage');

  const btn = document.createElement('button');
  btn.className = 'soft-btn turn-btn show';
  btn.textContent = 'Turn on the lights';
  btn.style.position = 'absolute';
  btn.style.zIndex = '7';
  btn.style.minWidth = '260px';

  btn.addEventListener('click', () => {
    btn.remove();

    app.classList.add('flash');

    setTimeout(() => {
      app.classList.remove('flash');
    }, 800);

    setStageMode('party-lit');
    show(partyScene);
  });

  app.appendChild(btn);
}

partyBtn.addEventListener('click', () => {
  if (partyStep === 0) {
    releaseBalloons();
    partyBtn.textContent = 'Cut the cake';
    partyStep = 1;
  } else {
    hide(partyScene);
    show(cakeScene);
  }
});

function releaseBalloons() {
  for (let i = 0; i < 26; i++) {
    setTimeout(() => {
      const b = document.createElement('span');

      b.className = 'balloon';
      b.style.left = `${Math.random() * 90 + 3}%`;
      b.style.setProperty('--h', Math.floor(Math.random() * 360));
      b.style.setProperty('--x', `${Math.random() * 140 - 70}px`);
      b.style.setProperty('--dur', `${Math.random() * 2 + 4}s`);

      balloonsLayer.appendChild(b);

      setTimeout(() => {
        b.remove();
      }, 6500);
    }, i * 130);
  }
}

function cutCake() {
  if (cakeStarted) return;

  cakeStarted = true;

  cake.classList.add('cut');
  cakePanelTitle.textContent = 'Cake Cut!';
  cakeHint.textContent = 'Now make your birthday wish';

  makeConfetti(28);

  setTimeout(() => {
    hide(cakeScene);
    show(wishScene);
  }, 1800);
}

let dragging = false;

cake.addEventListener('pointerdown', (e) => {
  dragging = true;
  cake.setPointerCapture?.(e.pointerId);
});

cake.addEventListener('pointermove', (e) => {
  if (!dragging) return;

  const rect = cake.getBoundingClientRect();
  const x = e.clientX - rect.left;

  if (x > rect.width * 0.52) {
    cutCake();
  }
});

cake.addEventListener('pointerup', () => {
  dragging = false;
});

cake.addEventListener('click', cutCake);

madeWishBtn.addEventListener('click', () => {
  makeConfetti(60);
  hide(wishScene);
  show(cardsScene);

  hide(finalMessageBtn);
  wishStatus.textContent = 'Start flipping the wishes';
  wishProgress.style.width = '0%';
});

document.querySelectorAll('.wish-card').forEach((card) => {
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');

    if (card.classList.contains('flipped')) {
      discovered.add(card.dataset.card);
    } else {
      discovered.delete(card.dataset.card);
    }

    updateWishes();
  });
});

function updateWishes() {
  const count = discovered.size;

  wishProgress.style.width = `${(count / 3) * 100}%`;

  if (count === 0) {
    wishStatus.textContent = 'Start flipping the wishes';
    hide(finalMessageBtn);
    return;
  }

  if (count < 3) {
    wishStatus.textContent = `${count}/3 wishes discovered`;
    hide(finalMessageBtn);
    return;
  }

  wishStatus.textContent = 'All wishes discovered! Now open your final message ❤️';
  show(finalMessageBtn);
  makeConfetti(70);
}

if (finalMessageBtn) {
  finalMessageBtn.addEventListener('click', () => {
    makeConfetti(90);

    setTimeout(() => {
      show(letterModal);
    }, 500);
  });
}

function makeConfetti(amount = 30) {
  for (let i = 0; i < amount; i++) {
    const c = document.createElement('span');

    c.className = 'confetti-piece';
    c.style.left = `${Math.random() * 100}%`;
    c.style.setProperty('--h', Math.floor(Math.random() * 360));
    c.style.animationDelay = `${Math.random() * 0.6}s`;
    c.style.transform = `rotate(${Math.random() * 180}deg)`;

    confettiLayer.appendChild(c);

    setTimeout(() => {
      c.remove();
    }, 3600);
  }
}

function createSparkles() {
  for (let i = 0; i < 16; i++) {
    const s = document.createElement('span');

    s.className = 'sparkle';
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 92 + 5}%`;
    s.style.animationDelay = `${Math.random() * 6}s`;
    s.style.animationDuration = `${Math.random() * 4 + 5}s`;

    sparklesLayer.appendChild(s);
  }
}

closeLetter.addEventListener('click', () => {
  hide(letterModal);
});

restartBtn.addEventListener('click', () => {
  window.location.reload();
});

createSparkles();
startIntroSequence();