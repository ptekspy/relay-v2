# E14-T2 · Build live and historical timeline navigation

[Plan](../../README.md) · [E14 · Live rewind and playback](../E14.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `apps/host/replay`

- [ ] Complete and verified

## Result to deliver

Add a session timeline, per-connection filtering and a visible Live control with independent viewing state.

The live cursor advances with incoming events. A separate viewing cursor pins a position in recorded history. Historical rendering consumes inert projections and has no channel for dispatching client actions.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E14-T1 · Reconstruct state at an arbitrary cursor](../E14-Task-1-Reconstruct-state-at-an-arbitrary-cursor/E14-Task-1.md) — Provide a deterministic read-only projection for any supported event or timestamp in a recording.
- [E11-T2 · Build the live connection detail view](../../E11-Connection-inspector/E11-Task-2-Build-the-live-connection-detail-view/E11-Task-2.md) — Display the selected client’s screen, route, DOM, logs and request timeline according to available capabilities.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Drive all panels from one selected cursor.
2. Provide play, pause, keyboard stepping, seek and return to live.
3. While history is selected, retain the chosen point as new events append.
4. Cancel obsolete projections during rapid seeks and remove control actions from historical views.

## Worked example

Seek to 20, append through 40 and pin another connection at 20. All panes should stay anchored. Selecting Live moves each pane to its latest valid state, including the currently disconnected client.

## Acceptance checks

- [ ] **Expected behaviour.** Pin an earlier error while new messages arrive. Every panel remains on that point until Live is selected, then advances to the newest available snapshot.
- [ ] **Failure or boundary case.** End the session during playback, switch clients rapidly and delay one media load. No obsolete image overwrites the chosen instant and playback remains available after shutdown.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E14-T3 · Verify synchronized comparison and live isolation](../E14-Task-3-Verify-synchronized-comparison-and-live-isolation/E14-Task-3.md)
- [E15-T2 · Add manual markers and host notes](../../E15-Markers-notes-and-tester-comments/E15-Task-2-Add-manual-markers-and-host-notes/E15-Task-2.md)
- [E16-T3 · Navigate from search results to Replay](../../E16-Local-history-and-search/E16-Task-3-Navigate-from-search-results-to-Replay/E16-Task-3.md)

## Reference

[Product specification §§25–29](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/replay/src/checkpoint.ts)
