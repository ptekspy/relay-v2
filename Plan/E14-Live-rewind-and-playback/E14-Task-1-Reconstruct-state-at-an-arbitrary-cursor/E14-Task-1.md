# E14-T1 · Reconstruct state at an arbitrary cursor

[Plan](../../README.md) · [E14 · Live rewind and playback](../E14.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/replay/reader`

- [ ] Complete and verified

## Result to deliver

Provide a deterministic read-only projection for any supported event or timestamp in a recording.

The live cursor advances with incoming events. A separate viewing cursor pins a position in recorded history. Historical rendering consumes inert projections and has no channel for dispatching client actions.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E13-T3 · Write and recover bounded recordings](../../E13-Synchronized-recording/E13-Task-3-Write-and-recover-bounded-recordings/E13-Task-3.md) — Capture the live session to bounded, recoverable local segments and finish with a consistent manifest.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Load the nearest preceding checkpoint and apply subsequent events through the selected session sequence.
2. Resolve frames, route, diagnostics, service state and disconnected intervals.
3. Distinguish the last known frame from a frame captured exactly at the cursor.
4. Cache recent results within a documented memory limit.

## Worked example

Use checkpoints at sequences 10 and 20, with a route change at 18 and a screen capture at 19. At 18 the new route is visible and the frame from 19 is still unavailable.

## Acceptance checks

- [ ] **Expected behaviour.** Compare projection from checkpoints with replay from the start at a set of seeded random positions. Both methods return the same visible state and evidence IDs.
- [ ] **Failure or boundary case.** Seek before the first event, past the last event and into a missing interval. Clamp or report bounds consistently and label unavailable evidence.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E14-T2 · Build live and historical timeline navigation](../E14-Task-2-Build-live-and-historical-timeline-navigation/E14-Task-2.md)
- [E17-T2 · Validate and open read-only imports](../../E17-Portable-Replay-export-and-import/E17-Task-2-Validate-and-open-read-only-imports/E17-Task-2.md)

## Reference

[Product specification §§25–29](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/replay/src/checkpoint.ts)
