# Designing for session length (the qualification metric)

Portals qualify and rank games on average session time. A fun 60-second
loop fails that test. Design the 5+ minute path first:

- **Progression past minute 5:** levels, unlocks, upgrades, daily goals.
  Simulate it: when does a new player unlock the first thing? (Target:
  inside 2 minutes.) Where are they at minute 5 and minute 10?
- **Escalation, not repetition:** new obstacles/mechanics every few levels.
  Identical rounds read as "basic/repetitive" in QA feedback.
- **Near-miss and combo scoring** keeps one-more-try alive without
  artificial timers. Never inflate playtime with forced waits or fake
  loading — portals measure real engagement and players churn.
- **Save progress** through the portal's storage (CrazyGames Data Module,
  Playgama Bridge storage, GamePix localStorage sync) so returning players
  continue instead of restarting.
- **Rewarded revive/continue** at natural failure points, with the reward
  granted only after a completed ad view.
- **Measure honestly:** if your own simulation cannot reach 5 minutes of
  varied play, the game is not ready to submit.
