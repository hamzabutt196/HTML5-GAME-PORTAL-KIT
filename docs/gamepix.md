# GamePix — SDK lifecycle and review

## Integration

- Set manual lifecycle before loading the SDK:

```html
<script>window.GamePixConfig = { lifecycle: 'manual' };</script>
<script src="https://integration.gamepix.com/sdk/v3/gamepix.sdk.js"></script>
```

- The SDK script should be the only external URL in the build.
- Fire loading / loaded / gameStart exactly once, in order.
- Pause must be idempotent and must mute audio; resume restores it.
- Ads are promises: grant a reward only when the result reports success.
- Sync progress to localStorage so it survives the portal iframe.

## Publishing realities

- New games go through review; approval can start on limited channels for
  7-14 days before full catalog distribution.
- Orientation and platform settings must be set in the dashboard or the game
  sits in EDIT with warnings and never reaches review.
- Distribution is opt-in and non-exclusive; revenue share and the Tipalti
  wire minimum are in the dashboard terms — complete payment setup before
  you have earnings worth withdrawing, not after.
- Per-game play counts may not be shown for every live game; the 30-day
  aggregate is the reliable number.
