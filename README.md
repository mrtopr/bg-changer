# Background Changer

> Tiny React + Tailwind tool that changes the page background color.

Minimal React + Vite app (`bg-changer`): `src/App.jsx` keeps a single `bgclr` state (default `"grey"`) applied as the page background, with a centered "Bg Color Changer" heading and color controls. Styling uses Tailwind CSS v4 through the `@tailwindcss/vite` plugin. Useful as a small playground for React state updates and Tailwind classes.

## Features

- State-driven background color switching in `src/App.jsx`
- Tailwind CSS v4 utility styling via `@tailwindcss/vite`
- Vite HMR dev server and production build
- ESLint flat config

## Tech Stack

- React
- Vite
- Tailwind CSS v4 (@tailwindcss/vite)
- JavaScript
- ESLint

## Project Structure

```text
public/
  vite.svg
src/
  assets/
  App.css
  App.jsx
  index.css
  main.jsx
.gitignore
README.md
README.old.md
eslint.config.js
index.html
package.json
vite.config.js
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Run

```bash
npm run dev      # Vite dev server
npm run build    # production build to dist/
npm run preview  # preview the build
npm run lint
```

## Usage

- Edit the color options/controls in `src/App.jsx` and related styles in `src/App.css` / `src/index.css`.

## Notes

- Small learning/demo project; the original README was the default Vite React template (preserved as `README.old.md`).

## Links

- **Repository:** [https://github.com/mrtopr/bg-changer](https://github.com/mrtopr/bg-changer.git)
- **Category:** Tools & Scripts
