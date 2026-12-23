# Saoud Hussaini • Portfolio

Open **Saoud-Portfolio.html** in Chrome or Edge for a standalone preview. It works offline, including the portrait reveal and all three experiments. External links and sending mail require the appropriate app or service.

## Development

Use Node 22.12 or newer on the 22.x line, or Node 24.

```sh
npm ci
npm run dev
```

- `npm run check` checks TypeScript.
- `npm run build` generates the static site in `dist/`.
- `npm run preview` serves that production build.
- `npm run offline` regenerates the single-file preview after edits.

## Customizing the portfolio

- Change the name, social links, availability or contact address in `src/data/personal.ts`. Update the metadata and the no-JavaScript contact in `index.html` at the same time.
- Replace the matched images in `public/saoud.webp` and `public/saoud-ink.webp`. The first is the original photo. The second is an illustration made for the reveal.
- Edit case studies in `src/data/projects.ts`, project artwork in `public/projects/`, and skills and experience in `src/data/`.
- Adjust the layout and colors in `src/index.css`, `src/sections.css` and `src/playground.css`. Accent presets are in `src/App.tsx`.
- The contact form creates a prefilled email draft. A visitor reviews it and sends from their own email app. The site has no submission server or analytics.

## Interactions

Hover over the portrait to preview the illustration. Click, tap or press Enter to pin it. Toggle again to restore the photo. Click the asterisk to cycle accent colors. The moon switches themes and the equalizer toggles interface sounds. Beat maker has its own playback control.

Each case study and experiment has a shareable hash URL. Examples include `#playground`, `#playground/ink`, `#playground/beats` and `#work/event-horizon-astrophysics-sim`. The visual experiments export PNGs directly in the browser.

## Hosting

Serve the contents of `dist/` on any static host. Relative assets work at the domain root or in a project directory. For GitHub Pages, choose GitHub Actions as the deployment source. The included workflow builds on pushes to main or master and can also run manually. Keep the original project URLs under review. The automation and attendance projects point to the GitHub profile until individual repositories are supplied.

Fonts are bundled locally. Inter and DM Mono license files are included in `public/`. The sound effects use Web Audio. No MP3 tracks are required.

