# E14-T3 · Verify synchronized comparison and live isolation

[Plan](../../README.md) · [E14 · Live rewind and playback](../E14.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `tests/replay`, `apps/host/compare`

- [ ] Complete and verified

## Result to deliver

Reuse the common timeline in the comparison view and prove inspection cannot alter a live client.

The live cursor advances with incoming events. A separate viewing cursor pins a position in recorded history. Historical rendering consumes inert projections and has no channel for dispatching client actions.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E14-T2 · Build live and historical timeline navigation](../E14-Task-2-Build-live-and-historical-timeline-navigation/E14-Task-2.md) — Add a session timeline, per-connection filtering and a visible Live control with independent viewing state.
- [E12-T3 · Compare independent client outcomes](../../E12-Independent-controls-and-device-comparison/E12-Task-3-Compare-independent-client-outcomes/E12-Task-3.md) — Show two or more connections against the same operation so a developer can identify a device-specific difference.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Select two connections at a shared cursor.
2. Display their last observations and gaps separately.
3. Preserve the cursor while switching to a service or connection timeline.
4. Instrument the synthetic control adapter in the test to count dispatched commands during historical inspection.

## Worked example

Put different display times on two consumers of one update. Verify that stepping through the interval shows the first screen change while the second remains unchanged. Check with both recent and checkpoint-loaded evidence.

## Acceptance checks

- [ ] **Expected behaviour.** Rewind the missing-message journey and identify the divergent display. Both live clients keep receiving new events, with zero actions dispatched by scrubbing.
- [ ] **Failure or boundary case.** Seek across a reconnect and a period before a client joined. The view identifies the absent connection and does not borrow a later frame to fill the gap.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E17-T3 · Rehearse cross-machine failure handoff](../../E17-Portable-Replay-export-and-import/E17-Task-3-Rehearse-cross-machine-failure-handoff/E17-Task-3.md)
- [E25-T3 · Measure compatibility and long-session limits](../../E25-Compatibility-performance-and-release-checks/E25-Task-3-Measure-compatibility-and-long-session-limits/E25-Task-3.md)

## Reference

[Product specification §§25–29](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/replay/src/checkpoint.ts)
