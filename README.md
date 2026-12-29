# Subin Kurian Varghese, portfolio

My portfolio website: selected projects, the technology behind them, and a few small demos that run in the browser. Built with Next.js and React, and exported as a static site.

## Run it

Needs Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site locally and reloads as you edit |
| `npm run build` | Writes the finished static site to `out/` |
| `npm run preview` | Serves `out/` locally |
| `npm test` | Tests the SWIFT reply parser |

## Change the content

| To change | Edit |
|---|---|
| Projects and the tech stack | `data/projects.js` |
| Name and introduction | `components/Hero.jsx` |
| "How I work" | `components/Method.jsx` |
| Contact links | `components/Footer.jsx` |
| Colours, type and layout | `app/globals.css` |
| Demos | `components/demos/` |
| Project pictures | `public/images/projects/<project id>.svg` |

### Add a project

1. Add an entry to `projects` in `data/projects.js`.
2. Add a picture named after its `id` to `public/images/projects/`.

Its page appears at `/projects/<id>`.

### Add a portrait

1. Save an upright photo as `public/images/portrait.jpg`.
2. In `components/Hero.jsx`, change `portrait.svg` to `portrait.jpg` and fill in the `alt` text.

## Hosting

Any static host can serve `out/`. GitHub Pages does not build Next.js by itself, so set up a build and deploy workflow before merging this branch into the branch that Pages publishes.

## Demos

The demos are simplified illustrations with made-up data. They are not code from the systems they describe.
