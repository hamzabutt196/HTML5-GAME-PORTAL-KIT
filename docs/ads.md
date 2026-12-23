# Ads without getting rejected

- **Midgame/interstitial:** gate by time, not by restarts. CrazyGames
  guidance is roughly one midgame ad per 3 minutes; Playgama integrations
  commonly use a 60s+ minimum spacing. "Ad every 3rd death" with no timer
  is a rejection risk.
- **Rewarded:** grant the reward only when the ad completes. Closing the
  ad early must grant nothing — test this path explicitly; QA teams do.
- **Mute during ads** and pause gameplay; restore audio after, honouring
  the portal's own mute setting.
- **No-fill handling:** if no ad is available, return the player to the
  game quickly. Never trap them on a dead ad screen.
- **Never** show ads on the first user interaction or during active
  gameplay input.
