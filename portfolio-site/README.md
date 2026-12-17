# Samiksha Aveg: portfolio

A static, space-themed, star trek inspired portfolio.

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

## Day/night toggle
The moon icon in the nav is the toggle: it shows tonight's moon phase in the dark theme and a sun in the light theme. The choice is saved in the browser.

## Licence
- Code: MIT (see `LICENSE`).
- Written content, résumé details and personal information: © Samiksha Aveg, all rights reserved.

## Third-party material
- **Planet surface**: maps taken from the `three-globe` package (MIT, © Vasco Asturiano, https://github.com/vasturiano/three-globe) and recoloured into a red planet. The day map is NASA Blue Marble imagery; credit: NASA Earth Observatory. Original imagery: https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/ . NASA image use guidelines: https://www.nasa.gov/multimedia/guidelines/index.html
- **Fonts**: Newsreader, IBM Plex Sans and IBM Plex Mono, loaded from Google Fonts (SIL Open Font License 1.1).
- **Star Trek** names and references (USS Enterprise, NCC-1701-D, stardate) are trademarks of their respective owners. The starship is an original vector drawing made as a fan homage; this project is not affiliated with or endorsed by them.
