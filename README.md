# Junzhou (Thomas) Shang — Homepage

Personal academic homepage. Plain HTML, CSS and JavaScript, no build step.

- `index.html` — page skeleton
- `assets/js/data.js` — **all content** (English and Chinese). Edit this file to update the site.
- `assets/js/main.js` — renders the data, language toggle, small interactions
- `assets/css/style.css` — Zima Blue design (palette from Hatsuyuki017/Quizzz)
- `assets/img/` — compressed portrait and the Adelaide University logos (light-ground and dark-ground versions)

All asset paths are relative, so the site works at `https://hatsuyuki017.github.io/Homepage/`.

## Publish with GitHub Pages

Settings → Pages → Build and deployment → Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)** → Save.
The site appears at https://hatsuyuki017.github.io/Homepage/ about a minute later.

## Preview locally

```
python3 -m http.server 8000
```
then open http://localhost:8000/.
