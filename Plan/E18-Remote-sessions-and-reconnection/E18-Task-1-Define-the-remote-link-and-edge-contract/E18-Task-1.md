# E18-T1 · Define the remote link and edge contract

[Plan](../../README.md) · [E18 · Remote sessions and reconnection](../E18.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `packages/remote/protocol`, `fixtures/remote`

- [ ] Complete and verified

## Result to deliver

Specify how an approved host advertises a session and clients resolve its selected endpoints through an edge.

The same session and routing semantics apply locally and remotely. Start with an isolated host, edge and receiver over loopback. External interoperability and public availability require separate release evidence. The local path must work when the edge is absent.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E8-T3 · Implement pause, resume and graceful shutdown](../../E8-Service-recovery-and-session-lifecycle/E8-Task-3-Implement-pause-resume-and-graceful-shutdown/E8-Task-3.md) — Give hosts explicit lifecycle controls and let consumers tell a pause from a lost connection or final shutdown.
- [E7-T2 · Implement a bounded duplex TCP bridge](../../E7-Ordinary-TCP-clients/E7-Task-2-Implement-a-bounded-duplex-TCP-bridge/E7-Task-2.md) — Implement the approved client flow using ordinary sockets on each side.
- [E19-T1 · Define the entitlement matrix and offline rule](../../E19-Accounts-subscriptions-and-offline-access/E19-Task-1-Define-the-entitlement-matrix-and-offline-rule/E19-Task-1.md) — Resolve D5 and document the operations allowed under each account, subscription and connectivity state.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Define lifecycle messages, protocol versions, channel IDs, per-stream limits, liveness and explicit refusal reasons.
2. Reuse the local route table and entitlement interface.
3. Separate application traffic from session diagnostics and include a loopback edge adapter with controllable latency and loss.

## Worked example

Sketch a trace for one browser request and two open update streams. Tag each with the correct session and channel, then close one stream and show which state remains live on the edge.

## Acceptance checks

- [ ] **Expected behaviour.** Trace one HTTP request and one duplex stream to their intended services. The host keeps the same internal connection and service model in either mode.
- [ ] **Failure or boundary case.** Handle an incompatible peer, expired entitlement and unapproved destination. Return a distinct reason for each and keep the bundled local path available.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E18-T2 · Deliver remote routing and hosted setup](../E18-Task-2-Deliver-remote-routing-and-hosted-setup/E18-Task-2.md)

## Reference

[Product specification §§2, 22](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/adr/ADR-001-relay-local-vs-remote.md)
