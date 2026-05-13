# Mantis Static Clone

This is a static mirror of the supplied Mantis Works reference build. The runtime now uses the original exported Astro HTML, CSS, JavaScript, images, fonts, 3D models, and reel videos instead of the previous hand-built React approximation.

## Run Locally

```bash
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:5173
```

## Build

```bash
npm run build
npm run preview
```

The build output is copied to `dist`. It includes `.nojekyll` so GitHub Pages serves the `_astro` asset directory correctly, plus both `about.html` and `about/index.html`.

## Deploy

For GitHub Pages, deploy either the repository root or the `dist` folder. The app is static: no Express server, API route, React bundle, or backend runtime is required.

## Structure

- `index.html` - mirrored Mantis homepage
- `about.html` - mirrored About page
- `.nojekyll` - GitHub Pages asset-directory safeguard
- `_astro` - original CSS/JS/font/image/model assets
- `_vercel` - mirrored analytics script referenced by the original HTML
- `real.mp4` and `mob-real.mp4` - original reel videos
- `scripts/build-static.mjs` - static copy build script
