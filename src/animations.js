const ANIMATION_DURATION_MS = 3500;
const CONFETTI_COUNT = 80;
const POPPER_STREAMER_COUNT = 40;
const COLORS = ['#7c3aed', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#f43f5e'];

let activeCleanup = null;

function clearContainer(container) {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }
  container.innerHTML = '';
}

function runConfetti(container) {
  clearContainer(container);
  const fragment = document.createDocumentFragment();
  const start = performance.now();

  for (let i = 0; i < CONFETTI_COUNT; i++) {
    const piece = document.createElement('div');
    piece.className = 'particle confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.top = '-20px';
    piece.style.background = COLORS[Math.floor(Math.random() * COLORS.length)];
    piece.style.animationDuration = (2 + Math.random() * 2) + 's';
    piece.style.animationDelay = Math.random() * 0.5 + 's';
    fragment.appendChild(piece);
  }

  container.appendChild(fragment);

  const timeoutId = setTimeout(() => {
    clearContainer(container);
  }, ANIMATION_DURATION_MS);

  activeCleanup = () => clearTimeout(timeoutId);
}

function runPartyPopper(container) {
  clearContainer(container);
  const fragment = document.createDocumentFragment();
  const centerX = 50;
  const centerY = 50;

  for (let i = 0; i < POPPER_STREAMER_COUNT; i++) {
    const angle = (i / POPPER_STREAMER_COUNT) * 360 + Math.random() * 20;
    const length = 60 + Math.random() * 80;
    const streamer = document.createElement('div');
    streamer.className = 'particle popper-streamer';
    streamer.style.width = length + 'px';
    streamer.style.left = centerX + '%';
    streamer.style.top = centerY + '%';
    streamer.style.background = COLORS[Math.floor(Math.random() * COLORS.length)];
    streamer.style.transform = `rotate(${angle}deg)`;
    streamer.style.animationDuration = (2 + Math.random() * 1.5) + 's';
    streamer.style.animationDelay = Math.random() * 0.3 + 's';
    fragment.appendChild(streamer);
  }

  container.appendChild(fragment);

  const timeoutId = setTimeout(() => {
    clearContainer(container);
  }, ANIMATION_DURATION_MS);

  activeCleanup = () => clearTimeout(timeoutId);
}

function runGlowingBurst(container) {
  clearContainer(container);
  const burst = document.createElement('div');
  burst.className = 'particle glow-burst';
  burst.style.background = `radial-gradient(circle, ${COLORS[0]}40 0%, ${COLORS[1]}20 40%, transparent 70%)`;
  burst.style.animationDuration = (ANIMATION_DURATION_MS / 1000) + 's';
  container.appendChild(burst);

  const timeoutId = setTimeout(() => {
    clearContainer(container);
  }, ANIMATION_DURATION_MS);

  activeCleanup = () => clearTimeout(timeoutId);
}

const ANIMATIONS = [
  runConfetti,
  runPartyPopper,
  runGlowingBurst,
];

export function getAnimationCount() {
  return ANIMATIONS.length;
}

export function runRandomAnimation(container) {
  if (!container) container = document.getElementById('animation-container');
  const index = Math.floor(Math.random() * ANIMATIONS.length);
  ANIMATIONS[index](container);
}

export { clearContainer, runConfetti, runPartyPopper, runGlowingBurst };
