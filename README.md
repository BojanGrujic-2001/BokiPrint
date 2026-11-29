# BokiPrint

Static website for BokiPrint (3D printing and 3D modeling, Belgrade).
Plain HTML/CSS/JS, no build step, hosted on GitHub Pages from `main` (root).
See `CLAUDE.md` for the full spec and conventions.

## Run locally

    python3 -m http.server

then open http://localhost:8000/.

## Still to fill in (search the repo for these)

| Placeholder | What |
|---|---|
| `[EMAIL]` | Business email (also the `EMAIL` constant at the top of `js/main.js`) |
| `[TELEFON]` | Phone in international format **without +**, e.g. `381641234567` (used in `tel:`, Viber and `wa.me` links) |
| `[INSTAGRAM]` | Instagram handle |
| `[GRAD]` | City / pickup location and whether shipping across Serbia is offered |
| `[MODEL_FAJL_POLITIKA]` | Whether modeling customers also get the STL/STEP file |
| `[CENA]` | Prices: products, starting prices, modeling |
| `[BOJE]` | Available colors per material (`cenovnik.html`) |
| `[MAKS_DIMENZIJE]` | Max print size |
| `[ROK_IZRADE]` | Typical delivery time |
| `[PLACANJE]` | Payment methods |

Also review:
- **Images:** every image in `images/` and `videos/` is a generated placeholder
  ("Primer slike – zameniti…"). Overwrite each file with a real photo of the same
  name, or rename it and update the HTML.
- **Example content:** the products, gallery captions and modeling examples are
  examples. Replace them with real ones. Also check the materials list
  (PLA/PETG/TPU) and the "what we do / don't model" note in `modelovanje.html`.
- **Once the URL is final:** change `og:image` to a full `https://` URL on every
  page and add `robots.txt` + `sitemap.xml`.
