# Impact-Business-School
Free Business School

## Run the school

This is a static website. From this folder, run `python3 -m http.server 8000` and visit
[the local homepage](http://localhost:8000/). No build or account is required. The root contains
the ready-to-serve site, including the English and Spanish learning libraries.

- `index.html` contains the homepage, practice cases and a four-stage bakery pickup story.
- `assets/kofi-bakery.webp` illustrates the bakery story.
- `assets/portal.js` and `assets/portal.css` handle school navigation, local search and practice tools.
- `assets/curriculum.js` and `assets/curriculum.css` enhance the homepage curriculum map.
  The overview links still work when scripts are disabled.
- `assets/catalog.js` indexes local school resources. The search also includes the curriculum lessons.
- `assets/cases.js` and `assets/cases.css` support the five English practice cases.
- `assets/illustrations.svg` and `assets/icons.svg` hold the reusable artwork. Use the
  same symbol for a topic in both languages. `assets/learning-art.css` styles the
  illustrated guides, course headings, paths and library entries.
- `academy/`, `research/`, `blueprints/`, `library/`, `build-log/` and `certification/` contain
  the learning material. `es/` includes the existing Spanish edition under review.

The lessons and supporting files come from [Impact Business Research](https://github.com/lasting-oasis/Impact-Business-Research/tree/44a48830a598d9e2acf38c92e19b3f9be02b929a).
The school preserves their review notes and keeps calculators and practice activities local.
The learning materials are free. Only the footers link to other Impact sites.
Read the source notes before relying on a guide. The case studies use fictional numbers.

## Update the curriculum map

After editing the English lessons, capstone or activities, run
`python3 -IB tools/build_curriculum.py` and commit the regenerated `assets/curriculum-data.js`.
The generator uses Python's `lxml` package. Run it with `--check` to detect stale data.
Word counts cover instructional blocks, excluding practice and sources. The map connects each
capstone task to the lessons it cites and includes activity links found in either direction.
Review the overview totals in `index.html` and task labels in `assets/curriculum.js` when the
course structure changes.

Run `python3 -IB tools/check.py` to check local assets, fragment targets, map relationships,
search destinations and the homepage cases. The Bricolage Grotesque license is in `assets/OFL.txt`.
