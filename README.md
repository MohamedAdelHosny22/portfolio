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

## Publishing a project's screenshots

Each project has two switches:

- `namePublic: false` shows `alias` instead of the real name.
- `media: "review"` hides the screenshot and shows a "screens on review" tile.
- `media: "cleared"` shows the screenshot named in `screen`.

Nothing else in the site can leak a name or a screenshot that is not cleared.

## The hero device

`assets/device.png` is the iPhone 17 Pro Max with a screen already composited
into its frame. To change what it shows, replace the file with the same
proportions (910 x 1886, screen area 842 x 1828 at x 34, y 29, corner radius 139).
Keep the frame and put the new screenshot in the screen rectangle.

## Deploy

Push to `main`. `.github/workflows/deploy.yml` builds and publishes to GitHub
Pages. There is no local build step: the site is plain HTML, CSS and one JS
module.

## Numbers on the site

Two years production, 20 public repos, 40% fewer requests. They live in
`content/site.js` and nowhere else.
