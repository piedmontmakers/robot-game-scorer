# New season checklist

A new season is one new folder. Shared code changes only if the game needs a new kind of input.

1. Copy the latest season folder under `seasons/` and rename it, for example `2027-28-<name>`.
2. Edit `season.js`: set the name, year, output file name, footer and the list of score boxes
   (name, red note, allowed point values), in the same order as the new classpack scoresheet.
3. Replace `art/` with the new season graphic and update `banner` in `season.js`.
   Match the colors in `theme.css` to it.
4. Rewrite `tests.json`: the expected button values for every box, a maximum sheet,
   and a few sheets with known totals.
5. Build and test:
   ```
   node scripts/build.mjs seasons/<folder>
   node scripts/test.mjs seasons/<folder>
   ```
6. Open `dist/<file>.html` by double-click with Wi-Fi off. Check the graphic, every row and Reset.
7. Commit, tag the release, and put the file in the tournament Drive folder.
8. Check for Challenge Updates the week of each event and rebuild if scoring changed.

Past seasons are never rebuilt. Leave their folders alone.
