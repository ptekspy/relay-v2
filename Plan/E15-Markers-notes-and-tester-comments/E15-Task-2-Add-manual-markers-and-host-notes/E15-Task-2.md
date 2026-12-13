# E15-T2 · Add manual markers and host notes

[Plan](../../README.md) · [E15 · Markers, notes and tester comments](../E15.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `apps/host/annotations`, `packages/annotations`

- [ ] Complete and verified

## Result to deliver

Let the host name a moment and attach an explanation to a session, service or connection.

Automatic markers derive from recorded event IDs. A visual comment belongs to its original frame, route, timestamp and coordinates. Text-only clients can report an event without a visual anchor. Durable comments follow the active feature entitlement.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E15-T1 · Generate and filter automatic markers](../E15-Task-1-Generate-and-filter-automatic-markers/E15-Task-1.md) — Turn important service, client and application transitions into navigable timeline markers.
- [E14-T2 · Build live and historical timeline navigation](../../E14-Live-rewind-and-playback/E14-Task-2-Build-live-and-historical-timeline-navigation/E14-Task-2.md) — Add a session timeline, per-connection filtering and a visible Live control with independent viewing state.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Anchor manual entries to the selected historical cursor or current live sequence.
2. Store author role, target and text with a stable ID.
3. Provide keyboard navigation from a marker list to the matching timeline.
4. Keep note content inert and expose persistence status on save.

## Worked example

Pin a note to sequence 15 while the live cursor is at 45. Open it through the session and selected service views, then restart the reader and repeat. It always targets 15.

## Acceptance checks

- [ ] **Expected behaviour.** Add a note while rewound and another while live. Reopen both and verify their text, targets and timestamps remain distinct after the session ends.
- [ ] **Failure or boundary case.** Submit an empty note, repeat a save and lose the write acknowledgement. Show validation or pending state and avoid creating duplicate notes on retry.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E15-T3 · Anchor tester threads to captured evidence](../E15-Task-3-Anchor-tester-threads-to-captured-evidence/E15-Task-3.md)

## Reference

[Product specification §§30–33](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/replay/src/comments.ts)
