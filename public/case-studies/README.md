# Case study PDFs

The "Download full case study" buttons on the site link to files in this folder by
filename, matching each case's `slug` in `lib/content.ts` (`cases[].slug`).

If you rename or add a PDF, update the matching `slug` in `lib/content.ts` to match.
A missing file causes a 404 on that download link only; the rest of the site is unaffected.
