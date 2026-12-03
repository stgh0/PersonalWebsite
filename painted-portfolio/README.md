# Shivtej Ghorpade - portfolio

Multipage portfolio with Van Gogh backgrounds, translucent panels, self-hosted fonts and project artwork credits.

Live website: https://shivtej-ghorpade.vercel.app

## Development

Use Node.js 22. No application dependencies are required.

```sh
npm run build
npm run check
npm run dev
```

## Vercel

Import this repository with **Root Directory** set to `painted-portfolio`, **Framework Preset** set to Other, **Build Command** `npm run build`, and **Output Directory** `dist`. Production deploys use the main branch.

Set `SITE_URL` to the public production URL if a custom domain is added. Otherwise the build uses Vercel's production domain. Routes use real HTML directories and trailing slashes.

## Content

Edit `scripts/build.mjs`, `assets/competitions.json` and the assets. `npm run check` validates all 13 routes, links and local files. The downloadable resume is the public version.

## Credits

Painting, project-image and logo sources are linked on the website's Artwork Credits page. Typeface and icon licenses are in `assets/licenses/`. Images and brand marks retain their respective ownership and terms.
