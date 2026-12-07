# Portfolio site

One page, one content file, no build step. Everything you see on the site is read from
`content/site.js`.

## Change your CV

Replace `assets/cv/Mohamed-Adel-CV.pdf` with the new PDF, keeping the same filename.
Every link to the CV on the site updates on its own.

## Add a project

1. On github.com, open `content/site.js`, copy one block from the `projects` list and paste it above the last one.
2. Change the name, the one-line description, the stack words and the links, and upload the phone screenshot into `assets/screens/` (write its filename in `screen`).
3. Click **Commit changes**. The site rebuilds and goes live in about a minute.

## Remove a project

Delete its block in `content/site.js`. The list re-flows on its own.

## Permission flag

Every project has `media`:

- `cleared` shows the screenshot.
- `review` shows a placeholder instead, for work you are allowed to do but not yet allowed to show.
- `mock` is for an invented screen.

Change it to `cleared` only when you have permission to publish that work and that name.

## How it deploys

`.github/workflows/deploy.yml` publishes the site to GitHub Pages on every push to `main`.
Turn it on once: repository Settings → Pages → Source: GitHub Actions.

## Files

```
index.html            page skeleton, no content in it
assets/css/site.css   all styling
assets/js/app.js      draws the page from the content file
content/site.js       YOUR CONTENT: details, numbers, projects
assets/screens/       phone screenshots
assets/cv/            your CV as one PDF
```
