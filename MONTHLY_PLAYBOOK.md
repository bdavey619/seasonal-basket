# Making the next Seasonal

Start with the [editorial manifesto](EDITORIAL_MANIFESTO.md) and [kitchen manifesto](KITCHEN_MANIFESTO.md). Copy the [issue brief](ISSUE_BRIEF.md) into the new issue’s working folder. Keep the last published issue intact. For January 2027, compare against the [December record](DECEMBER_2026.md).

## 1. Find the month before building pages

Go back to a familiar spot. Record one change you can see, one you can hear or smell and one change in what people do. Ask a grower or resident what they look forward to now. Distinguish your observations from ideas that still need checking. Never invent a visit or quote.

Choose one specific scene for the cover. Write the promise in one sentence. Describe a trip from that scene into a reader’s day. Which detail might they recognize on the way home? What might they want to make tonight?

## 2. Compare the two issues side by side

Read the previous cover, menu, guide and invitations. List the proposed features beside them in the brief. For each, finish “This time the reader can …” with an observable action. If changing only the date, garnish or caption would work, find a stronger idea.

| Carry forward | Commission afresh | Follow the evidence |
| --- | --- | --- |
| Type, navigation, layout, drawing style, interactions, basket logic | Cover scene and voice, featured meals and drinks, weekly menus, Field Marks and prompts, local observations | What is ripe, which plants need attention, what has changed outdoors and where to travel |

A cabbage can stay in season across the turn of the year. December already taught charred wedges and slaw. A January candidate could teach how to soften a whole leaf enough to wrap a filling. First try it on a weeknight. If it takes too long, leave it out. There is no percentage of content to recycle.

## 3. Make one small, complete preview

Build the cover, one illustrated Field Mark, one dinner, one drink and their shared basket. Try the sequence on a phone. Ask a returning reader what feels different and what they would try. Resolve the weakest link before commissioning the remaining art.

## 4. Fill the familiar rooms

| Surface | What to deliver |
| --- | --- |
| Cover | Put chapter links above the month. Display one county view at a time with a short local caption. Keep the frame and text alignment steady. Offer a clear invitation into the Field Guide. |
| Kitchen | Lead with the week’s menu, dates and Browse recipes. Show three illustrated dinners before the cooking tip. Include easy breakfasts, leftover lunches, snacks and a drink. Let readers choose one thing or add the menu. |
| Bar | Offer quick botanical pours with a strong alcohol-free selection. Give alcoholic drinks clear labels. Test the actual glass, dilution and time. Avoid advance syrups for casual weeknight drinks. |
| Garden | Start from measured hours of light, pot size and exposure. Give someone with one pot a choice for now, a care cue and something to anticipate. Distinguish the coast from inland conditions where it matters. |
| Outside | Lead with an illustrated comparison. Place local dates and times beside the observation. Keep Tides, Sky and On foot easy to skim. Check tide station, datum, time zone, access and uncertainty. |
| Elsewhere | Connect one local clue to a travel window far enough ahead to plan. Feature a finished illustrated guide. Keep upcoming cities unlinked. Defer an unverified guide. |
| Field Guide | For San Diego, plan five marks per region across five regions. Mix human activity and natural signs. Draw the identifying detail. Give a place, a reason to look now, a question and a source. Change the invitation each week. |

Use a centered chapter title, a short opening where helpful and a familiar choice of views. Keep detailed methods, sources and teaching notes one tap deeper. Leave breathing room around the artwork. Cover the words and check that the drawing teaches the intended clue.

## 5. Verify before release

Review each claim against a relevant local or primary source. Record source, scope, date checked and reviewer in the brief. Check forecasts and access again near publication. Remove or qualify unsupported claims. AI can draft options and flag inconsistencies. A person must judge local credibility, actual cooking results and illustration accuracy.

Run the [release review](EDITION_REVIEW.md). Give the reader a private preview. Record unresolved issues, the last good version and the intended audience. Publish only after the release decision. Ask a week later what someone actually did. Record effort by task so the next issue gets easier to produce.

## Technical handoff for the December implementation

In the GitHub repository, the paths below are relative to src/almanac. Use the root README to rebuild docs and check the combined archive.

December is a static edition with some shared data. Copying the folder alone will leave December behavior behind.

- Keep archived URLs and stored baskets intact. Give the next edition a separate route and storage keys. Inspect dist/shop.js and dist/use.js. Check the archive link in both directions.
- Rebuild the actual calendar in dist/weekly.js and dist/invitations.js. Check the first and last day, every Monday, local midnight and the archived view. The December fallback shows the first week. Distinguish an archived menu from the current week.
- Reconcile dist/catalog.js with recipe pages, illustrations, dist/kitchen/index.html, dist/bar/index.html, dist/guide/index.html and basket pages. Check yield exceptions in catalog.js and shop.js. Quantities scale in the list only.
- Check dist/places.js, county.js, marks.js, field.js, folio.js, the Outside page and CSS image references for old titles, captions, dates, prices, source links, station values and image positions. Review each match in context. Keep intentional references to earlier editions.
- From src/almanac run `node check.cjs` and `python3 verify.py ../../docs`. The checks include December-specific counts, totals and paths. Preserve those as regression checks for December. Derive new expectations independently for each new issue. Use `node menus.cjs --write` only in the working issue after reviewing its menu mappings and inputs. Inspect the resulting diff.
- The Phoenix starter is a smaller public example. If shared navigation changes, rebuild the ZIP in a temporary directory with `python3 build.py`, run `node test.cjs` there and compare its output with dist/make/phoenix/index.html. Keep it separate from the full issue workflow.
