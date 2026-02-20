# Greeting App

A modern greeting web application with a centered UI and three random background animations (confetti, party popper, glowing burst).

## Features

- **Label:** "Enter Your Name"
- **Text input:** Placeholder "Type your name here"
- **Greet button:** On click, shows "Hello, [name]!" below the button (or "Hello, there!" if empty)
- **Animations:** Each click triggers one random effect: confetti, party popper, or glowing burst. Animations clear before the next one runs.

## Commands

### Install dependencies (first time)
```bash
npm install
```

### Run development server (live reload)
```bash
npm run dev
```
Then open **http://localhost:5173** in your browser.

### Build for production
```bash
npm run build
```
Output is in the `dist` folder.

### Preview production build locally
```bash
npm run preview
```
Then open the URL shown (e.g. http://localhost:4173).

### Run tests
```bash
npm run test
```

## Project structure

```
Greeting App/
├── index.html          # Entry HTML
├── package.json
├── vite.config.js
├── README.md
├── src/
│   ├── main.js        # Greeting logic and button handler
│   ├── animations.js  # Confetti, party popper, glowing burst
│   └── style.css      # Layout and styles
└── tests/
    └── greeting.test.js  # Vitest tests
```
