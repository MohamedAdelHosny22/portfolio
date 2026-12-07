# Mohamed Adel — portfolio site

One page, four full-screen panels: Home, Work, About, Contact.
Move between them with the arrow keys, the wheel, the up/down buttons bottom-right,
the numbered rail on the right, or a swipe on a phone.

## The only file you edit

`content/site.js`

- **Add a project**: copy a block in `projects`, paste it, change the fields.
  The grid re-flows on its own.
- **Remove a project**: delete its block. Nothing else breaks.
- **Change a number**: edit `stats`. It updates everywhere it appears.
- **Change your CV**: replace `assets/cv/Mohamed-Adel-CV.pdf`, keep the filename.
- **Change the hero device screen**: replace `assets/device.png` (see below).

## Project cards

Each card in the Work grid is drawn, not photographed: a hairline schematic of
the app (one per project `id`, kept in `index.html`), the project name, the
one-line description and its stack tags. Nothing is cropped, so a project with
no artwork still looks finished.

Two switches still gate what is public:

- `namePublic: false` shows `alias` instead of the real name.
- `kind: "case-study"` labels the tile as client work.

The `screen` field is kept for later; the grid does not read it today.

## The hero device

`assets/device.png` is the iPhone 17 Pro Max with a screen already composited
into its frame. The screen artwork is `assets/screens/skycast.png`, drawn at the
device's native 1320 x 2868. To change what the phone shows, replace the file
with the same proportions (910 x 1886, screen area 842 x 1828 at x 34, y 29,
corner radius 139) and keep the frame.

## Deploy

Push to `main`. `.github/workflows/deploy.yml` builds and publishes to GitHub
Pages. There is no local build step: the site is plain HTML, CSS and one JS
module.

## Numbers on the site

Two years production, 20 public repos, 40% fewer requests. They live in
`content/site.js` and nowhere else.
