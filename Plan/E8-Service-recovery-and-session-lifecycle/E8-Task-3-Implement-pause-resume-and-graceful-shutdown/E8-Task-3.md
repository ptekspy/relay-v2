# E8-T3 · Implement pause, resume and graceful shutdown

[Plan](../../README.md) · [E8 · Service recovery and session lifecycle](../E8.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/session/lifecycle`, `apps/host/lifecycle`

- [ ] Complete and verified

## Result to deliver

Give hosts explicit lifecycle controls and let consumers tell a pause from a lost connection or final shutdown.

Service availability, session state and consumer connectivity are independent. A retry may restore reachability but cannot guarantee an interrupted request or raw stream completed. Teardown must release only resources owned by the session.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E8-T2 · Recover clients without repeating requests](../E8-Task-2-Recover-clients-without-repeating-requests/E8-Task-2.md) — Keep a session usable across an upstream restart or brief client disconnect.
- [E6-T3 · Deliver QR, code and CLI connection screens](../../E6-Joining-and-choosing-a-destination/E6-Task-3-Deliver-QR-code-and-CLI-connection-screens/E6-Task-3.md) — Publish the approved destinations consistently to browser, mobile and command-line users.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Define valid transitions and commands in the session reducer.
2. Pause normal service traffic while reserving the sharing identity.
3. Resume the same session.
4. On shutdown send an end reason, expire invitations, emit a terminal event and close owned resources with a bounded drain.
5. Surface the same state through terminal and browser.

## Worked example

Capture the sequence active → paused → active → ended. Route one browser action and one plain protocol request during each interval. Document the observable pause and end signal for clients that cannot display a Relay screen.

## Acceptance checks

- [ ] **Expected behaviour.** Pause and resume with two joined clients, then end intentionally. Both clients see the sequence, the code remains usable until shutdown and the event stream ends once.
- [ ] **Failure or boundary case.** Race resume with shutdown and send shutdown twice. Ended remains terminal, reconnecting clients learn the final result and no pending timer restarts the session.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E9-T3 · Verify dashboard parity during lifecycle changes](../../E9-Live-host-dashboard/E9-Task-3-Verify-dashboard-parity-during-lifecycle-changes/E9-Task-3.md)
- [E12-T1 · Define a targeted live command protocol](../../E12-Independent-controls-and-device-comparison/E12-Task-1-Define-a-targeted-live-command-protocol/E12-Task-1.md)
- [E13-T3 · Write and recover bounded recordings](../../E13-Synchronized-recording/E13-Task-3-Write-and-recover-bounded-recordings/E13-Task-3.md)
- [E18-T1 · Define the remote link and edge contract](../../E18-Remote-sessions-and-reconnection/E18-Task-1-Define-the-remote-link-and-edge-contract/E18-Task-1.md)
- [E21-T2 · Make binding and takeover atomic](../../E21-Reusable-aliases/E21-Task-2-Make-binding-and-takeover-atomic/E21-Task-2.md)
- [E25-T3 · Measure compatibility and long-session limits](../../E25-Compatibility-performance-and-release-checks/E25-Task-3-Measure-compatibility-and-long-session-limits/E25-Task-3.md)

## Reference

[Product specification §§21–24](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/test/e2e/user-journeys/journey-09-target-outage.test.ts)
