# E15-T1 · Generate and filter automatic markers

[Plan](../../README.md) · [E15 · Markers, notes and tester comments](../E15.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/markers`

- [ ] Complete and verified

## Result to deliver

Turn important service, client and application transitions into navigable timeline markers.

Automatic markers derive from recorded event IDs. A visual comment belongs to its original frame, route, timestamp and coordinates. Text-only clients can report an event without a visual anchor. Durable comments follow the active feature entitlement.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E13-T2 · Align concurrent sources and identify gaps](../../E13-Synchronized-recording/E13-Task-2-Align-concurrent-sources-and-identify-gaps/E13-Task-2.md) — Merge service and client observations into a stable timeline without claiming impossible timing precision.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Map outage, recovery, pause, resume, join, leave, route change, uncaught error and HTTP 500 events to named marker kinds.
2. Carry source IDs and severity.
3. Group repeated visual indicators while retaining links to each underlying event.
4. Keep marker generation deterministic on rebuild.

## Worked example

Generate two 500s followed by one successful response. Selecting a grouped marker expands to the two precise failures. A repeated copy of either event leaves the count at two.

## Acceptance checks

- [ ] **Expected behaviour.** Derive markers from a fixture twice and compare identity, scope and order. Filtering one connection hides unrelated activity and still shows relevant shared outages.
- [ ] **Failure or boundary case.** Deliver a repeated event and a burst of identical errors from different clients. Deduplicate the repeat, retain distinct events and expose the count and underlying positions.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E15-T2 · Add manual markers and host notes](../E15-Task-2-Add-manual-markers-and-host-notes/E15-Task-2.md)

## Reference

[Product specification §§30–33](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/replay/src/comments.ts)
