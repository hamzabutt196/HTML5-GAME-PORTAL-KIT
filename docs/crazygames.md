# CrazyGames — rules that get games rejected

Verified against CrazyGames developer docs and a real rejection (Dec 2026).
Re-check official docs before submitting; rules change.

## Hard blockers

- **No custom fullscreen button** in the game. CrazyGames provides its own.
  Remove the button, the F-key handler and double-click fullscreen.
- **No Escape-key pause.** Escape is a restricted key. Use P or a tap target.
- **Midgame ads need an interval gate** — guidance is roughly one midgame ad
  per 3 minutes. "Ad every 3rd restart" with no timer can be rejected for
  ad-requirement violations, sometimes without specific feedback.
- Rewarded ads should also reset the midgame timer.
- **Covers carry title text only.** No taglines ("TAP TO DROP!"), no HUD
  screenshots, no fullscreen icon in the art.
- Preview video should open on cover art / gameplay, not a menu.

## Assets

- Covers: 1920x1080, 800x1200, 800x800 (exact pixels).
- Previews: 1280x720 and 720x1080, MP4, 15s is a safe length (max 20s).
- Build: one standalone `index.html`. Archives are rejected.

## Process realities

- Only **one game** can be awaiting review or in Basic Launch at a time.
  Queue the rest as drafts.
- Basic Launch is a test: plays, average playtime, 1-minute conversion and
  retention decide Full Launch (where ads revenue starts).
- Generic rejection feedback is common. Audit your build against the SDK
  docs yourself instead of waiting for specifics.
- Holiday submission pauses happen (e.g. late Dec to early Jan). Drafts can
  still be prepared during a pause.
- Payout via Tipalti wire, EUR 100 minimum (check current terms).

## Quality bar

Endless one-mechanic loops with flat shape art and no progression are a
rejection risk even when the build is technically clean. Add levels or
unlocks, variety, and audio/visual polish before submitting.
