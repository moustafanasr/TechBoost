# TechBoost — dual experience website

A single static site, two full designs, one entrance. No build tooling required.

- `index.html`: shared 3D intro and experience picker. On a new entrance, the brief intro is followed by the two choices. Reduced-motion users skip the animation. Direct links to program pages work without the picker.
- `classic/`: complete original V2 corporate experience, with a full-width video hero and animated circuit geometry.
- `immersive/`: complete original V1 AI/Futuristic experience (not V3), with a full-width video hero and animated circuit geometry.
- `shared/`: entrance styles, design switch, theme, brand assets, shared program data and contact configuration.

The Design button in each header and footer returns to the picker, retaining the current page, query and hash (when a matching page exists). The previous design is marked, not automatically selected. The AI design defaults to dark and Classic to light until an explicit theme preference is saved. Light/Dark is independent of design and persists across both experiences on the same origin. The intro does not replay when changing designs.

## Preview locally

From the folder containing this README: `python -m http.server 8000`, then open `http://localhost:8000/`. Use HTTP rather than opening files directly so that both experiences share browser storage.

## Deploy

Upload the contents of this folder to one GitHub repository. Import the repository into Vercel, choose **Other**, root directory `./`, and leave the build/install commands and output directory at their defaults (no build needed). The root URL is the experience chooser. GitHub Pages also works using the repository root as the source, except the root 404 fallback uses Vercel-style absolute paths.

## Before production

- Edit `shared/config.js` once for both experiences: actual contact email, WhatsApp, and optional HTTPS form endpoint. No secrets belong in this public file.
- Update `shared/programs.js` and the matching static course pages in both directories with the approved training data. Program text is draft content. Replace cropped brand logo files with original artwork when supplied.
- Classic pages are indexable; immersive duplicate pages are marked `noindex, follow` to minimize duplicate search results. The root chooser is indexable. Once a domain is known, review canonical tags, sitemap, and production SEO.
- Existing external photography and optional GSAP CDN resources require network access. The entrance and circuit overlays run locally without external libraries. No backend or actual lead submission is configured by default.

## Homepage video edition — circuit design
Both experiences use the supplied silent H.264 film as a full-bleed hero background, with a local WebP poster fallback. The planet has been removed from both homepages. Decorative circuit paths, signal pulses and an isometric chip are CSS/SVG overlays, not baked into the video. The Classic version uses restrained editorial typography and subject links; the AI version uses bolder typography and brighter motion. The play/pause control manages the film and decorative animation. Reduced-motion and data-saving users start with the still poster; playback pauses offscreen and in hidden tabs. All other pages, links, theme and design selector remain intact.
