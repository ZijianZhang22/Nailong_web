node -v# Nailongverse

A cool React starter website for a Nailong-style image gallery. It includes category filtering, animated cards, modal preview, responsive design, and a simple 3D rotating image wall.

The images in `public/images/placeholders/` are placeholder SVGs. Replace them with your own generated or collected images later.

## Tech Stack

- Vite
- React
- Framer Motion
- Three.js
- React Three Fiber
- Drei

## Quick Start

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite, usually:

```bash
http://localhost:5173
```

## Replace Images

Put your images in:

```text
public/images/placeholders/
```

Then edit:

```text
src/data/images.js
```

Example:

```js
{
  id: 11,
  src: '/images/placeholders/my-nailong.png',
  category: 'Cute',
  title: 'My Nailong Image'
}
```

## Project Structure

```text
nailongverse/
  public/images/placeholders/
  src/components/
    Hero.jsx
    CategoryTabs.jsx
    ImageGallery.jsx
    ImageCard.jsx
    ImageModal.jsx
    ThreeDGallery.jsx
  src/data/images.js
  src/App.jsx
  src/main.jsx
  src/styles.css
```

## Features

- Full-screen hero section with a simple 3D mascot
- Category tabs: Cute, Funny, Cyber, Dream, Meme
- Animated image cards
- Click-to-preview modal
- 3D rotating image wall
- Responsive layout
