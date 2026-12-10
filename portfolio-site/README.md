# Samiksha Aveg: portfolio

A static, space-themed portfolio. No build step and nothing to install.

## Structure

```
index.html                page markup and all the written content
css/
  base.css                variables, reset, typography
  components.css          buttons
  nav.css                 top navigation, moon icon, theme toggle styles
  sky.css                 fixed night-sky canvas, coordinate readout, hint
  intro.css               opening screen: planet canvas, intro text, skills ticker
  sections.css            about, education, projects, experience, skills, contact, footer
  motion.css              reduced-motion overrides
js/                       plain scripts that share globals, so keep the order used in index.html
  theme-init.js           applies a saved day/night choice before first paint
  textures.js             planet texture maps as data URIs (generated, see below)
  utils.js                helpers and the glow sprite
  ticker.js               fills the skills ticker
  moon.js                 moon-phase icon
  sky.js                  stars, constellations, shooting stars, stardust, horizon, readout
  starship.js             starship flyby drawing
  planet.js               planet renderer, intro fade-in, ticker reveal after the first warp
  page.js                 scroll handling, observers, start-up, day/night toggle
assets/
  favicon.svg
  textures/*.jpg          source maps for the planet
tools/make-textures.py    rebuilds js/textures.js from assets/textures
```

## Run locally
Open `index.html` in a browser. The planet maps are embedded in `js/textures.js`, so it also works when opened straight from disk. A local server works too: `python3 -m http.server`.

## Change the planet maps
Replace the JPEGs in `assets/textures/` (keep the file names and aspect ratios), then run `python3 tools/make-textures.py`.

## Day/night toggle
The button is commented out in `index.html`. Uncomment it to bring the toggle back; the day theme styles are still in the CSS.

## Deploy on GitHub Pages
1. Push everything in this folder to a GitHub repository.
2. Settings, Pages, Build and deployment: Deploy from a branch, `main`, `/ (root)`.
3. The site appears at `https://<username>.github.io/<repository>/`.

## Licence
- Code: MIT (see `LICENSE`).
- Written content, résumé details and personal information: © Samiksha Aveg, all rights reserved.

## Third-party material
- **Planet surface**: maps taken from the `three-globe` package (MIT, © Vasco Asturiano, https://github.com/vasturiano/three-globe) and recoloured into a red planet. The day map is NASA Blue Marble imagery; credit: NASA Earth Observatory. Original imagery: https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/ . NASA image use guidelines: https://www.nasa.gov/multimedia/guidelines/index.html
- **Fonts**: Newsreader, IBM Plex Sans and IBM Plex Mono, loaded from Google Fonts (SIL Open Font License 1.1).
- **Star Trek** names and references (USS Enterprise, NCC-1701-D, stardate) are trademarks of their respective owners. The starship is an original vector drawing made as a fan homage; this project is not affiliated with or endorsed by them.
