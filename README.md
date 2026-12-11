# HCI at Texas

A directory of human-computer interaction faculty at Texas universities. It is a plain static site (no build step), served by GitHub Pages.

## Adding people or universities

Edit `data.js` only:

- Add a campus to `UNIVERSITIES` with its `lat`/`lon`. A dot appears on the map automatically.
- Add a person to `PEOPLE` with `university` set to that campus's `id`, and put their headshot in `images/` (roughly square, about 600px).

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Files

- `index.html`: page structure
- `styles.css`: styles (Roboto 300/500, self-hosted in `fonts/`)
- `app.js`: Texas map, hover popovers, and the directory
- `data.js`: universities and people
- `logo.svg`: the logo, also used as the favicon
