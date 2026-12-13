# E7-T3 · Verify independent TCP consumers

[Plan](../../README.md) · [E7 · Ordinary TCP clients](../E7.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `tests/tcp`, `docs/clients`

- [ ] Complete and verified

## Result to deliver

Prove TCP use through the normal join flow and document what a host can inspect.

Generic clients may expose only byte counts, timing and connection status. Test with loopback binary and line-oriented fixtures. The initial join method must be understandable to a person who has no Relay-aware browser or SDK.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E7-T2 · Implement a bounded duplex TCP bridge](../E7-Task-2-Implement-a-bounded-duplex-TCP-bridge/E7-Task-2.md) — Implement the approved client flow using ordinary sockets on each side.
- [E8-T2 · Recover clients without repeating requests](../../E8-Service-recovery-and-session-lifecycle/E8-Task-2-Recover-clients-without-repeating-requests/E8-Task-2.md) — Keep a session usable across an upstream restart or brief client disconnect.
- [E9-T2 · Connect the dashboard to the running gateway](../../E9-Live-host-dashboard/E9-Task-2-Connect-the-dashboard-to-the-running-gateway/E9-Task-2.md) — Replace static cards with the live projection and provide navigation into one connection at a time.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Build a repeatable test with two clients, two endpoint labels and a browser connection in the same session.
2. Vary message size and close order.
3. Compare dashboard counts with the fixture’s observations.
4. Explain how to start a fresh stream after a service restart and how to identify an interrupted transfer.

## Worked example

Keep one transfer slow and close the faster client first. Bind an independent browser to the frontend throughout. Report transfer length at the peer and Relay together so the semantics of sent and received counters are clear.

## Acceptance checks

- [ ] **Expected behaviour.** Each client receives only its own reply and the host can identify its endpoint, transfer count and duration. A restored service accepts a new stream.
- [ ] **Failure or boundary case.** Restart a target halfway through a transfer. Show the interruption without replaying bytes into a new stream, inventing a successful transfer or disconnecting the unaffected service.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E25-T3 · Measure compatibility and long-session limits](../../E25-Compatibility-performance-and-release-checks/E25-Task-3-Measure-compatibility-and-long-session-limits/E25-Task-3.md)

## Reference

[Product specification §§2, 16–17](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Use-case catalogue](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/USER_JOURNEYS.md)
