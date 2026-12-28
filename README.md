# Seasonal

January 2027 · San Diego County. Shop locally. Cook globally. Eat seasonally.

Edit the current issue in `src/january/dist/`. Read the [January manifesto](src/january/EDITORIAL_MANIFESTO.md) and [kitchen test log](src/january/JANUARY_TESTS.md). Recipes remain drafts until tested by a cook. From the root run `(cd src/january && node check.cjs)`, then run the build and reference checks below. Commit source and generated docs together.

The January edition is served at the root and at `january/`. December’s illustrated home is preserved at `december-2026.html`. The older cookbook remains at `december/`. Keep existing chapter routes when preparing subsequent issues.

## December 2026 archive

An illustrated almanac for noticing, cooking, sipping and growing in San Diego County. The December 2026 edition follows five regions around the county and looks ahead to June in Juneau.

Read the [manifesto](EDITORIAL_MANIFESTO.md), [product brief](PRODUCT_SPEC.md) and [release checklist](EDITION_REVIEW.md). Start the next edition with the [monthly playbook](MONTHLY_PLAYBOOK.md) and [issue brief](ISSUE_BRIEF.md). Earlier kitchen documentation lives in [reference/kitchen](reference/kitchen/).

## Build and preview

Use Python 3.9+ and Node 18+. No packages to install.

```sh
node src/almanac/check.cjs
python3 src/build.py
python3 src/almanac/verify.py docs
python3 -m http.server --directory docs 8000
```

Open http://localhost:8000/. Edit the archived illustrated issue in `src/almanac/dist/`. Edit meals, quantities, prices and menu selections in `catalog.js` there. Run `node src/almanac/menus.cjs --write` to refresh the five printable lists, then repeat the checks. Keep menu prose aligned with the catalog. Verify the clean build before committing source and generated docs together.

The generator first builds the original monthly pages from `src/content/`, then overlays the illustrated edition while December number 6 is current. The archive uses the original month URLs. Revisit this condition and preserve the illustrated routes before publishing a new month.

## Release

GitHub Pages serves `docs/` from main at https://bdavey.co/seasonal-basket/. Review on a branch before merging.
