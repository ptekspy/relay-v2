# E4-T4 · Preserve the homepage intro

[Plan](../../README.md) · [E4 · Browser and terminal setup](../E4.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · Public homepage at `/`, intro components and browser tests

- [ ] Complete and verified

## Result to deliver

Open the public homepage on a simulated Relay session. Show devices joining the same application, then let the visitor carry the terminal into the page. Use the [desktop and phone screenshots](../../references/homepage/README.md) and [13-second recording](../../references/homepage/desktop-intro.mp4) as the design reference.

## Before you start

- [E1-T1 · Establish the workspace and verification commands](../../E1-Reproducible-local-build/E1-Task-1-Establish-the-workspace-and-verification-commands/E1-Task-1.md) supplies the build and test commands.

This task can run alongside the setup wizard. Agree on the route boundary with its owner. Keep the intro off direct setup, join and recovery routes. Use synthetic data throughout. Never issue a session code, request permissions, open a gateway or connect a device from the demo.

## Implementation steps

1. Reserve the terminal’s final space below the headline before loading the interactive stage. Keep the homepage usable if scripts fail. Check fresh navigation on a slow connection for a flash of the settled page before the intro.
2. Build the responsive tile grid around the listening panel. Follow the phase timings in the reference. Derive the counter from all 34 simulated devices, including those outside the viewport. Hold the final state until the visitor acts.
3. On Start, release the tiles in waves, fade the cover and move the panel to the measured destination. Recalculate when the viewport changes. Keep one visible terminal throughout. Leave no overlay intercepting clicks once it settles.
4. Make Skip available immediately. Remember dismissal for this tab, allow Replay and respect reduced motion from first paint. Handle denied storage and preference changes during playback. Cancel pending timers and frames on exit or replay.
5. Keep focus on visible controls while the intro covers the page. On dismissal, restore scrolling and move focus to a useful place on the page. Keep decorative tiles out of the accessibility tree and avoid announcing every counter change.

## Worked example

Open a fresh phone viewport. Let all devices attach and wait another five seconds. The panel still says Listening. Tap Start. Watch the tiles fall and the panel settle below the three-line headline. Reload and use Replay. Press Skip while a tile is scanning. The headline, terminal and page controls should be ready immediately.

## Acceptance checks

- [ ] **Expected behaviour.** Capture all nine reference states on desktop and phone. Verify the counter, user-controlled pause, movement into the page, repeat visit and reduced-motion entry. Check the full terminal status is readable on the phone.
- [ ] **Failure or boundary case.** Start early, activate twice, resize while docking and disable storage. Exercise keyboard-only Skip and Replay. No trapped focus, locked scroll, duplicate panel or real session is left behind.

## Evidence and handoff

Link the comparison screenshots, one continuous recording, browser version and test commands. Explain any intentional visual differences. Include the first frame and the transition in review. A screenshot of the final page alone cannot verify this task.

The [intro](../../../apps/web/components/relay/RelayStage.tsx) is implemented for the public homepage. Run the [browser tests](../../../apps/web/tests/homepage.spec.ts) using the [root commands](../../../README.md) to regenerate the desktop and phone comparisons. Verified on Linux with Chrome 158 at 1440 × 900 and emulated touch at 390 × 844. The status wraps on small screens. Navigation uses sections and GitHub, and the install instructions run the homepage preview. The gateway and setup routes are still outside this build. Leave final sign-off open until the full prerequisite and release evidence are integrated.

### Direct dependants

- [E25-T4 · Qualify the offline local preview](../../E25-Compatibility-performance-and-release-checks/E25-Task-4-Qualify-the-offline-local-preview/E25-Task-4.md)

## Reference

[Visual reference](../../references/homepage/README.md) · [Original stage](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/sites/public/components/relay/RelayStage.tsx) · [Browser setup task](../E4-Task-3-Implement-the-browser-wizard-and-offline-shell/E4-Task-3.md)
