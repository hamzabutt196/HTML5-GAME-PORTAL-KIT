# Four-engine QC gate

Do not upload on one test. A game is QUALIFIED only when all four engines
pass with zero known bugs.

## 1. Logic

- Headless simulation of core loop, edge cases, persistence, resize.
- Solvability proof for puzzle levels (solver or constructive generation).
- Session simulation: when does the player unlock something? Is there a
  credible 5+ minute session path?

## 2. Visual

- Render frames at 1280x720, 720x1080, 390x844, 844x390 and a short-height
  size. Inspect every frame image by image.
- Zero overlaps, clipping, misalignment or empty bands. HUD pills anchored,
  not floating. Covers/previews regenerated from the final build.

## 3. Validator

- Exact cover/preview dimensions and durations (ffprobe).
- Only the portal SDK as external URL. No other-portal branding.
- Listing text matches the build (controls, features, orientation).

## 4. Independent review

- A fresh-eyes pass over code and frames by someone/something that did not
  build the game. Fix everything, then re-run all four engines.

## Portal preview

Where the portal offers a preview, play the actual uploaded build there
before submitting. A local pass is not a portal pass.
