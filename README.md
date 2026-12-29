# Subin Kurian Varghese, portfolio

My portfolio website: selected projects, the technology behind them, and a few small demos that run in the browser. Plain HTML, CSS and JavaScript, with no build step.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Then go to http://localhost:8000.

## Change the content

| To change | Edit |
|---|---|
| Projects and the tech stack | `js/projects.js` |
| Name, introduction, "How I work", contact links | `index.html` |
| Colours, type and layout | `css/styles.css` |
| Demos | `js/demos.js` |
| Project pictures | `images/projects/<project id>.svg` |

Each project has its own address, for example `index.html#ims-gateway`.

### Add a project

1. Add an entry to `projects` in `js/projects.js`.
2. Add a picture named after its `id` to `images/projects/`.

### Add a portrait

1. Save an upright photo as `images/portrait.jpg`.
2. In `index.html`, change `images/portrait.svg` to `images/portrait.jpg` and fill in the `alt` text.

## Demos

The demos are simplified illustrations with made-up data. They are not code from the systems they describe.
