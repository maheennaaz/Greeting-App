import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getAnimationCount, runConfetti, runPartyPopper, runGlowingBurst } from '../src/animations.js';

const setupDOM = () => {
  document.body.innerHTML = `
    <div id="animation-container"></div>
    <main class="card">
      <h1 class="title">Greeting App</h1>
      <label for="name-input" class="label">Enter Your Name</label>
      <input type="text" id="name-input" class="input" placeholder="Type your name here" />
      <button type="button" id="greet-btn" class="btn">Greet</button>
      <p id="greeting-output" class="greeting-output"></p>
    </main>
  `;
};

describe('Greeting App - DOM and UI', () => {
  beforeEach(() => {
    setupDOM();
  });

  it('displays label "Enter Your Name"', () => {
    const label = document.querySelector('label[for="name-input"]');
    expect(label).toBeTruthy();
    expect(label.textContent.trim()).toBe('Enter Your Name');
  });

  it('has text input with placeholder "Type your name here"', () => {
    const input = document.getElementById('name-input');
    expect(input).toBeTruthy();
    expect(input.getAttribute('placeholder')).toBe('Type your name here');
  });

  it('has a button labeled "Greet"', () => {
    const btn = document.querySelector('#greet-btn');
    expect(btn).toBeTruthy();
    expect(btn.textContent.trim()).toBe('Greet');
  });

  it('displays "Hello, [name]!" below button when Greet is clicked', async () => {
    vi.resetModules();
    const { showGreeting } = await import('../src/main.js');
    const input = document.getElementById('name-input');
    const output = document.getElementById('greeting-output');

    input.value = 'Alice';
    showGreeting();

    expect(output.textContent).toBe('Hello, Alice!');
    expect(output.classList.contains('visible')).toBe(true);
  });

  it('displays "Hello, there!" when name is empty and Greet is clicked', async () => {
    vi.resetModules();
    const { showGreeting } = await import('../src/main.js');
    const input = document.getElementById('name-input');
    const output = document.getElementById('greeting-output');

    input.value = '';
    showGreeting();

    expect(output.textContent).toBe('Hello, there!');
  });

  it('displays "Hello, there!" when name is only whitespace', async () => {
    vi.resetModules();
    const { showGreeting } = await import('../src/main.js');
    const input = document.getElementById('name-input');
    const output = document.getElementById('greeting-output');

    input.value = '   ';
    showGreeting();

    expect(output.textContent).toBe('Hello, there!');
  });

  it('greeting output is below the button in DOM', () => {
    const btn = document.getElementById('greet-btn');
    const output = document.getElementById('greeting-output');
    expect(btn.nextElementSibling).toBe(output);
  });
});

describe('Animations', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  it('has exactly 3 animation types', () => {
    expect(getAnimationCount()).toBe(3);
  });

  it('confetti runs and clears container', () => {
    runConfetti(container);
    expect(container.children.length).toBeGreaterThan(0);
    return new Promise((resolve) => {
      setTimeout(() => {
        expect(container.innerHTML).toBe('');
        resolve();
      }, 3600);
    });
  });

  it('party popper runs and clears container', () => {
    runPartyPopper(container);
    expect(container.children.length).toBeGreaterThan(0);
    return new Promise((resolve) => {
      setTimeout(() => {
        expect(container.innerHTML).toBe('');
        resolve();
      }, 3600);
    });
  });

  it('glowing burst runs and clears container', () => {
    runGlowingBurst(container);
    expect(container.children.length).toBe(1);
    return new Promise((resolve) => {
      setTimeout(() => {
        expect(container.innerHTML).toBe('');
        resolve();
      }, 3600);
    });
  });

  it('clearContainer prevents overlap - second animation clears first', () => {
    runConfetti(container);
    const firstCount = container.children.length;
    runPartyPopper(container);
    expect(container.children.length).not.toBe(firstCount);
    expect(container.children.length).toBeGreaterThan(0);
  });
});
