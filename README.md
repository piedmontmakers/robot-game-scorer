# Robot Game Scorer

FLL Robot Game stand-alone scorekeeper calculator.

Scorekeeper calculator for Piedmont Makers FIRST LEGO League Challenge tournaments.
One self-contained HTML file per season. It runs offline, so poor gym Wi-Fi doesn't matter.

The scorekeeper presses the score the referee wrote in each box of the paper scoresheet,
reads the total, records it, and presses **Reset** for the next sheet. Nothing is saved or exported.

## Use at an event

1. Download the file for the season from `seasons/<season>/dist/`.
   Current: [`seasons/2026-27-bioglow/dist/fll-bioglow-scorer.html`](seasons/2026-27-bioglow/dist/fll-bioglow-scorer.html)
2. Copy it to each scorekeeper laptop. Open it by double-click in any current browser. No install, no internet.
3. Before the event, try it with Wi-Fi off.

## Layout

```
shared/            code used by every season (page shell, engine, layout CSS)
scripts/           build.mjs and test.mjs (Node only, no packages to install)
seasons/<year>-<name>/
  season.js        score boxes and allowed point values
  theme.css        season colors
  art/             season graphic
  tests.json       expected button values and sample sheets with known totals
  dist/            the built HTML file volunteers use
```

Past seasons are never rebuilt, so a change to shared code cannot alter an old scorer.

## Build and test

Needs Node 18 or newer.

```
node scripts/build.mjs seasons/2026-27-bioglow
node scripts/test.mjs seasons/2026-27-bioglow
```

The tests check every button value against the classpack scoresheet, sample totals (maximum 530),
Reset, that the built file is current, and that the built file makes no network requests.

## New season

See [NEW_SEASON.md](NEW_SEASON.md).

## License

MIT for the code. FIRST and LEGO artwork and trademarks are not covered. See [LICENSE](LICENSE).
