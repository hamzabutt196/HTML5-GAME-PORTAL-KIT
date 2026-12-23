# Playgama — Bridge SDK and the qualification gate

## Integration

- Load Bridge v2 first in `<head>`:
  `https://bridge.playgama.com/v2/stable/playgama-bridge.js`
  It should be the only external URL in the build.
- Call initialize, report loading progress, then `game_ready`.
- Use Bridge storage for progress — do not rely on localStorage.
- Honour portal pause/mute lifecycle events.
- Interstitial and rewarded placements through Bridge ads; keep a minimum
  interstitial delay (60s is a sane floor).

## The part tutorials skip: qualification

Uploading is not distribution. A new game sits in **Qualification** until it
hits targets along the lines of:

- 100 qualifying plays
- ~5:30 average session time
- 0.50 ads per play

(exact targets vary by genre — read your dashboard.)

Consequences:

- Design for session length from day one: progression past minute 5, levels,
  unlocks, daily goals. A 60-second loop will not qualify.
- Free levers exist: share-a-post (a public post about your game credits
  roughly 50 plays, up to 2 posts per game) and periodic free boosts.
  Never waste share posts on expiring stories.
- Revenue share is tiered on partner sites and lower on Playgama's own site;
  payout minimum is $100. Check current terms in the dashboard.
- Earnings before qualification are effectively zero. Budget accordingly.
