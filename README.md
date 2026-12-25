# Sreya & Souvik — A Wedding Story

A mobile-first single-page Bengali wedding story built with semantic HTML, CSS, and vanilla JavaScript. GSAP and ScrollTrigger are loaded from CDN; Google Fonts are used for the editorial typography.

## Run locally

Open `index.html` in a browser, or open this folder in VS Code and use a local static server such as the Live Server extension. A local server is recommended for consistent media loading. An internet connection is needed for the hosted fonts and GSAP animation library; the page remains usable if GSAP is unavailable.

## Add your wedding media

Media locations and all event details are configured in `script.js` inside `weddingConfig`.

- Registry photos: add exactly six images named `registry-1.jpg` through `registry-6.jpg` to `assets/images/registry/`.
- Ring ceremony photos: add exactly six images named `ring-1.jpg` through `ring-6.jpg` to `assets/images/ring/`.
- Ring ceremony film: add the portrait 9:16 MP4 at `assets/videos/ring-ceremony.mp4`.
- Optional background music: add `wedding-theme.mp3` to `assets/music/`. Music is never started unless a visitor presses the music button.

To change filenames or file formats, update the corresponding path in `weddingConfig.media` in `script.js`. Missing photos display designed placeholders; a missing video falls back to a video placeholder; missing optional music stays hidden.

## Project files

- `index.html` — accessible page shell, hero, navigation, modal shells, and footer.
- `style.css` — mobile-first themes, responsive layouts, and reduced-motion styles.
- `script.js` — central content/media configuration, rendering, animations, galleries, video, navigation, and controls.
- `assets/` — folders prepared for user-supplied media and decorative assets.
