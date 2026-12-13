# E23-T3 · Verify races and controller recovery

[Plan](../../README.md) · [E23 · Control handoff](../E23.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `tests/teams/handoff`

- [ ] Complete and verified

## Result to deliver

Prove ownership remains exclusive during network loss and simultaneous actions.

Control is independent per connection and subordinate to current membership, device capability and host authority. The host can reclaim control immediately. Observation and historical playback confer no live authority.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E23-T2 · Expose control requests and handoff in the UI](../E23-Task-2-Expose-control-requests-and-handoff-in-the-UI/E23-Task-2.md) — Give the host and observers a clear target-specific way to request, grant, decline and reclaim control.
- [E18-T3 · Resume remote sessions after an outage](../../E18-Remote-sessions-and-reconnection/E18-Task-3-Resume-remote-sessions-after-an-outage/E18-Task-3.md) — Recover from network loss while preserving the session, invitation and local recording boundary.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Build a deterministic schedule of delayed updates, simultaneous requests, expiry and host reclaim.
2. Capture the accepted ownership revisions and command outcomes.
3. Reconnect a previously disconnected controller from an old snapshot and compare its view with the authoritative host.

## Worked example

Start with two active owners and cut one remote link just before reclaim. Capture the sequence at each observer and after reconnection. Account for commands already confirmed before the ownership change.

## Acceptance checks

- [ ] **Expected behaviour.** Assert at most one valid controller per connection throughout the schedule and match every executed action to its valid owner revision.
- [ ] **Failure or boundary case.** End the session during a grant and rejoin after revocation. No pending command executes after the terminal event and the final ownership state is consistent.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E25-T5 · Qualify Remote and Teams for launch](../../E25-Compatibility-performance-and-release-checks/E25-Task-5-Qualify-Remote-and-Teams-for-launch/E25-Task-5.md)

## Reference

[Product specification §§40](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Use-case catalogue](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/USER_JOURNEYS.md)
