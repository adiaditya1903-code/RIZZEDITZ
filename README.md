# rizzEdits — 3D Video Editor Portfolio

A modern, cinematic 3D portfolio built with React, Vite, Three.js (`@react-three/fiber` & `@react-three/drei`), and Framer Motion.

## Adding a New Video Project

You never need to edit component files to publish a new project:

1. Add your video file to `public/videos/` (e.g., `public/videos/my-edit.mp4`)
2. Add its thumbnail image to `public/thumbnails/` (e.g., `public/thumbnails/my-edit.jpg`)
3. Open `src/data/recentWorks.js` and append a new project object to `recentWorks`:

```js
{
  id: 7,
  title: "My New Cut",
  category: "Cinematic", // Reels | Cinematic | YouTube | Promotional | Motion Graphics
  thumbnail: "/thumbnails/my-edit.jpg",
  video: "/videos/my-edit.mp4",
  duration: "00:45",
  aspect: "landscape", // or "vertical" for 4:5 Reels cards
  client: "Brand Name",
  description: "Short description of the edit."
}
```

## Development

```bash
npm install
npm run dev
npm run build
```
