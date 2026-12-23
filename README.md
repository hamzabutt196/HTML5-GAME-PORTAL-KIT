# HTML5 Game Portal Kit

Practical checklists, SDK integration templates and a validator for publishing
one HTML5 game to multiple web game portals — CrazyGames, Playgama and
GamePix — without breaking each portal's rules.

Built from shipping real games to all three portals. Every rule here was
learned from an actual submission, rejection or QA round, not copied from
marketing pages. Portal rules change; always re-check the official docs
before submitting.

## What's inside

- `docs/crazygames.md` — submission rules that actually get games rejected
  (custom fullscreen buttons, Escape-key pause, midgame ad intervals, covers)
- `docs/playgama.md` — Bridge SDK integration and the qualification gates
  (plays / average session / ads per play) nobody mentions in tutorials
- `docs/gamepix.md` — GamePix SDK lifecycle, distribution and review flow
- `docs/session-design.md` — designing the 5+ minute session portals qualify on
- `docs/ads.md` — ad intervals and rewarded-ad rules that avoid rejection
- `docs/qc-checklist.md` — a four-engine QC gate: logic tests, visual frames
  at multiple sizes, asset validator, independent review
- `templates/` — minimal SDK bootstrap snippets per portal
- `tools/validate.js` — checks a standalone `index.html` build for external
  URLs, file size and common portal blockers
- `examples/` — a tiny playable example game wired for all three portals

## Quick start

```sh
node tools/validate.js path/to/index.html
```

## Why

Most "publish your game and earn" guides stop at upload. Upload is the easy
part. Qualification, QA feedback, ad-interval rules and cover requirements
are where games actually fail. This kit documents that part.

## Contributing

Issues and pull requests welcome — especially corrections when a portal
changes its rules, and field reports from your own submissions.
See `CONTRIBUTING.md`.

## License

MIT — see `LICENSE`.
