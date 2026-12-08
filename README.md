# TechBoost — dual experience website

A single static site, two full designs, one entrance. No build tooling required.

- `index.html`: shared 3D intro and experience picker. On a new entrance, the brief intro is followed by the two choices. Reduced-motion users skip the animation. Direct links to program pages work without the picker.
- `classic/`: complete original V2 corporate experience, with a new rotating 3D planet.
- `immersive/`: complete original V1 AI/Futuristic experience (not V3), with a new rotating 3D planet.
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
- Existing external photography and optional GSAP CDN resources require network access. The 3D engine and entrance run locally without external libraries. No backend or actual lead submission is configured by default.
