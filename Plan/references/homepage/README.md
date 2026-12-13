# How the Relay homepage opens

[Plan](../../README.md) · [Implement the intro](../../E4-Browser-and-terminal-setup/E4-Task-4-Preserve-the-homepage-intro/E4-Task-4.md) · [Desktop recording · 13 s, MP4](desktop-intro.mp4)

**Keep the terminal in sight from first entry to the settled page.** The devices build up around it. When the visitor presses **Start your Relay**, the devices fall away and the terminal moves under the headline. Starting the demo never launches a server or pairs a device.

These are screenshots of the original public homepage at `/`. Use them to review the v2 implementation. Select an image for the full-resolution PNG. Times begin when the listening panel appears and restart at the click. They are approximate samples. In the recording the visitor presses Start at about 9 s.

## 1. First visit · 0 s

The full-screen dark stage covers the navigation and heading. The listening terminal and example QR already occupy their space. Skip sits at the top right. Start and the count sit at the bottom.

| Desktop · 1440 × 900 | Phone · 390 × 844 |
| --- | --- |
| [<img src="desktop-01-listening.png" width="640" alt="Desktop — First visit">](desktop-01-listening.png) | [<img src="mobile-01-listening.png" width="185" alt="Phone — First visit">](mobile-01-listening.png) |

## 2. Devices arrive · 0.5 s

Mixed-size tiles appear from the top left, fading and growing into place around the panel. On a narrow screen they fit above and below it.

| Desktop · 1440 × 900 | Phone · 390 × 844 |
| --- | --- |
| [<img src="desktop-02-arrival.png" width="640" alt="Desktop — Devices arrive">](desktop-02-arrival.png) | [<img src="mobile-02-arrival.png" width="185" alt="Phone — Devices arrive">](mobile-02-arrival.png) |

## 3. Pairing · 1.6 s

A magenta outline and moving scan line appear on the early tiles while others are still arriving. The count stays at zero during pairing.

| Desktop · 1440 × 900 | Phone · 390 × 844 |
| --- | --- |
| [<img src="desktop-03-scan.png" width="640" alt="Desktop — Pairing">](desktop-03-scan.png) | [<img src="mobile-03-scan.png" width="185" alt="Phone — Pairing">](mobile-03-scan.png) |

## 4. Loading and live overlap · 3.4 s

Dim app previews carry violet loading strips. Completed previews lose the strips, show a green dot and a port, and increment the count. The terminal stays still.

| Desktop · 1440 × 900 | Phone · 390 × 844 |
| --- | --- |
| [<img src="desktop-04-loading.png" width="640" alt="Desktop — Loading and live overlap">](desktop-04-loading.png) | [<img src="mobile-04-loading.png" width="185" alt="Phone — Loading and live overlap">](mobile-04-loading.png) |

## 5. Waiting for the visitor · 7.8 s

All 34 devices have attached. The terminal still reads **Listening**. Some tiles fall outside the phone viewport. **Do not auto-advance.** Both actions have been available since the start.

| Desktop · 1440 × 900 | Phone · 390 × 844 |
| --- | --- |
| [<img src="desktop-05-attached.png" width="640" alt="Desktop — Waiting for the visitor">](desktop-05-attached.png) | [<img src="mobile-05-attached.png" width="185" alt="Phone — Waiting for the visitor">](mobile-05-attached.png) |

## 6. Devices fall away · Start + 0.4 s

The status changes to **Releasing**. Devices fall in staggered groups with alternating rotation. The terminal stays put until the tiles clear.

| Desktop · 1440 × 900 | Phone · 390 × 844 |
| --- | --- |
| [<img src="desktop-06-release.png" width="640" alt="Desktop — Devices fall away">](desktop-06-release.png) | [<img src="mobile-06-release.png" width="185" alt="Phone — Devices fall away">](mobile-06-release.png) |

## 7. Homepage appears · Start + 1.4 s

The dark cover fades. The same terminal changes to **Live**, moves and resizes into the space below the headline. On desktop it travels to the left. On a phone it is already close to its destination.

| Desktop · 1440 × 900 | Phone · 390 × 844 |
| --- | --- |
| [<img src="desktop-07-dock.png" width="640" alt="Desktop — Homepage appears">](desktop-07-dock.png) | [<img src="mobile-07-dock.png" width="185" alt="Phone — Homepage appears">](mobile-07-dock.png) |

## 8. Settled homepage · Start + 2.8 s

The panel now scrolls with the page. **Replay demo** appears inside it. The header uses a menu on a phone. The install section follows below.

| Desktop · 1440 × 900 | Phone · 390 × 844 |
| --- | --- |
| [<img src="desktop-08-home.png" width="640" alt="Desktop — Settled homepage">](desktop-08-home.png) | [<img src="mobile-08-home.png" width="185" alt="Phone — Settled homepage">](mobile-08-home.png) |

## 9. Reduced motion · separate first visit

The settled homepage opens directly. No tiles, travel, Start, Skip or Replay. The illustrative terminal and example code remain.

| Desktop · 1440 × 900 | Phone · 390 × 844 |
| --- | --- |
| [<img src="desktop-09-reduced.png" width="640" alt="Desktop — Reduced motion">](desktop-09-reduced.png) | [<img src="mobile-09-reduced.png" width="185" alt="Phone — Reduced motion">](mobile-09-reduced.png) |

## Timing and alternate paths

- Device 1 starts at 150 ms. Each subsequent device starts 130 ms later. Relative to each tile’s start, scanning begins at 500 ms, loading at 1,900 ms and attachment at 2,700 ms. The last simulated attachment is due at 7,140 ms. The counter includes tiles outside the crop.
- Start works at any count. The release starts on activation. After 1,200 ms the page begins to show through and the panel travels for 900 ms. At 2,200 ms the panel joins the page layout. Keep the headline and install section in place throughout the move.
- Skip goes straight to frame 8. Start and Skip remember the visit in this tab using `sessionStorage`. A reload after either action opens on frame 8. Replay starts from zero. Reduced motion opens on frame 9 even in a fresh tab.
- **Known issue in the original.** The last terminal line is clipped in the settled phone screenshots. For v2, allow the status to wrap or reflow while keeping the example code and controls legible. Preserve the composition and leave room for the longer line.

## Capture and comparison

The images and recording come from a local production build of the [public page](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/sites/public/app/page.tsx) at Relay revision `684be02`. The [stage](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/sites/public/components/relay/RelayStage.tsx) defines the timing, tile layout and illustrated QR. The [stylesheet](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/sites/public/app/globals.css) defines the spectrum and motion. See [NOTICE](../../../NOTICE) for attribution.

The public site was built in isolation with Next.js 16.3.5, React 19.2.8 and Tailwind CSS 4.3.5. Chrome 158 on Linux rendered Inter and JetBrains Mono at device scale 1. The phone is an emulated touch viewport. The desktop recording is a separate run sampled at 30 frames per second.

To compare a build, open the public root at the top of the page in a fresh browser context. Use the viewport sizes above and wait for the fonts. Capture the first sequence without scrolling. Press Start after the counter reaches 34 and sample the transition relative to the click. Reload the tab, then use Replay and Skip. Use another fresh context with reduced motion for the last pair. Compare geometry, text, order and continuity. Moving gradients and individual scan lines can vary between samples.
