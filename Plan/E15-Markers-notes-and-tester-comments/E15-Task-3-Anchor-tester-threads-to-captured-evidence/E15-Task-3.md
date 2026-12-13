# E15-T3 · Anchor tester threads to captured evidence

[Plan](../../README.md) · [E15 · Markers, notes and tester comments](../E15.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `apps/receiver/comments`, `packages/annotations/threads`

- [ ] Complete and verified

## Result to deliver

Make a tester’s report visible to the host immediately and preserve the original context for Replay.

Automatic markers derive from recorded event IDs. A visual comment belongs to its original frame, route, timestamp and coordinates. Text-only clients can report an event without a visual anchor. Durable comments follow the active feature entitlement.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E15-T2 · Add manual markers and host notes](../E15-Task-2-Add-manual-markers-and-host-notes/E15-Task-2.md) — Let the host name a moment and attach an explanation to a session, service or connection.
- [E10-T3 · Deliver the supported browser adapter](../../E10-Browser-and-device-capabilities/E10-Task-3-Deliver-the-supported-browser-adapter/E10-Task-3.md) — Implement the signals proven by the browser experiment using the negotiated capability contract.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Attach text to connection, sequence and route.
2. For a visual comment store the frame reference, viewport dimensions and normalized coordinates.
3. Support plain text from CLI clients, replies and a missing-frame fallback.
4. Apply the entitlement decision before persistence and show the tester whether the report was saved.

## Worked example

Anchor a thread halfway across a captured frame and one quarter down. Scale the frame and add letterboxing. The pin stays at the same image coordinates and the thread offers a keyboard-accessible text anchor.

## Acceptance checks

- [ ] **Expected behaviour.** Comment on a control, resize and navigate away. Reopening the thread displays the original frame with the pin at the same relative position and the matching diagnostic cursor.
- [ ] **Failure or boundary case.** Test a removed frame, denied persistence and simultaneous replies. Keep text legible, order replies deterministically and avoid displaying a pin on an unrelated image.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E16-T2 · Index and query retained evidence](../../E16-Local-history-and-search/E16-Task-2-Index-and-query-retained-evidence/E16-Task-2.md)
- [E17-T1 · Specify and write a portable ZIP](../../E17-Portable-Replay-export-and-import/E17-Task-1-Specify-and-write-a-portable-ZIP/E17-Task-1.md)
- [E19-T3 · Enforce paid features consistently offline and online](../../E19-Accounts-subscriptions-and-offline-access/E19-Task-3-Enforce-paid-features-consistently-offline-and-online/E19-Task-3.md)
- [E22-T3 · Share recordings, search and discussion within a team](../../E22-Team-workspaces-and-observers/E22-Task-3-Share-recordings-search-and-discussion-within-a-team/E22-Task-3.md)

## Reference

[Product specification §§30–33](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/replay/src/comments.ts)
