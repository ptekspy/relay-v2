# E23-T1 · Implement per-connection ownership transitions

[Plan](../../README.md) · [E23 · Control handoff](../E23.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `packages/control/ownership`

- [ ] Complete and verified

## Result to deliver

Make request, grant, refuse, release and host reclaim atomic transitions with a monotonically increasing revision.

Control is independent per connection and subordinate to current membership, device capability and host authority. The host can reclaim control immediately. Observation and historical playback confer no live authority.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E12-T1 · Define a targeted live command protocol](../../E12-Independent-controls-and-device-comparison/E12-Task-1-Define-a-targeted-live-command-protocol/E12-Task-1.md) — Specify the command lifecycle for reload, navigation and supported interaction actions.
- [E22-T2 · Implement team-only joining and live observation](../../E22-Team-workspaces-and-observers/E22-Task-2-Implement-team-only-joining-and-live-observation/E22-Task-2.md) — Apply team membership consistently to session setup, joining and host-side observation.
- [E24-T1 · Define the audit event and append interface](../../E24-Audit-history/E24-Task-1-Define-the-audit-event-and-append-interface/E24-Task-1.md) — Define a durable record of an administrative or collaborative action and its outcome.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Validate the target and actor against membership and connection capabilities.
2. Include the current ownership revision in commands.
3. Resolve competing requests in a deterministic order and record the resulting transition once.
4. Define expiry and disconnect behaviour, including the authority returned to the host.

## Worked example

Issue two requests against ownership revision 5. Grant one to reach revision 6 and let the host reclaim at 7. Any outstanding action prepared under 5 or 6 must recheck current authority.

## Acceptance checks

- [ ] **Expected behaviour.** Submit simultaneous grants for one device and a separate grant for another. Exactly one owner wins for each device and both can act independently.
- [ ] **Failure or boundary case.** Reclaim during an in-flight command and revoke membership. Discard stale queued commands, accurately report already applied actions and retain a consistent ownership history.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E23-T2 · Expose control requests and handoff in the UI](../E23-Task-2-Expose-control-requests-and-handoff-in-the-UI/E23-Task-2.md)
- [E24-T2 · Persist audit events with product actions](../../E24-Audit-history/E24-Task-2-Persist-audit-events-with-product-actions/E24-Task-2.md)

## Reference

[Product specification §§40](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Use-case catalogue](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/USER_JOURNEYS.md)
