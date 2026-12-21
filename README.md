# Impact-Business-School
Free Business School

## Run the school

This is a static website. From this folder, run `python3 -m http.server 8000` and visit
[the local homepage](http://localhost:8000/). No build or account is required. The root contains
the ready-to-serve site, including the English and Spanish learning libraries.

- `index.html` contains the homepage, practice cases and a four-stage bakery pickup story.
- `assets/kofi-bakery.webp`, `assets/studio.webp` and `assets/neighbors.webp` are the
  three illustrated scenes. The School opens the order story, Solutions opens the service
  catalog and Network opens the directory panel.
- `assets/portal.js` and `assets/portal.css` handle navigation, search and comparisons.
- `assets/catalog.js` indexes the school and the public Solutions and Network destinations.
  Refresh its entries when the linked catalogs change. Prices remain on Solutions.
- `assets/cases.js` and `assets/cases.css` support the five English practice cases.
- `assets/illustrations.svg` and `assets/icons.svg` hold the reusable artwork. Use the
  same symbol for a topic in both languages. `assets/learning-art.css` styles the
  illustrated guides, course headings, paths and library entries.
- `academy/`, `research/`, `blueprints/`, `library/`, `build-log/` and `certification/` contain
  the learning material. `es/` includes the existing Spanish edition under review.

The lessons and supporting files come from [Impact Business Research](https://github.com/lasting-oasis/Impact-Business-Research/tree/44a48830a598d9e2acf38c92e19b3f9be02b929a).
The school preserves their review notes and keeps calculators and practice activities local.
The learning materials are free. Optional paid work and referrals link to their respective sites.
Read the source notes before relying on a guide. The case studies use fictional numbers.

Run `python3 -IB tools/check.py` to check local assets, fragment targets, search destinations
and the homepage cases. The Bricolage Grotesque license is in `assets/OFL.txt`.
