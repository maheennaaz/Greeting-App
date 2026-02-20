import { runRandomAnimation } from './animations.js';

const nameInput = document.getElementById('name-input');
const greetBtn = document.getElementById('greet-btn');
const greetingOutput = document.getElementById('greeting-output');
const animationContainer = document.getElementById('animation-container');

function showGreeting() {
  const name = (nameInput.value || '').trim();
  const displayName = name || 'there';
  greetingOutput.textContent = `Hello, ${displayName}!`;
  greetingOutput.classList.add('visible');
  runRandomAnimation(animationContainer);
}

greetBtn.addEventListener('click', showGreeting);

nameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    showGreeting();
  }
});

export { showGreeting };
